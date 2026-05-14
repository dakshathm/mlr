from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.models.admin import Admin
from app.repositories.route_repo import RouteRepository
from app.schemas.route import RouteCreate, RouteDetail, RouteOut, RouteUpdate
from app.api.dependencies import get_current_admin
from app.services.route_service import RouteService

router = APIRouter(prefix="/routes", tags=["routes"])


def _service(db: AsyncSession = Depends(get_db)) -> RouteService:
    return RouteService(RouteRepository(db))


@router.get("", response_model=list[RouteOut])
async def list_routes(svc: RouteService = Depends(_service)):
    return await svc.list_routes()


@router.get("/{slug}", response_model=RouteDetail)
async def get_route(slug: str, svc: RouteService = Depends(_service)):
    return await svc.get_route(slug)


@router.post("", response_model=RouteOut, status_code=201)
async def create_route(
    data: RouteCreate,
    svc: RouteService = Depends(_service),
    _: Admin = Depends(get_current_admin),
):
    return await svc.create_route(data)


@router.patch("/{slug}", response_model=RouteOut)
async def update_route(
    slug: str,
    data: RouteUpdate,
    svc: RouteService = Depends(_service),
    _: Admin = Depends(get_current_admin),
):
    return await svc.update_route(slug, data)
