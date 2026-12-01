
from datetime import datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, model_validator

from app.models.booking import BookingStatus


class BookingCreate(BaseModel):
    barber_id: int
    service_id: int
    start_at: datetime

    @model_validator(mode="after")
    def validate_start_at(self):
        if self.start_at.utcoffset() is None:
            raise ValueError("start_at must be timezone-aware")

        return self


class BookingStatusUpdate(BaseModel):
    status: BookingStatus


class BookingResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    customer_id: int
    barber_id: int
    service_id: int
    start_at: datetime
    end_at: datetime
    status: BookingStatus
    price_at_booking: Decimal
    created_at: datetime