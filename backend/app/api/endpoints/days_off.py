from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import get_db, get_current_user, require_roles
from app.models.barber import Barber
from app.models.booking import Booking, BookingStatus
from app.models.day_off import DayOff
from app.schemas.day_off import DayOffCreate, DayOffUpdate, DayOffResponse
from app.models.user import User, UserRole
from sqlalchemy import delete

router = APIRouter(
    prefix="/barbers",
    tags=["Days Off"],
)

@router.get("/{barber_id}/days-off", response_model=list[DayOffResponse])
def get_days_off(
    barber_id: int,
    db: Session = Depends(get_db),
):
    barber = db.get(Barber, barber_id)

    if barber is None:
        raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Barber not found.",
                )

    days_off = db.scalars(
        select(DayOff).where(DayOff.barber_id == barber_id).order_by(DayOff.start_at.asc())
    ).all()

    return days_off

@router.post("/{barber_id}/days-off", response_model=DayOffResponse, status_code=status.HTTP_201_CREATED,)
def create_day_off(
    barber_id: int,
    day_off_data: DayOffCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.ADMIN)),
):
    barber = db.scalar(
        select(Barber)
        .where(Barber.id == barber_id)
        .with_for_update()
    )

    if barber is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Barber not found.",
        )

    # Check for conflicting bookings
    conflicting_booking = db.scalar(
        select(Booking.id)
        .where(
            Booking.barber_id == barber_id,
            Booking.status.in_([
                BookingStatus.CONFIRMED,
                BookingStatus.PENDING,
            ]),
            Booking.start_at < day_off_data.end_at,
            Booking.end_at > day_off_data.start_at,
        )
        .limit(1)
    )

    if conflicting_booking is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="This time range conflicts with an existing booking.",
        )

    day_off = DayOff(
        barber_id=barber_id,
        start_at=day_off_data.start_at,
        end_at=day_off_data.end_at,
        reason=day_off_data.reason,
    )

    try:
        db.add(day_off)
        db.commit()
        db.refresh(day_off)
    except Exception:
        db.rollback()
        raise

    return day_off

@router.patch("/{barber_id}/days-off/{day_off_id}", response_model=DayOffResponse)
def update_day_off(
    barber_id: int,
    day_off_id: int,
    day_off_data: DayOffUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.ADMIN)),
):
    barber = db.scalar(
        select(Barber)
        .where(Barber.id == barber_id)
        .with_for_update()
    )

    if barber is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Barber not found.",
        )

    day_off = db.get(DayOff, day_off_id)

    if day_off is None or day_off.barber_id != barber_id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Day off not found.",
        )

    update_data = day_off_data.model_dump(exclude_unset=True)

    # Calculate final values before updating
    new_start = update_data.get("start_at", day_off.start_at)
    new_end = update_data.get("end_at", day_off.end_at)

    # Validate final date range
    if new_end <= new_start:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="end_at must be greater than start_at.",
        )

    # Check timezone awareness
    if new_start.utcoffset() is None or new_end.utcoffset() is None:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Datetime values must be timezone-aware.",
        )

    # Check for conflicting bookings
    conflicting_booking = db.scalar(
        select(Booking.id)
        .where(
            Booking.barber_id == barber_id,
            Booking.status.in_([
                BookingStatus.CONFIRMED,
                BookingStatus.PENDING,
            ]),
            Booking.start_at < new_end,
            Booking.end_at > new_start,
        )
        .limit(1)
    )

    if conflicting_booking is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="This time range conflicts with an existing booking.",
        )

    try:
        for field, value in update_data.items():
            setattr(day_off, field, value)

        db.commit()
        db.refresh(day_off)

    except Exception:
        db.rollback()
        raise

    return day_off


@router.delete("/{barber_id}/days-off/{day_off_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_day_off(
    barber_id: int,
    day_off_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.ADMIN)),
):
    barber = db.get(Barber, barber_id)

    if barber is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Barber not found.",
        )

    day_off = db.get(DayOff, day_off_id)

    if day_off is None or day_off.barber_id != barber_id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Day off not found.",
        )

    try:
        db.delete(day_off)
        db.commit()
    except Exception:
        db.rollback()
        raise

    return