import uuid
from datetime import datetime

from pydantic import BaseModel


class BlogPostCreate(BaseModel):
    slug: str
    title: str
    body_md: str
    meta_description: str
    published_at: datetime | None = None


class BlogPostUpdate(BaseModel):
    title: str | None = None
    body_md: str | None = None
    meta_description: str | None = None
    published_at: datetime | None = None


class BlogPostOut(BaseModel):
    id: uuid.UUID
    slug: str
    title: str
    meta_description: str
    published_at: datetime | None
    created_at: datetime

    model_config = {"from_attributes": True}


class BlogPostDetail(BlogPostOut):
    body_md: str
