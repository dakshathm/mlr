import uuid
import enum
from datetime import date

from sqlalchemy import Date, Enum, ForeignKey, Integer
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from uuid_extensions import uuid7

from app.models.base import Base, TimestampMixin


class VehicleType(str, enum.Enum):
    SEDAN = "SEDAN"
    MUV = "MUV"
    TEMPO = "TEMPO"


class Fare(Base, TimestampMixin):
    __tablename__ = "fares"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid7)
    route_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("routes.id", ondelete="CASCADE"), nullable=False, index=True)
    vehicle_type: Mapped[VehicleType] = mapped_column(Enum(VehicleType), nullable=False)
    base_fare: Mapped[int] = mapped_column(Integer, nullable=False)
    per_km_rate: Mapped[int] = mapped_column(Integer, nullable=False)
    return_discount_pct: Mapped[int] = mapped_column(Integer, default=10, nullable=False)
    surge_pct: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    surge_start_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    surge_end_date: Mapped[date | None] = mapped_column(Date, nullable=True)

    route: Mapped["Route"] = relationship("Route", back_populates="fares")
