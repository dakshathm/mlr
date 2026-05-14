import uuid

from fastapi import HTTPException, status

from app.models.inquiry import InquiryStatus
from app.repositories.inquiry_repo import InquiryRepository
from app.schemas.inquiry import InquiryCreate, InquiryListOut, InquiryOut


class InquiryService:
    def __init__(self, repo: InquiryRepository):
        self.repo = repo

    async def submit(self, data: InquiryCreate) -> InquiryOut:
        inquiry = await self.repo.create(data)
        return InquiryOut.model_validate(inquiry)

    async def list_inquiries(
        self,
        page: int,
        limit: int,
        route_id: uuid.UUID | None,
        status: InquiryStatus | None,
    ) -> InquiryListOut:
        inquiries, total = await self.repo.get_all(page=page, limit=limit, route_id=route_id, status=status)
        return InquiryListOut(
            data=[InquiryOut.model_validate(i) for i in inquiries],
            total=total,
            page=page,
            limit=limit,
        )

    async def update_status(self, inquiry_id: uuid.UUID, new_status: InquiryStatus) -> InquiryOut:
        inquiry = await self.repo.get_by_id(inquiry_id)
        if not inquiry:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Inquiry not found")
        updated = await self.repo.update_status(inquiry, new_status)
        return InquiryOut.model_validate(updated)
