
from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field, model_validator


class DayOffCreate(BaseModel):
    start_at: datetime
    end_at: datetime
    reason: str | None = Field(default=None, max_length=500)

    @model_validator(mode="after")
    def validate_day_off(self):
        if self.end_at <= self.start_at:
            raise ValueError("end_at must be greater than start_at")

        if self.start_at.utcoffset() is None or self.end_at.utcoffset() is None:
            raise ValueError("Datetime values must be timezone-aware")

        return self


class DayOffUpdate(BaseModel):
    start_at: datetime | None = None
    end_at: datetime | None = None
    reason: str | None = Field(default=None, max_length=500)

    @model_validator(mode="after")
    def validate_day_off(self):
        if self.start_at is not None and self.start_at.utcoffset() is None:
            raise ValueError("start_at must be timezone-aware")

        if self.end_at is not None and self.end_at.utcoffset() is None:
            raise ValueError("end_at must be timezone-aware")

        if (
            self.start_at is not None
            and self.end_at is not None
            and self.end_at <= self.start_at
        ):
            raise ValueError("end_at must be greater than start_at")

        return self


class DayOffResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    barber_id: int
    start_at: datetime
    end_at: datetime
    reason: str | None