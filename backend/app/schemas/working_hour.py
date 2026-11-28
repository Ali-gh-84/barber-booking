from pydantic import BaseModel, ConfigDict, Field
from datetime import time
from pydantic import model_validator

class WorkingHourBase(BaseModel):
    day_of_week: int = Field(ge=0, le=6)
    start_time: time
    end_time: time

    @model_validator(mode="after")
    def validate_working_hours(self):
        if self.end_time <= self.start_time:
            raise ValueError("end_time must be greater than start_time")
        return self

class WorkingHourCreate(WorkingHourBase):
    pass


class WorkingHourUpdate(WorkingHourBase):
    pass

class WorkingHourResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    barber_id: int
    day_of_week: int
    start_time: time
    end_time: time