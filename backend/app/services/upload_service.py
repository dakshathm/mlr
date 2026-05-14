import uuid
from pathlib import Path

import boto3
from botocore.exceptions import ClientError
from fastapi import HTTPException, UploadFile, status

from app.core.config import settings

ALLOWED_CONTENT_TYPES = {"image/jpeg", "image/png", "image/webp"}
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB


def _r2_client():
    return boto3.client(
        "s3",
        endpoint_url=settings.R2_ENDPOINT_URL,
        aws_access_key_id=settings.R2_ACCESS_KEY_ID,
        aws_secret_access_key=settings.R2_SECRET_ACCESS_KEY,
        region_name="auto",
    )


async def upload_image(file: UploadFile, folder: str = "vehicles") -> str:
    if file.content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE, detail="Only JPEG, PNG, or WebP allowed")

    contents = await file.read()
    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE, detail="File exceeds 5MB limit")

    ext = Path(file.filename or "upload").suffix or ".jpg"
    key = f"{folder}/{uuid.uuid4()}{ext}"

    try:
        client = _r2_client()
        client.put_object(
            Bucket=settings.R2_BUCKET_NAME,
            Key=key,
            Body=contents,
            ContentType=file.content_type,
        )
    except ClientError as e:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail="Upload failed") from e

    return f"{settings.R2_PUBLIC_URL}/{key}"


async def delete_image(key: str) -> None:
    try:
        client = _r2_client()
        client.delete_object(Bucket=settings.R2_BUCKET_NAME, Key=key)
    except ClientError as e:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail="Delete failed") from e
