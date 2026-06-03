import uuid

from sqlalchemy import JSON, Boolean, Integer, String
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from uuid_extensions import uuid7
from app.models.faq import FAQ

from app.models.base import Base, TimestampMixin


class Route(Base, TimestampMixin):
    __tablename__ = "routes"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid7)
    slug: Mapped[str] = mapped_column(String(120), unique=True, index=True, nullable=False)
    from_city: Mapped[str] = mapped_column(String(80), nullable=False)
    to_city: Mapped[str] = mapped_column(String(80), nullable=False)
    distance_km: Mapped[int] = mapped_column(Integer, nullable=False)
    duration_min: Mapped[int] = mapped_column(Integer, nullable=False)
    stops: Mapped[list] = mapped_column(JSON, default=list)
    why_choose_us: Mapped[list] = mapped_column(JSON, default=list)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)

    fares: Mapped[list["Fare"]] = relationship("Fare", back_populates="route", cascade="all, delete-orphan")
    faqs: Mapped[list["FAQ"]] = relationship(FAQ, back_populates="route", cascade="all, delete-orphan", order_by=FAQ.order)
    testimonials: Mapped[list["Testimonial"]] = relationship("Testimonial", back_populates="route")
    inquiries: Mapped[list["Inquiry"]] = relationship("Inquiry", back_populates="route")
