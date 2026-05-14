import uuid

from fastapi import HTTPException, status

from app.repositories.route_repo import RouteRepository
from app.schemas.route import RouteCreate, RouteDetail, RouteOut, RouteUpdate


class RouteService:
    def __init__(self, repo: RouteRepository):
        self.repo = repo

    async def list_routes(self) -> list[RouteOut]:
        routes = await self.repo.get_all(active_only=True)
        return [RouteOut.model_validate(r) for r in routes]

    async def get_route(self, slug: str) -> RouteDetail:
        route = await self.repo.get_by_slug(slug)
        if not route:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Route not found")
        return RouteDetail.model_validate(route)

    async def create_route(self, data: RouteCreate) -> RouteOut:
        route = await self.repo.create(data)
        return RouteOut.model_validate(route)

    async def update_route(self, slug: str, data: RouteUpdate) -> RouteOut:
        route = await self.repo.get_by_slug(slug)
        if not route:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Route not found")
        updated = await self.repo.update(route, data)
        return RouteOut.model_validate(updated)
