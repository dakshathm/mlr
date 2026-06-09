#!/usr/bin/env bash
set -e

echo "⏳  Waiting for database to be ready..."
python - <<'EOF'
import asyncio, asyncpg, os, sys, time

async def wait():
    url = os.environ["DATABASE_URL"].replace("postgresql+asyncpg://", "postgresql://")
    for i in range(30):
        try:
            conn = await asyncpg.connect(url)
            await conn.close()
            print("✅  Database is ready.")
            return
        except Exception:
            print(f"   Retrying ({i+1}/30)...")
            await asyncio.sleep(2)
    print("❌  Could not connect to database.")
    sys.exit(1)

asyncio.run(wait())
EOF

echo "🔧  Checking Alembic migration state..."
python - <<'EOF'
import asyncio, asyncpg, os

async def fix_migration_state():
    url = os.environ["DATABASE_URL"].replace("postgresql+asyncpg://", "postgresql://")
    conn = await asyncpg.connect(url)
    try:
        has_ver_table = await conn.fetchval(
            "SELECT EXISTS(SELECT 1 FROM information_schema.tables WHERE table_name='alembic_version')"
        )
        version = None
        if has_ver_table:
            version = await conn.fetchval("SELECT version_num FROM alembic_version LIMIT 1")
            if version == "manual_initial":
                await conn.execute("DELETE FROM alembic_version")
                print("   Cleared stale alembic_version 'manual_initial'.")
                version = None

        # If no valid alembic version but tables already exist, stamp rather than re-create
        if version is None:
            has_tables = await conn.fetchval(
                "SELECT EXISTS(SELECT 1 FROM information_schema.tables WHERE table_name='admins')"
            )
            if has_tables:
                open("/tmp/alembic_stamp", "w").close()
                print("   Existing schema detected — will stamp as head.")
    finally:
        await conn.close()

asyncio.run(fix_migration_state())
EOF

if [ -f /tmp/alembic_stamp ]; then
    echo "🔖  Stamping existing schema as head..."
    alembic stamp head
    rm /tmp/alembic_stamp
fi

echo "📦  Running Alembic migrations..."
alembic upgrade head

echo "🌱  Seeding admin account..."
python scripts/seed_admin.py

echo "🚀  Starting FastAPI..."
exec uvicorn app.main:app --host 0.0.0.0 --port 8009 --reload
