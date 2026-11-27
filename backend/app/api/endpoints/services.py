
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.deps import get_db, get_current_user, require_roles
from app.models.user import User, UserRole
from app.models.service import Service
from app.schemas.service import (
    ServiceCreate,
    ServiceUpdate,
    ServiceStatusUpdate,
    ServiceResponse,
)


router = APIRouter(
    prefix="/services",
    tags=["Services"],
)


# دریافت خدمات فعال - عمومی
@router.get("/", response_model=list[ServiceResponse])
def get_services(
    db: Session = Depends(get_db),
):
    services = db.scalars(
        select(Service)
        .where(Service.is_active.is_(True))
        .order_by(Service.id.desc())
    ).all()

    return services


# دریافت تمام خدمات - مخصوص Admin
@router.get(
    "/admin/all",
    response_model=list[ServiceResponse],
)
def get_all_services(
    db: Session = Depends(get_db),
    current_user: User = Depends(
        require_roles(UserRole.ADMIN)
    ),
):
    services = db.scalars(
        select(Service).order_by(Service.id.desc())
    ).all()

    return services


# ایجاد خدمت جدید - مخصوص Admin
@router.post(
    "/",
    response_model=ServiceResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_service(
    service_data: ServiceCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(
        require_roles(UserRole.ADMIN)
    ),
):
    service = Service(
        name=service_data.name,
        description=service_data.description,
        price=service_data.price,
        duration=service_data.duration,
    )

    db.add(service)
    db.commit()
    db.refresh(service)

    return service


# ویرایش خدمت - مخصوص Admin
@router.patch(
    "/{service_id}",
    response_model=ServiceResponse,
)
def update_service(
    service_id: int,
    service_data: ServiceUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(
        require_roles(UserRole.ADMIN)
    ),
):
    service = db.get(Service, service_id)

    if service is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Service not found.",
        )

    update_data = service_data.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(service, field, value)

    db.commit()
    db.refresh(service)

    return service


# فعال یا غیرفعال کردن خدمت - مخصوص Admin
@router.patch(
    "/{service_id}/status",
    response_model=ServiceResponse,
)
def update_service_status(
    service_id: int,
    status_data: ServiceStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(
        require_roles(UserRole.ADMIN)
    ),
):
    service = db.get(Service, service_id)

    if service is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Service not found.",
        )

    service.is_active = status_data.is_active

    db.commit()
    db.refresh(service)

    return service


# دریافت جزئیات خدمت فعال - عمومی
@router.get(
    "/{service_id}",
    response_model=ServiceResponse,
)
def get_service(
    service_id: int,
    db: Session = Depends(get_db),
):
    service = db.scalar(
        select(Service).where(
            Service.id == service_id,
            Service.is_active.is_(True),
        )
    )

    if service is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Service not found.",
        )

    return service
