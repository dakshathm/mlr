# Changelog — Mangalore Travels Corporation

Format: `## YYYY-MM-DD HH:MM — <summary> (<author>)`

---

## 2026-05-14 12:00 — Scaffold full Next.js 15 frontend from Figma design (saxen)

- **Project init:** Manually scaffolded `code/frontend/` — `package.json` (Next.js 15.3.2, React 19, Tailwind v4), `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`. Build passes clean with 0 TS errors.
- **App shell:** `src/app/globals.css` — Tailwind v4 `@import` + `@theme` with design tokens (fonts + brand colors from Figma). Root `layout.tsx` loads all 5 Google Fonts (Urbanist, Anton SC, Fustat, Montserrat, Poppins) via CDN link.
- **SEO infrastructure:** `sitemap.ts` — all 8 route slugs + 7 static pages. `robots.ts` — blocks `/admin/`, allows all else.
- **Layout components:** `components/layout/Header.tsx` — sticky nav, mobile hamburger drawer, WhatsApp-linked Book Now CTA. `Footer.tsx` — 4-column grid (brand, Quick Links, Service, Location), bottom bar with email/phone, large brand wordmark. `WhatsAppButton.tsx` — fixed bottom-right, pulse animation, pre-filled message.
- **Section components (from Figma design):** `HeroSection.tsx` — black hero, Anton SC "SINCE 2010", star rating, chevron arrows, red car. `AboutSection.tsx` — 2-col layout with heading/image + services numbered grid (01-08). `ServicesBanner.tsx` — red full-width banner. `ServiceCards.tsx` — 3 service cards (Airport, Outstation, Tempo Traveller). `Testimonials.tsx` — 3 review cards with avatars and star ratings. `FAQSection.tsx` (client component) — 5-question accordion.
- **UI primitives:** `Button.tsx` (3 variants, 3 sizes), `Card.tsx`.
- **Types + API client:** `src/types/index.ts` — all 7 data model types + `ApiResponse<T>` envelope. `src/lib/api.ts` — typed wrappers for all 8 API endpoints + `buildWhatsAppUrl` helper.
- **Homepage:** `src/app/(public)/page.tsx` — SSG, `generateMetadata()` with title/desc/OG/canonical, JSON-LD `LocalBusiness` + `AggregateRating` + `FAQPage` schema, all sections composed.
- **Architecture.md:** Updated design token fonts from placeholder (Playfair Display / Inter) to actual Figma fonts (Urbanist / Anton SC / Fustat / Montserrat / Poppins).
- **Images:** Figma CDN URLs used as temporary placeholders in all section components. Must be replaced with R2-hosted assets before launch.

## 2026-05-09 14:30 — Auth hardening, UUIDv7, Google Reviews testimonials (saxen)

