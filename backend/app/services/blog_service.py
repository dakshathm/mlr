import uuid

from fastapi import HTTPException, status

from app.repositories.blog_repo import BlogRepository
from app.schemas.blog import BlogPostCreate, BlogPostDetail, BlogPostOut, BlogPostUpdate


class BlogService:
    def __init__(self, repo: BlogRepository):
        self.repo = repo

    async def list_published(self) -> list[BlogPostOut]:
        posts = await self.repo.get_published()
        return [BlogPostOut.model_validate(p) for p in posts]

    async def get_post(self, slug: str) -> BlogPostDetail:
        post = await self.repo.get_by_slug(slug)
        if not post:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found")
        return BlogPostDetail.model_validate(post)

    async def create_post(self, data: BlogPostCreate) -> BlogPostOut:
        post = await self.repo.create(data)
        return BlogPostOut.model_validate(post)

    async def update_post(self, post_id: uuid.UUID, data: BlogPostUpdate) -> BlogPostOut:
        post = await self.repo.get_by_id(post_id)
        if not post:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not found")
        updated = await self.repo.update(post, data)
        return BlogPostOut.model_validate(updated)
