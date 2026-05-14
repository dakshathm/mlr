import uuid

from fastapi import HTTPException, status

from app.repositories.vehicle_repo import VehicleRepository
from app.schemas.vehicle import VehicleCreate, VehicleOut, VehicleUpdate


class VehicleService:
    def __init__(self, repo: VehicleRepository):
        self.repo = repo

    async def list_vehicles(self) -> list[VehicleOut]:
        vehicles = await self.repo.get_all(active_only=True)
        return [VehicleOut.model_validate(v) for v in vehicles]

    async def get_vehicle(self, vehicle_id: uuid.UUID) -> VehicleOut:
        vehicle = await self.repo.get_by_id(vehicle_id)
        if not vehicle:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Vehicle not found")
        return VehicleOut.model_validate(vehicle)

    async def create_vehicle(self, data: VehicleCreate) -> VehicleOut:
        vehicle = await self.repo.create(data)
        return VehicleOut.model_validate(vehicle)

    async def update_vehicle(self, vehicle_id: uuid.UUID, data: VehicleUpdate) -> VehicleOut:
        vehicle = await self.repo.get_by_id(vehicle_id)
        if not vehicle:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Vehicle not found")
        updated = await self.repo.update(vehicle, data)
        return VehicleOut.model_validate(updated)

    async def delete_vehicle(self, vehicle_id: uuid.UUID) -> None:
        vehicle = await self.repo.get_by_id(vehicle_id)
        if not vehicle:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Vehicle not found")
        await self.repo.delete(vehicle)
