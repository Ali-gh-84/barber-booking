from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import get_db, get_current_user, require_roles
from app.models.barber import Barber
from app.models.working_hour import WorkingHour
from app.schemas.working_hour import WorkingHourResponse, WorkingHourUpdate
from app.models.user import User, UserRole
from sqlalchemy import delete

router = APIRouter(
    prefix="/barbers",
    tags=["Working Hour"],
)

@router.get("/{barber_id}/working-hours", response_model=list[WorkingHourResponse])
def get_working_hour(
    barber_id: int,
    db: Session = Depends(get_db),
):
    barber = db.get(Barber, barber_id)

    if barber is None:
        raise HTTPException(
                            status_code=status.HTTP_404_NOT_FOUND,
                            detail="Barber not found.",
                        )

    working_hour = db.scalars(
        select(WorkingHour).where(WorkingHour.barber_id == barber_id).order_by(WorkingHour.day_of_week)
    ).all()

    return working_hour

@router.put("/{barber_id}/working-hours",response_model=list[WorkingHourResponse],)
def update_working_hours(
    barber_id: int,
    working_hour_data: list[WorkingHourUpdate],
    db: Session = Depends(get_db),
    current_user: User = Depends(require_roles(UserRole.ADMIN)),
):
    barber = db.get(Barber, barber_id)

    if barber is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Barber not found.",
        )

    days = [item.day_of_week for item in working_hour_data]

    if len(days) != len(set(days)):
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Duplicate days are not allowed.",
        )

    try:
        db.execute(
            delete(WorkingHour).where(
                WorkingHour.barber_id == barber_id
            )
        )

        new_working_hours = [
            WorkingHour(
                barber_id=barber_id,
                day_of_week=item.day_of_week,
                start_time=item.start_time,
                end_time=item.end_time,
            )
            for item in working_hour_data
        ]

        db.add_all(new_working_hours)

        db.commit()

    except Exception:
        db.rollback()
        raise

    return db.scalars(
        select(WorkingHour)
        .where(WorkingHour.barber_id == barber_id)
        .order_by(WorkingHour.day_of_week)
    ).all()