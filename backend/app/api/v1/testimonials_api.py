import uuid

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.dependencies import get_current_admin
from app.core.db import get_db
from app.models.admin import Admin
from app.repositories.testimonial_repo import TestimonialRepository
from app.schemas.testimonial import (
    AggregateRating,
    GoogleSyncResult,
    TestimonialOut,
    TestimonialVisibilityUpdate,
)
from app.services.google_reviews_service import sync_google_reviews
from app.services.testimonial_service import TestimonialService

router = APIRouter(prefix="/testimonials", tags=["testimonials"])


def _service(db: AsyncSession = Depends(get_db)) -> TestimonialService:
    return TestimonialService(TestimonialRepository(db))


def _repo(db: AsyncSession = Depends(get_db)) -> TestimonialRepository:
    return TestimonialRepository(db)


@router.get("", response_model=list[TestimonialOut])
async def list_testimonials(
    route_id: uuid.UUID | None = None,
    svc: TestimonialService = Depends(_service),
):
    return await svc.list_shown(route_id=route_id)


@router.get("/all", response_model=list[TestimonialOut])
async def list_all_testimonials(
    svc: TestimonialService = Depends(_service),
    _: Admin = Depends(get_current_admin),
):
    return await svc.list_all_admin()


@router.get("/aggregate", response_model=AggregateRating)
async def aggregate_rating(svc: TestimonialService = Depends(_service)):
    return await svc.get_aggregate_rating()


@router.patch("/{testimonial_id}", response_model=TestimonialOut)
async def set_visibility(
    testimonial_id: uuid.UUID,
    data: TestimonialVisibilityUpdate,
    svc: TestimonialService = Depends(_service),
    _: Admin = Depends(get_current_admin),
):
    return await svc.set_visibility(testimonial_id, data)


@router.post("/sync", response_model=GoogleSyncResult)
async def sync_reviews(
    repo: TestimonialRepository = Depends(_repo),
    _: Admin = Depends(get_current_admin),
):
    return await sync_google_reviews(repo)
