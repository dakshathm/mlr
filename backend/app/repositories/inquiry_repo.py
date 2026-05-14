import uuid

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.inquiry import Inquiry, InquiryStatus
from app.schemas.inquiry import InquiryCreate


class InquiryRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_all(
        self,
        page: int = 1,
        limit: int = 20,
        route_id: uuid.UUID | None = None,
        status: InquiryStatus | None = None,
    ) -> tuple[list[Inquiry], int]:
        q = select(Inquiry)
        if route_id:
            q = q.where(Inquiry.route_id == route_id)
        if status:
            q = q.where(Inquiry.status == status)

        total_q = select(func.count()).select_from(q.subquery())
        total = (await self.db.execute(total_q)).scalar_one()

        q = q.order_by(Inquiry.created_at.desc()).offset((page - 1) * limit).limit(limit)
        result = await self.db.execute(q)
        return list(result.scalars().all()), total

    async def get_by_id(self, inquiry_id: uuid.UUID) -> Inquiry | None:
        result = await self.db.execute(select(Inquiry).where(Inquiry.id == inquiry_id))
        return result.scalar_one_or_none()

    async def create(self, data: InquiryCreate) -> Inquiry:
        inquiry = Inquiry(**data.model_dump())
        self.db.add(inquiry)
        await self.db.commit()
        await self.db.refresh(inquiry)
        return inquiry

    async def update_status(self, inquiry: Inquiry, status: InquiryStatus) -> Inquiry:
        inquiry.status = status
        await self.db.commit()
        await self.db.refresh(inquiry)
        return inquiry
