
from pydantic import BaseModel, ConfigDict, Field


class ServiceCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    description: str | None = None
    price: int = Field(ge=0)
    duration: int = Field(gt=0)


class ServiceUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=120)
    description: str | None = None
    price: int | None = Field(default=None, ge=0)
    duration: int | None = Field(default=None, gt=0)


class ServiceStatusUpdate(BaseModel):
    is_active: bool


class ServiceResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    description: str | None
    price: int
    duration: int
    is_active: bool
