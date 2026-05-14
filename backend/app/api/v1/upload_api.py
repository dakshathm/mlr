from fastapi import APIRouter, Depends, UploadFile
from pydantic import BaseModel

from app.models.admin import Admin
from app.api.dependencies import get_current_admin
from app.services.upload_service import delete_image, upload_image

router = APIRouter(prefix="/admin/upload", tags=["upload"])


class UploadOut(BaseModel):
    url: str


class DeleteRequest(BaseModel):
    key: str


@router.post("", response_model=UploadOut)
async def upload(
    file: UploadFile,
    folder: str = "vehicles",
    _: Admin = Depends(get_current_admin),
):
    url = await upload_image(file, folder=folder)
    return UploadOut(url=url)


@router.delete("", status_code=204)
async def delete(
    data: DeleteRequest,
    _: Admin = Depends(get_current_admin),
):
    await delete_image(data.key)
