import uuid

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.testimonial import Testimonial


class TestimonialRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_shown(self, route_id: uuid.UUID | None = None) -> list[Testimonial]:
        q = select(Testimonial).where(Testimonial.is_shown == True)
        if route_id:
            q = q.where(Testimonial.route_id == route_id)
        # Apply ordering before executing the query
        q = q.order_by(Testimonial.google_time.desc())
        result = await self.db.execute(q)
        return list(result.scalars().all())

    async def get_all_admin(self) -> list[Testimonial]:
        result = await self.db.execute(select(Testimonial).order_by(Testimonial.google_time.desc()))
        return list(result.scalars().all())

    async def get_by_id(self, testimonial_id: uuid.UUID) -> Testimonial | None:
        result = await self.db.execute(select(Testimonial).where(Testimonial.id == testimonial_id))
        return result.scalar_one_or_none()

    async def get_by_google_id(self, google_review_id: str) -> Testimonial | None:
        result = await self.db.execute(select(Testimonial).where(Testimonial.google_review_id == google_review_id))
        return result.scalar_one_or_none()

    async def upsert(self, data: dict) -> tuple[Testimonial, bool]:
        """Returns (testimonial, created). Skips update if review already exists."""
        existing = await self.get_by_google_id(data["google_review_id"])
        if existing:
            return existing, False
        t = Testimonial(**data)
        self.db.add(t)
        await self.db.commit()
        await self.db.refresh(t)
        return t, True

    async def set_visibility(self, t: Testimonial, is_shown: bool) -> Testimonial:
        t.is_shown = is_shown
        await self.db.commit()
        await self.db.refresh(t)
        return t

    async def aggregate_rating(self) -> tuple[float, int]:
        q = select(func.avg(Testimonial.rating), func.count(Testimonial.id)).where(Testimonial.is_shown == True)
        result = await self.db.execute(q)
        avg, count = result.one()
        return round(float(avg or 0), 1), count or 0
