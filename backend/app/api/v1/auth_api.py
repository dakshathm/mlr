from fastapi import APIRouter, Depends, Request
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.core.limiter import limiter
from app.repositories.admin_repo import AdminRepository
from app.repositories.refresh_token_repo import RefreshTokenRepository
from app.schemas.auth import LoginOut, LoginRequest, LogoutRequest, RefreshRequest, TokenOut
from app.services.auth_service import AuthService

router = APIRouter(prefix="/auth", tags=["auth"])


def _service(db: AsyncSession = Depends(get_db)) -> AuthService:
    return AuthService(AdminRepository(db), RefreshTokenRepository(db))


@router.post("/login", response_model=LoginOut)
@limiter.limit("5/15minutes")
async def login(
    request: Request,
    data: LoginRequest,
    svc: AuthService = Depends(_service),
):
    return await svc.login(data)


@router.post("/refresh", response_model=TokenOut)
@limiter.limit("30/minute")
async def refresh(
    request: Request,
    body: RefreshRequest,
    svc: AuthService = Depends(_service),
):
    return await svc.refresh(body.refresh_token)


@router.post("/logout", status_code=204)
async def logout(
    body: LogoutRequest,
    svc: AuthService = Depends(_service),
):
    await svc.logout(body.refresh_token)
