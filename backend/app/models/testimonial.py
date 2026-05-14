import uuid

from sqlalchemy import Boolean, ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from uuid_extensions import uuid7

from app.models.base import Base, TimestampMixin


class Testimonial(Base, TimestampMixin):
    __tablename__ = "testimonials"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid7)
    # stable dedup key: md5(author_name + google_time)
    google_review_id: Mapped[str] = mapped_column(String(64), unique=True, index=True, nullable=False)
    route_id: Mapped[uuid.UUID | None] = mapped_column(UUID(as_uuid=True), ForeignKey("routes.id", ondelete="SET NULL"), nullable=True, index=True)

    author: Mapped[str] = mapped_column(String(120), nullable=False)
    # links to reviewer's Google Maps profile — rendered as "View on Google" per card
    author_url: Mapped[str] = mapped_column(String(500), nullable=False)
    # reviewer profile photo from Google; only reviews with a real photo are synced
    profile_photo_url: Mapped[str] = mapped_column(String(500), nullable=False)
    rating: Mapped[int] = mapped_column(Integer, nullable=False)
    body: Mapped[str] = mapped_column(Text, nullable=False)
    google_time: Mapped[int] = mapped_column(Integer, nullable=False)      # unix timestamp
    relative_time: Mapped[str] = mapped_column(String(60), nullable=False)  # "2 months ago"
    is_shown: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)

    route: Mapped["Route | None"] = relationship("Route", back_populates="testimonials")
