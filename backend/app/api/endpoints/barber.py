
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import get_db, get_current_user, require_roles
from app.models.user import User, UserRole
from app.models.barber import Barber
from app.schemas.barber import (
    BarberCreate,
    BarberUpdate,
    BarberStatusUpdate,
    BarberResponse,
)


router = APIRouter(
    prefix="/barbers",
    tags=["Barbers"],
)

@router.get("/", response_model=list[BarberResponse])
def get_barbers(db: Session = Depends(get_db)):
    barbers = db.scalars(
        select(Barber).where(Barber.is_active.is_(True)).order_by(Barber.id.desc())
    ).all()

    return barbers

@router.get("/admin/all", response_model=list[BarberResponse])
def get_all_barbers(db: Session = Depends(get_db), current_user: User = Depends(require_roles(UserRole.ADMIN))):
    barbers = db.scalars(
        select(Barber).order_by(Barber.id.desc())
    ).all()

    return barbers

@router.get("/{barber_id}", response_model=BarberResponse)
def get_barber(barber_id: int, db: Session = Depends(get_db)):
    barber = db.scalar(
        select(Barber).where(Barber.id == barber_id, Barber.is_active.is_(True))
    )

    if barber is None:
        raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Barber not found.",
                )

    return barber

@router.post(
    "/",
    response_model=BarberResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_barber(
    barber_data: BarberCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.ADMIN)),
):
    user = db.get(User, barber_data.user_id)

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found.",
        )

    if user.role != UserRole.CUSTOMER:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="User cannot be assigned as a barber.",
        )

    if user.barber_profile is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="User already has a barber profile.",
        )

    barber = Barber(
        user_id=user.id,
        bio=barber_data.bio,
    )

    user.role = UserRole.BARBER

    db.add(barber)

    db.commit()
    db.refresh(barber)

    return barber

@router.patch("/{barber_id}", response_model=BarberResponse)
def update_barber(
    barber_id: int,
    barber_data: BarberUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.ADMIN)),
):
    barber = db.get(Barber, barber_id)

    if barber is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Barber not found.",
        )

    update_data = barber_data.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(barber, field, value)

    db.commit()
    db.refresh(barber)

    return barber


@router.patch(
    "/{barber_id}/status",
    response_model=BarberResponse,
)
def update_barber_status(
    barber_id: int,
    status_data: BarberStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.ADMIN)),
):
    barber = db.get(Barber, barber_id)

    if barber is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Barber not found.",
        )

    barber.is_active = status_data.is_active

    db.commit()
    db.refresh(barber)

    return barber