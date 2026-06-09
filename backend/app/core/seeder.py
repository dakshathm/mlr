import logging

from app.core.config import settings
from app.core.db import AsyncSessionLocal
from app.core.security import hash_password
from app.repositories.admin_repo import AdminRepository

logger = logging.getLogger(__name__)


async def seed_admin() -> None:
    """Create the default admin account if no admin exists in the database."""
    async with AsyncSessionLocal() as db:
        repo = AdminRepository(db)
        existing = await repo.get_by_email(settings.ADMIN_EMAIL)
        if existing:
            return
        await repo.create(
            email=settings.ADMIN_EMAIL,
            hashed_password=hash_password(settings.ADMIN_PASSWORD),
        )
        logger.info("Default admin seeded: %s", settings.ADMIN_EMAIL)
