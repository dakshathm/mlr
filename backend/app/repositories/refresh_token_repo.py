import uuid
from datetime import datetime

from sqlalchemy import update
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.models.refresh_token import RefreshToken


class RefreshTokenRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def create(
        self,
        admin_id: uuid.UUID,
        token_hash: str,
        family_id: str,
        expires_at: datetime,
    ) -> RefreshToken:
        rt = RefreshToken(
            admin_id=admin_id,
            token_hash=token_hash,
            family_id=family_id,
            expires_at=expires_at,
        )
        self.db.add(rt)
        await self.db.commit()
        await self.db.refresh(rt)
        return rt

    async def get_by_hash(self, token_hash: str) -> RefreshToken | None:
        res = await self.db.execute(
            select(RefreshToken).where(RefreshToken.token_hash == token_hash)
        )
        return res.scalar_one_or_none()

    async def revoke(self, token_hash: str, reason: str = "used") -> None:
        await self.db.execute(
            update(RefreshToken)
            .where(RefreshToken.token_hash == token_hash)
            .values(revoked=True, revoked_reason=reason)
        )
        await self.db.commit()

    async def revoke_family(self, family_id: str, reason: str = "reuse_detected") -> None:
        """Revoke every token in a family — called on reuse detection."""
        await self.db.execute(
            update(RefreshToken)
            .where(RefreshToken.family_id == family_id)
            .values(revoked=True, revoked_reason=reason)
        )
        await self.db.commit()

    async def revoke_all_for_admin(self, admin_id: uuid.UUID, reason: str = "logout_all") -> None:
        await self.db.execute(
            update(RefreshToken)
            .where(RefreshToken.admin_id == admin_id)
            .values(revoked=True, revoked_reason=reason)
        )
        await self.db.commit()
