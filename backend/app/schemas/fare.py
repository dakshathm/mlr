import uuid
from datetime import date, datetime

from pydantic import BaseModel, field_validator

from app.models.fare import VehicleType


class FareBase(BaseModel):
    vehicle_type: VehicleType
    base_fare: int
    per_km_rate: int
    return_discount_pct: int = 10
    surge_pct: int = 0
    surge_start_date: date | None = None
    surge_end_date: date | None = None


class FareCreate(FareBase):
    route_id: uuid.UUID


class FareUpdate(BaseModel):
    base_fare: int | None = None
    per_km_rate: int | None = None
    return_discount_pct: int | None = None
    surge_pct: int | None = None
    surge_start_date: date | None = None
    surge_end_date: date | None = None


class FareOut(FareBase):
    id: uuid.UUID
    route_id: uuid.UUID
    updated_at: datetime

    model_config = {"from_attributes": True}


class FareCalculated(BaseModel):
    vehicle_type: VehicleType
    one_way: int
    round_trip: int
