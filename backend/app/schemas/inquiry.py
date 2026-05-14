import uuid
from datetime import date, datetime

from pydantic import BaseModel, EmailStr

from app.models.inquiry import InquiryStatus


class InquiryCreate(BaseModel):
    route_id: uuid.UUID | None = None
    name: str
    phone: str
    email: str | None = None
    travel_date: date | None = None
    vehicle_type: str | None = None
    message: str | None = None


class InquiryStatusUpdate(BaseModel):
    status: InquiryStatus


class InquiryOut(BaseModel):
    id: uuid.UUID
    route_id: uuid.UUID | None
    name: str
    phone: str
    email: str | None
    travel_date: date | None
    vehicle_type: str | None
    message: str | None
    status: InquiryStatus
    created_at: datetime

    model_config = {"from_attributes": True}


class InquiryListOut(BaseModel):
    data: list[InquiryOut]
    total: int
    page: int
    limit: int
