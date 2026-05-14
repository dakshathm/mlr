import uuid
from datetime import datetime

from pydantic import BaseModel

from app.models.fare import VehicleType


class VehicleBase(BaseModel):
    name: str
    vehicle_type: VehicleType
    seats: int
    ac: bool = True
    features: list[str] = []
    photos: list[str] = []
    is_active: bool = True


class VehicleCreate(VehicleBase):
    pass


class VehicleUpdate(BaseModel):
    name: str | None = None
    seats: int | None = None
    ac: bool | None = None
    features: list[str] | None = None
    photos: list[str] | None = None
    is_active: bool | None = None


class VehicleOut(VehicleBase):
    id: uuid.UUID
    created_at: datetime

    model_config = {"from_attributes": True}
