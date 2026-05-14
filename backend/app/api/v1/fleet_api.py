import uuid

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.models.admin import Admin
from app.repositories.vehicle_repo import VehicleRepository
from app.schemas.vehicle import VehicleCreate, VehicleOut, VehicleUpdate
from app.api.dependencies import get_current_admin
from app.services.vehicle_service import VehicleService

router = APIRouter(prefix="/fleet", tags=["fleet"])


def _service(db: AsyncSession = Depends(get_db)) -> VehicleService:
    return VehicleService(VehicleRepository(db))


@router.get("", response_model=list[VehicleOut])
async def list_fleet(svc: VehicleService = Depends(_service)):
    return await svc.list_vehicles()


@router.get("/{vehicle_id}", response_model=VehicleOut)
async def get_vehicle(vehicle_id: uuid.UUID, svc: VehicleService = Depends(_service)):
    return await svc.get_vehicle(vehicle_id)


@router.post("", response_model=VehicleOut, status_code=201)
async def create_vehicle(
    data: VehicleCreate,
    svc: VehicleService = Depends(_service),
    _: Admin = Depends(get_current_admin),
):
    return await svc.create_vehicle(data)


@router.patch("/{vehicle_id}", response_model=VehicleOut)
async def update_vehicle(
    vehicle_id: uuid.UUID,
    data: VehicleUpdate,
    svc: VehicleService = Depends(_service),
    _: Admin = Depends(get_current_admin),
):
    return await svc.update_vehicle(vehicle_id, data)


@router.delete("/{vehicle_id}", status_code=204)
async def delete_vehicle(
    vehicle_id: uuid.UUID,
    svc: VehicleService = Depends(_service),
    _: Admin = Depends(get_current_admin),
):
    await svc.delete_vehicle(vehicle_id)
