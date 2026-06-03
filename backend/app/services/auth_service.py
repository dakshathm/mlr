import uuid
from datetime import UTC, datetime, timedelta

from fastapi import HTTPException, status
from jose import JWTError

from app.core.config import settings
from app.core.security import (
    create_access_token,
    create_refresh_token,
    decode_refresh_token,
    hash_refresh_token,
    verify_password,
)
from app.repositories.admin_repo import AdminRepository
from app.repositories.refresh_token_repo import RefreshTokenRepository
from app.schemas.auth import AdminInfo, LoginOut, LoginRequest, LogoutRequest, TokenOut


class AuthService:
    def __init__(self, admin_repo: AdminRepository, rt_repo: RefreshTokenRepository):
        self.repo = admin_repo
        self.rt_repo = rt_repo

    async def login(self, data: LoginRequest) -> LoginOut:
        admin = await self.repo.get_by_email(data.email)
        if not admin or not verify_password(data.password, admin.hashed_password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid credentials",
            )

        access_token = create_access_token(str(admin.id))
        raw_refresh, family_id = create_refresh_token(str(admin.id))

        expires_at = datetime.now(UTC) + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
        await self.rt_repo.create(
            admin_id=admin.id,
            token_hash=hash_refresh_token(raw_refresh),
            family_id=family_id,
            expires_at=expires_at,
        )

        return LoginOut(
            access_token=access_token,
            refresh_token=raw_refresh,
            admin=AdminInfo(id=str(admin.id), email=admin.email),
        )

    async def refresh(self, raw_token: str) -> TokenOut:
        # Step 1: Verify JWT signature & extract claims
        try:
            subject, family_id = decode_refresh_token(raw_token)
        except JWTError:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid refresh token",
            )

        # Step 2: Look up stored hash
        token_hash = hash_refresh_token(raw_token)
        stored = await self.rt_repo.get_by_hash(token_hash)

        if not stored:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Refresh token not recognised",
            )

        # Step 3: Reuse detection — token already revoked
        if stored.revoked:
            # Compromise: revoke the entire family and all admin sessions
            await self.rt_repo.revoke_family(stored.family_id, reason="reuse_detected")
            await self.rt_repo.revoke_all_for_admin(stored.admin_id, reason="compromise")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Token reuse detected — all sessions have been invalidated.",
            )

        # Step 4: Check expiry
        if stored.expires_at.replace(tzinfo=UTC) < datetime.now(UTC):
            await self.rt_repo.revoke(token_hash, reason="expired")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Refresh token expired",
            )

        # Step 5: Rotate — revoke old, issue new (same family)
        await self.rt_repo.revoke(token_hash, reason="rotated")

        new_access = create_access_token(subject)
        new_raw_refresh, _ = create_refresh_token(subject, family_id=stored.family_id)

        new_expires_at = datetime.now(UTC) + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
        await self.rt_repo.create(
            admin_id=stored.admin_id,
            token_hash=hash_refresh_token(new_raw_refresh),
            family_id=stored.family_id,
            expires_at=new_expires_at,
        )

        return TokenOut(access_token=new_access, refresh_token=new_raw_refresh)

    async def logout(self, raw_token: str) -> None:
        token_hash = hash_refresh_token(raw_token)
        stored = await self.rt_repo.get_by_hash(token_hash)
        if stored and not stored.revoked:
            await self.rt_repo.revoke(token_hash, reason="logout")
