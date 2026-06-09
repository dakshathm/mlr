import sys
import os
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
import asyncio
from app.core.config import settings
from app.core.security import hash_password
from app.core.db import AsyncSessionLocal
from app.repositories.admin_repo import AdminRepository

async def main() -> None:
    async with AsyncSessionLocal() as session:
        repo = AdminRepository(session)
        existing = await repo.get_by_email(settings.ADMIN_EMAIL)
        if existing:
            # Update password if admin already exists
            await repo.db.execute(
                "UPDATE admins SET hashed_password = :hp WHERE email = :email",
                {"hp": hash_password(settings.ADMIN_PASSWORD), "email": settings.ADMIN_EMAIL},
            )
            await repo.db.commit()
            print(f"Updated password for existing admin: {settings.ADMIN_EMAIL}")
        else:
            hashed = hash_password(settings.ADMIN_PASSWORD)
            await repo.create(email=settings.ADMIN_EMAIL, hashed_password=hashed)
            print(f"Created admin user: {settings.ADMIN_EMAIL}")

if __name__ == "__main__":
    asyncio.run(main())
