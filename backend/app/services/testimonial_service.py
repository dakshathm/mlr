import uuid

from fastapi import HTTPException, status

from app.repositories.testimonial_repo import TestimonialRepository
from app.schemas.testimonial import AggregateRating, TestimonialOut, TestimonialVisibilityUpdate


class TestimonialService:
    def __init__(self, repo: TestimonialRepository):
        self.repo = repo

    async def list_shown(self, route_id: uuid.UUID | None = None) -> list[TestimonialOut]:
        items = await self.repo.get_shown(route_id=route_id)
        return [TestimonialOut.model_validate(t) for t in items]

    async def list_all_admin(self) -> list[TestimonialOut]:
        items = await self.repo.get_all_admin()
        return [TestimonialOut.model_validate(t) for t in items]

    async def set_visibility(self, testimonial_id: uuid.UUID, data: TestimonialVisibilityUpdate) -> TestimonialOut:
        t = await self.repo.get_by_id(testimonial_id)
        if not t:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Testimonial not found")
        updated = await self.repo.set_visibility(t, data.is_shown)
        return TestimonialOut.model_validate(updated)

    async def get_aggregate_rating(self) -> AggregateRating:
        avg, count = await self.repo.aggregate_rating()
        return AggregateRating(rating_value=avg, rating_count=count)
