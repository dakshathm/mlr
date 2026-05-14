import uuid

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.models.admin import Admin
from app.repositories.blog_repo import BlogRepository
from app.schemas.blog import BlogPostCreate, BlogPostDetail, BlogPostOut, BlogPostUpdate
from app.api.dependencies import get_current_admin
from app.services.blog_service import BlogService

router = APIRouter(prefix="/blog", tags=["blog"])


def _service(db: AsyncSession = Depends(get_db)) -> BlogService:
    return BlogService(BlogRepository(db))


@router.get("", response_model=list[BlogPostOut])
async def list_posts(svc: BlogService = Depends(_service)):
    return await svc.list_published()


@router.get("/{slug}", response_model=BlogPostDetail)
async def get_post(slug: str, svc: BlogService = Depends(_service)):
    return await svc.get_post(slug)


@router.post("", response_model=BlogPostOut, status_code=201)
async def create_post(
    data: BlogPostCreate,
    svc: BlogService = Depends(_service),
    _: Admin = Depends(get_current_admin),
):
    return await svc.create_post(data)


@router.patch("/{post_id}", response_model=BlogPostOut)
async def update_post(
    post_id: uuid.UUID,
    data: BlogPostUpdate,
    svc: BlogService = Depends(_service),
    _: Admin = Depends(get_current_admin),
):
    return await svc.update_post(post_id, data)
