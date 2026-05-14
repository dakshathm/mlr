from fastapi import APIRouter, Cookie, Depends, Request, Response
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.db import get_db
from app.core.limiter import limiter
from app.repositories.admin_repo import AdminRepository
from app.schemas.auth import LoginRequest, TokenOut
from app.services.auth_service import AuthService

router = APIRouter(prefix="/auth", tags=["auth"])


def _service(db: AsyncSession = Depends(get_db)) -> AuthService:
    return AuthService(AdminRepository(db))


@router.post("/login", response_model=TokenOut)
@limiter.limit("5/15minutes")
async def login(request: Request, data: LoginRequest, response: Response, svc: AuthService = Depends(_service)):
    token_out, refresh = await svc.login(data)
    response.set_cookie(
        key="refresh_token",
        value=refresh,
        httponly=True,
        samesite="strict",
        secure=True,
        max_age=60 * 60 * 24 * 7,
    )
    return token_out


@router.post("/refresh", response_model=TokenOut)
async def refresh(refresh_token: str = Cookie(...), svc: AuthService = Depends(_service)):
    return await svc.refresh(refresh_token)


@router.post("/logout", status_code=204)
async def logout(response: Response):
    response.delete_cookie("refresh_token")
