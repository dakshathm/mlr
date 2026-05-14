import uuid
from datetime import date

from fastapi import HTTPException, status

from app.models.fare import Fare, VehicleType
from app.repositories.fare_repo import FareRepository
from app.repositories.route_repo import RouteRepository
from app.schemas.fare import FareCalculated, FareOut, FareUpdate

VEHICLE_MULTIPLIERS = {
    VehicleType.SEDAN: 1.0,
    VehicleType.MUV: 1.5,
    VehicleType.TEMPO: 2.0,
}


def _is_surge_active(fare: Fare) -> bool:
    if fare.surge_pct == 0:
        return False
    today = date.today()
    if fare.surge_start_date and fare.surge_end_date:
        return fare.surge_start_date <= today <= fare.surge_end_date
    return False


def calculate_fare(fare: Fare, distance_km: int) -> FareCalculated:
    base = fare.base_fare + (distance_km * fare.per_km_rate)
    multiplier = VEHICLE_MULTIPLIERS.get(fare.vehicle_type, 1.0)
    one_way = int(base * multiplier)
    if _is_surge_active(fare):
        one_way = int(one_way * (1 + fare.surge_pct / 100))
    round_trip = int(one_way * (2 - fare.return_discount_pct / 100))
    return FareCalculated(vehicle_type=fare.vehicle_type, one_way=one_way, round_trip=round_trip)


class FareService:
    def __init__(self, fare_repo: FareRepository, route_repo: RouteRepository):
        self.fare_repo = fare_repo
        self.route_repo = route_repo

    async def get_fares_for_route(self, route_slug: str) -> list[FareCalculated]:
        route = await self.route_repo.get_by_slug(route_slug)
        if not route:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Route not found")
        fares = await self.fare_repo.get_by_route(route.id)
        return [calculate_fare(f, route.distance_km) for f in fares]

    async def update_fare(self, fare_id: uuid.UUID, data: FareUpdate) -> FareOut:
        fare = await self.fare_repo.get_by_id(fare_id)
        if not fare:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Fare not found")
        updated = await self.fare_repo.update(fare, data)
        return FareOut.model_validate(updated)
