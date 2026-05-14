import uuid

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.fare import Fare
from app.schemas.fare import FareCreate, FareUpdate


class FareRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_by_route(self, route_id: uuid.UUID) -> list[Fare]:
        result = await self.db.execute(select(Fare).where(Fare.route_id == route_id))
        return list(result.scalars().all())

    async def get_by_id(self, fare_id: uuid.UUID) -> Fare | None:
        result = await self.db.execute(select(Fare).where(Fare.id == fare_id))
        return result.scalar_one_or_none()

    async def create(self, data: FareCreate) -> Fare:
        fare = Fare(**data.model_dump())
        self.db.add(fare)
        await self.db.commit()
        await self.db.refresh(fare)
        return fare

    async def update(self, fare: Fare, data: FareUpdate) -> Fare:
        for field, value in data.model_dump(exclude_none=True).items():
            setattr(fare, field, value)
        await self.db.commit()
        await self.db.refresh(fare)
        return fare
