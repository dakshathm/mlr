import uuid
from datetime import datetime

from pydantic import BaseModel


class TestimonialOut(BaseModel):
    id: uuid.UUID
    route_id: uuid.UUID | None
    author: str
    author_url: str
    profile_photo_url: str
    rating: int
    body: str
    relative_time: str
    is_shown: bool
    created_at: datetime

    model_config = {"from_attributes": True}


class TestimonialVisibilityUpdate(BaseModel):
    is_shown: bool


class AggregateRating(BaseModel):
    rating_value: float
    rating_count: int


class GoogleSyncResult(BaseModel):
    synced: int
    skipped: int