- **Bug fix:** `get_current_admin` was calling `repo.get_by_email(admin_id)` — token subject is a UUID string, not email. Fixed: added `AdminRepository.get_by_id()`, dependency now calls `get_by_id(uuid.UUID(admin_id))`.
- **Architecture fix:** Moved `get_current_admin` + `bearer_scheme` out of `app/services/auth_service.py` (service layer must not import FastAPI DI/security modules) into new `app/api/dependencies.py`. All 7 API route files updated to import from there.
- **Rate limiting:** Added `slowapi` — `POST /api/v1/auth/login` limited to 5 requests per 15 minutes per IP. Limiter instance lives in `app/core/limiter.py` (avoids circular import with `main.py`).
- **UUIDv7:** All 8 models (`Route`, `Fare`, `Vehicle`, `Inquiry`, `Testimonial`, `FAQ`, `BlogPost`, `Admin`) now use `uuid7()` from `uuid_extensions` as the primary key default. Time-ordered, avoids index fragmentation.
- **Testimonials → Google Reviews:** `Testimonial` model overhauled — stores Google Places API review data: `google_review_id` (dedup key), `author_url` (link to reviewer's Google profile), `profile_photo_url`, `google_time`, `relative_time`, `is_shown` (admin hide toggle). New `google_reviews_service.py` syncs reviews via Places API, filters out default avatars and empty-text reviews. New `POST /api/v1/testimonials/sync` admin endpoint triggers sync. Old `submit`/`approve` flow removed — reviews come from Google only.
- **VSCode fix:** Added `backend/.vscode/settings.json` pointing interpreter to `.venv/bin/python`. Resolves false "unresolved import" warnings.

## 2026-05-09 13:30 — Scaffold full FastAPI backend (saxen)

- Created complete backend under `code/backend/`: requirements.txt, venv, all layers
- **Models (8):** Route, Fare (with VehicleType enum + surge logic), Vehicle, Inquiry (status workflow), Testimonial, FAQ, BlogPost, Admin
- **Schemas (8 modules):** Pydantic v2 request/response schemas per resource, FareCalculated for computed output
- **Repositories (7):** Async SQLAlchemy 2.x queries, strict DB-only layer, pagination on Inquiry list
- **Services (8):** All business logic isolated from FastAPI — fare calculation formula (base + per_km × multiplier + surge − return_discount), auth JWT login/refresh
- **API routes (8 modules):** All 31 endpoints registered, public GETs unauthenticated, all writes/admin reads JWT-protected
- **Alembic:** env.py configured for async engine, all models imported for autogenerate
- **Upload service:** R2 via boto3 S3-compat API, 5MB limit, JPEG/PNG/WebP only
- **Verified:** `from app.main import app` imports cleanly, all 31 routes registered

## 2026-05-09 12:30 — Replace Cloudinary with Cloudflare CDN + R2 for image/asset layer (saxen)

- `architecture.md`: Updated tech stack table — Cloudinary removed, replaced with: Cloudflare DNS proxy (CDN layer in front of Vercel + Railway), Cloudflare R2 (image storage, S3-compatible, zero egress), Next.js `next/image` (WebP/AVIF conversion + `srcset`), boto3 S3-compat client for R2 uploads in FastAPI.
- `architecture.md`: Added full Cloudflare setup section — DNS proxy rules, R2 bucket config, boto3 client snippet, `next.config.ts` `remotePatterns`, Cloudflare cache rules per asset type.
- `architecture.md`: Updated env vars — removed `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, added `R2_*` vars and `CLOUDFLARE_ACCOUNT_ID` to backend.
- `admin_dashboard.md`: Updated Fleet Management upload description (R2 via FastAPI upload endpoint), added `POST /api/v1/admin/upload` and `DELETE` endpoints to admin API table.
- `project_status.md`: Updated dependency from "Cloudinary account" to "Cloudflare R2 bucket + API token + custom domain".

## 2026-05-09 12:00 — Initialize project documentation and architecture from blueprint (saxen)

- Created `code/.claude/architecture.md` — full system architecture: Next.js 15 frontend (SSG/ISR), FastAPI backend, PostgreSQL, Alembic, Tailwind v4, Cloudinary, Vercel + Railway hosting. Includes layer breakdown, data flow diagrams, SEO strategy, WhatsApp integration, GA4 events, design tokens, Core Web Vitals targets, and env vars.
- Created `code/.claude/project_status.md` — complete module map for frontend (26 items) and backend (20 items), route page checklist (8 destinations), per-page SEO checklist, and dependency/blockers list.
- Created `code/.claude/changelog.md` — this file.
- Created `code/.claude/admin_dashboard.md` — full admin panel specification: modules (Fare Management, Fleet, Route Pages, Testimonials, Booking Inquiries, WhatsApp Templates, Analytics Snapshot), fare calculation logic, auth rules, and implementation notes.
- Supersedes earlier placeholder entries: previous changelog entries described a conversion utility (HTML→TSX) that is not relevant to this project. Those entries are removed.
- Tech stack locked: **Frontend = Next.js 15**, **Backend = FastAPI**, **DB = PostgreSQL** (not SQLite as originally suggested in PDF).
