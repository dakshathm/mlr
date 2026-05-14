import uuid

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.blog_post import BlogPost
from app.schemas.blog import BlogPostCreate, BlogPostUpdate


class BlogRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_published(self) -> list[BlogPost]:
        q = select(BlogPost).where(BlogPost.published_at != None).order_by(BlogPost.published_at.desc())
        result = await self.db.execute(q)
        return list(result.scalars().all())

    async def get_by_slug(self, slug: str) -> BlogPost | None:
        result = await self.db.execute(select(BlogPost).where(BlogPost.slug == slug, BlogPost.published_at != None))
        return result.scalar_one_or_none()

    async def get_by_id(self, post_id: uuid.UUID) -> BlogPost | None:
        result = await self.db.execute(select(BlogPost).where(BlogPost.id == post_id))
        return result.scalar_one_or_none()

    async def create(self, data: BlogPostCreate) -> BlogPost:
        post = BlogPost(**data.model_dump())
        self.db.add(post)
        await self.db.commit()
        await self.db.refresh(post)
        return post

    async def update(self, post: BlogPost, data: BlogPostUpdate) -> BlogPost:
        for field, value in data.model_dump(exclude_none=True).items():
            setattr(post, field, value)
        await self.db.commit()
        await self.db.refresh(post)
        return post
