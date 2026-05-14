import uuid

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.route import Route
from app.schemas.route import RouteCreate, RouteUpdate


class RouteRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_all(self, active_only: bool = True) -> list[Route]:
        q = select(Route)
        if active_only:
            q = q.where(Route.is_active == True)
        result = await self.db.execute(q)
        return list(result.scalars().all())

    async def get_by_slug(self, slug: str) -> Route | None:
        q = (
            select(Route)
            .where(Route.slug == slug, Route.is_active == True)
            .options(
                selectinload(Route.fares),
                selectinload(Route.faqs),
            )
        )
        result = await self.db.execute(q)
        return result.scalar_one_or_none()

    async def get_by_id(self, route_id: uuid.UUID) -> Route | None:
        result = await self.db.execute(select(Route).where(Route.id == route_id))
        return result.scalar_one_or_none()

    async def create(self, data: RouteCreate) -> Route:
        route = Route(**data.model_dump())
        self.db.add(route)
        await self.db.commit()
        await self.db.refresh(route)
        return route

    async def update(self, route: Route, data: RouteUpdate) -> Route:
        for field, value in data.model_dump(exclude_none=True).items():
            setattr(route, field, value)
        await self.db.commit()
        await self.db.refresh(route)
        return route
