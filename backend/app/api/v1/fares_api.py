import uuid

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.models.admin import Admin
from app.repositories.fare_repo import FareRepository
from app.repositories.route_repo import RouteRepository
from app.schemas.fare import FareCalculated, FareOut, FareUpdate
from app.api.dependencies import get_current_admin
from app.services.fare_service import FareService

router = APIRouter(prefix="/fares", tags=["fares"])


def _service(db: AsyncSession = Depends(get_db)) -> FareService:
    return FareService(FareRepository(db), RouteRepository(db))


@router.get("/{route_slug}", response_model=list[FareCalculated])
async def get_fares(route_slug: str, svc: FareService = Depends(_service)):
    return await svc.get_fares_for_route(route_slug)


@router.patch("/{fare_id}", response_model=FareOut)
async def update_fare(
    fare_id: uuid.UUID,
    data: FareUpdate,
    svc: FareService = Depends(_service),
    _: Admin = Depends(get_current_admin),
):
    return await svc.update_fare(fare_id, data)
