import uuid

from pydantic import BaseModel


class FAQBase(BaseModel):
    question: str
    answer: str
    order: int = 0


class FAQCreate(FAQBase):
    route_id: uuid.UUID


class FAQUpdate(BaseModel):
    question: str | None = None
    answer: str | None = None
    order: int | None = None


class FAQOut(FAQBase):
    id: uuid.UUID
    route_id: uuid.UUID

    model_config = {"from_attributes": True}
