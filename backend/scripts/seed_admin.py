"""
Run once to create the admin account in PostgreSQL.

Usage (from the backend/ directory):
    python scripts/seed_admin.py
"""

import asyncio
import sys
import os

# Make sure the app package is importable
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from sqlalchemy.ext.asyncio import AsyncSession, create_async_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.future import select

from app.core.config import settings
from app.core.security import hash_password
from app.models.admin import Admin


async def seed() -> None:
    engine = create_async_engine(settings.DATABASE_URL, echo=False)
    async_session = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

    async with async_session() as db:
        # Check if admin already exists
        result = await db.execute(select(Admin).where(Admin.email == settings.ADMIN_EMAIL))
        existing = result.scalar_one_or_none()

        if existing:
            print(f"✅  Admin already exists: {settings.ADMIN_EMAIL}")
        else:
            admin = Admin(
                email=settings.ADMIN_EMAIL,
                hashed_password=hash_password(settings.ADMIN_PASSWORD),
            )
            db.add(admin)
            await db.commit()
            print(f"✅  Admin created: {settings.ADMIN_EMAIL}")
            print(f"    Password: {settings.ADMIN_PASSWORD}")
            print("    Change this password after first login!")

    await engine.dispose()


if __name__ == "__main__":
    asyncio.run(seed())
