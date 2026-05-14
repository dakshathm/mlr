from fastapi import HTTPException, status
from jose import JWTError

from app.core.security import create_access_token, create_refresh_token, decode_token, verify_password
from app.repositories.admin_repo import AdminRepository
from app.schemas.auth import LoginRequest, TokenOut


class AuthService:
    def __init__(self, repo: AdminRepository):
        self.repo = repo

    async def login(self, data: LoginRequest) -> tuple[TokenOut, str]:
        admin = await self.repo.get_by_email(data.email)
        if not admin or not verify_password(data.password, admin.hashed_password):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
        access = create_access_token(str(admin.id))
        refresh = create_refresh_token(str(admin.id))
        return TokenOut(access_token=access), refresh

    async def refresh(self, refresh_token: str) -> TokenOut:
        try:
            subject = decode_token(refresh_token)
        except JWTError:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token")
        return TokenOut(access_token=create_access_token(subject))
