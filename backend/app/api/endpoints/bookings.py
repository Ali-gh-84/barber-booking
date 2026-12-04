
from datetime import timedelta
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy import select
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.api.deps import get_db, require_roles
from app.models.barber import Barber
from app.models.service import Service
from app.models.booking import Booking, BookingStatus
from app.models.user import User, UserRole
from app.models.working_hour import WorkingHour
from app.models.day_off import DayOff
from app.schemas.booking import BookingCreate, BookingResponse, BookingStatusUpdate

router = APIRouter(
    prefix="/bookings",
    tags=["Bookings"],
)


@router.post("/",response_model=BookingResponse,status_code=status.HTTP_201_CREATED,)
def create_booking(
    booking_data: BookingCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.CUSTOMER)),
):
    # 1. Check barber
    barber = db.scalar(
        select(Barber)
        .where(Barber.id == booking_data.barber_id)
        .with_for_update() # for manage race condition
    )

    if (
        barber is None
        or not barber.is_active
        or barber.user.role != UserRole.BARBER
    ):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Barber not found.",
        )

    # 2. Check service
    service = db.get(Service, booking_data.service_id)

    if service is None or not service.is_active:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Service not found.",
        )

    # 3. Calculate booking end time
    end_at = booking_data.start_at + timedelta(
        minutes=service.duration
    )

    # 4. Prevent booking across midnight
    if end_at.date() != booking_data.start_at.date():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Booking cannot cross midnight.",
        )

    # 5. Check barber working hours
    day_of_week = booking_data.start_at.weekday()

    working_hours = db.scalars(
        select(WorkingHour).where(
            WorkingHour.barber_id == barber.id,
            WorkingHour.day_of_week == day_of_week,
        )
    ).all()

    if not working_hours:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Barber is not working on this day.",
        )

    is_within_working_hours = any(
        booking_data.start_at.time() >= working_hour.start_time
        and end_at.time() <= working_hour.end_time
        for working_hour in working_hours
    )

    if not is_within_working_hours:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Booking is outside working hours.",
        )

    # 6. Check barber day off
    conflicting_day_off = db.scalar(
        select(DayOff.id)
        .where(
            DayOff.barber_id == barber.id,
            DayOff.start_at < end_at,
            DayOff.end_at > booking_data.start_at,
        )
        .limit(1)
    )

    if conflicting_day_off is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Booking conflicts with barber's day off.",
        )

    # 7. Check existing bookings
    conflicting_booking = db.scalar(
        select(Booking.id)
        .where(
            Booking.barber_id == barber.id,
            Booking.status.in_([
                BookingStatus.CONFIRMED,
                BookingStatus.PENDING,
            ]),
            Booking.start_at < end_at,
            Booking.end_at > booking_data.start_at,
        )
        .limit(1)
    )

    if conflicting_booking is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Barber already has a booking in this time range.",
        )

    # 8. Create booking
    booking = Booking(
        customer_id=current_user.id,
        barber_id=barber.id,
        service_id=service.id,
        start_at=booking_data.start_at,
        end_at=end_at,
        status=BookingStatus.CONFIRMED,
        price_at_booking=service.price,
    )

    # 9. Save booking
    try:
        db.add(booking)
        db.commit()
        db.refresh(booking)

    except IntegrityError as exc:
        db.rollback()

        constraint_name = getattr(
            getattr(exc.orig, "diag", None),
            "constraint_name",
            None,
        )

        if constraint_name == "booking_no_overlapping_active_time":
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Barber already has a booking in this time range.",
            )

        raise

    except Exception:
        db.rollback()
        raise

@router.post("/{booking_id}/cancel",response_model=BookingResponse,status_code=status.HTTP_200_OK,)
def cancel_booking(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.CUSTOMER)),
):
    booking = db.get(Booking, booking_id)

    if booking is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Booking not found.",
        )

    if booking.customer_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not allowed to cancel this booking.",
        )

    if booking.status != BookingStatus.CONFIRMED:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Only confirmed bookings can be cancelled.",
        )

    now = datetime.now(timezone.utc)

    if booking.start_at <= now:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Booking has already started or passed.",
        )

    if booking.start_at - now < timedelta(hours=6):
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Cancellation is only allowed at least 6 hours before booking.",
        )

    booking.status = BookingStatus.CANCELLED

    try:
        db.commit()
        db.refresh(booking)
    except Exception:
        db.rollback()
        raise

    return booking

@router.get("/my", response_model=list[BookingResponse])
def bookings_user(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.CUSTOMER)),
    skip: int = Query(0, ge=0), 
    limit: int = Query(10, ge=1, le=100),
):
    bookings_list = db.scalars(
        select(Booking)
        .where(Booking.customer_id == current_user.id)
        .order_by(Booking.start_at.desc())
        .offset(skip)
        .limit(limit)
    ).all()

    return bookings_list

@router.get("/barber/my", response_model=list[BookingResponse])
def bookings_barber(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.BARBER)),
    skip: int = Query(0, ge=0), 
    limit: int = Query(10, ge=1, le=100),
):
    barber = db.scalar(
        select(Barber).where(Barber.user_id == current_user.id)
    )

    if barber is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Barber profile not found."
        )

    barber_bookings = db.scalars(
        select(Booking)
        .where(Booking.barber_id == barber.id)
        .order_by(Booking.start_at.desc())
        .offset(skip)
        .limit(limit)
    ).all()

    return barber_bookings

@router.get("/admin/all", response_model=list[BookingResponse])
def bookings_admin(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.ADMIN)),
    skip: int = Query(0, ge=0), 
    limit: int = Query(10, ge=1, le=100),
):
    bookings = db.scalars(
        select(Booking)
        .order_by(Booking.created_at.desc())
        .offset(skip)
        .limit(limit)
    ).all()

    return bookings

@router.patch("/{booking_id}/status", response_model=BookingResponse)
def update_booking_status(
    booking_id: int,
    booking_data: BookingStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.ADMIN)),
):
    booking = db.get(Booking, booking_id)

    if booking is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Booking not found.",
        )

    # Only confirmed bookings can change their status.
    if booking.status != BookingStatus.CONFIRMED:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Only confirmed bookings can change their status.",
        )

    # Validate the new status.
    if booking_data.status not in [
        BookingStatus.COMPLETED,
        BookingStatus.CANCELLED,
    ]:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Invalid booking status transition.",
        )

    # Apply the status change.
    booking.status = booking_data.status

    try:
        db.commit()
        db.refresh(booking)
    except Exception:
        db.rollback()
        raise

    return booking