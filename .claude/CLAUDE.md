@AGENTS.md

# Mangalore Travels Corporation — Code-Level Rules

## Stack
- Frontend: Next.js 15 (App Router), Tailwind CSS v4
- Backend: FastAPI (Python 3.12+), SQLAlchemy 2.x async, Alembic
- Database: PostgreSQL (async via asyncpg)
- See `.claude/architecture.md` for full breakdown

## SEO Rules (Non-Negotiable)
- Every public page MUST have `generateMetadata()` returning title, description, canonical, and OG tags
- Every public page MUST inject JSON-LD schema via `<script type="application/ld+json">`
- Route pages (`/mangalore-to-*`) use Static Generation (`generateStaticParams`) + ISR (`revalidate: 3600`)
- URL slugs must be clean hyphenated: `/mangalore-to-coorg-cab` — never query params
- `sitemap.ts` must include all route pages and blog posts (auto-generated from DB at build)
- `robots.ts` must block `/admin/` and allow everything else
- No route page is complete without: H1, fare table, FAQ section (5-6 Q&A), WhatsApp CTA, 3-5 internal links

## Backend Layer Rules
- Routes → Services only (never call repositories from routes)
- Services → contain all business logic, no FastAPI imports
- Repositories → only DB reads/writes, no business logic
- ORM models never leak outside the repository layer — convert to Pydantic schemas at the service boundary
- All DB writes use transactions
- Admin endpoints require JWT Bearer token; all public endpoints are unauthenticated

## Frontend Component Rules
- WhatsApp floating button MUST be present on every page (fixed bottom-right)
- WhatsApp message must be pre-filled and context-aware (route page → destination in message)
- Animations: only `opacity` and `transform` (GPU-accelerated), always respect `prefers-reduced-motion`
- Touch targets: minimum 44px on mobile
- Red color (#B91C1C) used only for CTAs, badges, icons — max 8-10% of viewport

## Admin Rules
- `/admin/*` pages: `<meta name="robots" content="noindex, nofollow">` on every admin page
- Admin is single-account (no multi-user at this stage)
- Fare changes must trigger ISR revalidation of the affected route page + IndexNow ping

## File References
- Full architecture: `.claude/architecture.md`
- Module status and roadmap: `.claude/project_status.md`
- Admin panel spec: `.claude/admin_dashboard.md`
- Change history: `.claude/changelog.md`
