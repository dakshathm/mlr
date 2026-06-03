#!/usr/bin/env bash
# Run from the backend/ directory:
#   bash scripts/setup_db.sh

set -e
echo "━━━ 1. Generate migration (detects all model changes) ━━━"
alembic revision --autogenerate -m "initial_schema_with_refresh_tokens"

echo ""
echo "━━━ 2. Apply migration to PostgreSQL ━━━"
alembic upgrade head

echo ""
echo "━━━ 3. Seed admin account ━━━"
python scripts/seed_admin.py

echo ""
echo "✅  Database ready."
