from pydantic import BaseModel, ConfigDict, Field, AliasPath, Field

class BarberCreate(BaseModel):
    user_id: int
    bio: str | None = Field(default=None, min_length=2, max_length=500)

class BarberUpdate(BaseModel):
    bio: str | None = Field(default=None, min_length=2, max_length=500)

class BarberStatusUpdate(BaseModel):
    is_active: bool

class BarberResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int
    bio: str | None
    is_active: bool
    full_name: str = Field(
    validation_alias=AliasPath("user", "full_name")
)