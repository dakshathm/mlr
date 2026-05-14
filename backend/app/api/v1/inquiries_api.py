import uuid

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.models.admin import Admin
from app.models.inquiry import InquiryStatus
from app.repositories.inquiry_repo import InquiryRepository
from app.schemas.inquiry import InquiryCreate, InquiryListOut, InquiryOut, InquiryStatusUpdate
from app.api.dependencies import get_current_admin
from app.services.inquiry_service import InquiryService

router = APIRouter(prefix="/inquiries", tags=["inquiries"])


def _service(db: AsyncSession = Depends(get_db)) -> InquiryService:
    return InquiryService(InquiryRepository(db))


@router.post("", response_model=InquiryOut, status_code=201)
async def submit_inquiry(data: InquiryCreate, svc: InquiryService = Depends(_service)):
    return await svc.submit(data)


@router.get("", response_model=InquiryListOut)
async def list_inquiries(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    route_id: uuid.UUID | None = None,
    status: InquiryStatus | None = None,
    svc: InquiryService = Depends(_service),
    _: Admin = Depends(get_current_admin),
):
    return await svc.list_inquiries(page=page, limit=limit, route_id=route_id, status=status)


@router.patch("/{inquiry_id}", response_model=InquiryOut)
async def update_inquiry_status(
    inquiry_id: uuid.UUID,
    data: InquiryStatusUpdate,
    svc: InquiryService = Depends(_service),
    _: Admin = Depends(get_current_admin),
):
    return await svc.update_status(inquiry_id, data.status)
