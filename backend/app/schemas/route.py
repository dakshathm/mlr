import uuid
from datetime import datetime

from pydantic import BaseModel

from app.schemas.fare import FareOut
from app.schemas.faq import FAQOut


class RouteBase(BaseModel):
    slug: str
    from_city: str
    to_city: str
    distance_km: int
    duration_min: int
    stops: list[str] = []
    why_choose_us: list[str] = []
    is_active: bool = True


class RouteCreate(RouteBase):
    pass


class RouteUpdate(BaseModel):
    distance_km: int | None = None
    duration_min: int | None = None
    stops: list[str] | None = None
    why_choose_us: list[str] | None = None
    is_active: bool | None = None


class RouteOut(RouteBase):
    id: uuid.UUID
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class RouteDetail(RouteOut):
    fares: list[FareOut] = []
    faqs: list[FAQOut] = []
