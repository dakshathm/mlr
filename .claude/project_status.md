# Project Status — Mangalore Travels Corporation

Last updated: 2026-05-14

---

## Current Phase: **Foundation & Architecture Setup**

---

## Module Map

### Frontend (Next.js 15 — `code/frontend/`)

| Module | Status | Notes |
|---|---|---|
| Project scaffold (Next.js 15 + Tailwind v4) | DONE | Manual scaffold, builds clean |
| Design tokens (colors, typography) | DONE | Tailwind v4 `@theme` in `globals.css` |
| Global layout (Header, Footer) | DONE | Sticky header, NAP footer, nav links |
| WhatsApp floating button | DONE | Fixed bottom-right, pulse animation |
| Homepage | DONE | Hero, about, services banner, service cards, testimonials, FAQ |
| Route pages (SSG + ISR) | NOT STARTED | `/mangalore-to-[destination]-cab` |
| Fleet page | NOT STARTED | Vehicle cards |
| About page | NOT STARTED | 15-year legacy content |
| Contact page | NOT STARTED | Form + map |
| Corporate page | NOT STARTED | |
| Wedding page | NOT STARTED | |
| Blog (index + post) | NOT STARTED | `[slug]` dynamic route |
| Admin login | NOT STARTED | JWT-protected |
| Admin dashboard | NOT STARTED | Fare, fleet, routes, inquiries, testimonials |
| SEO — generateMetadata() | DONE | Homepage has title/desc/OG/canonical |
| SEO — JSON-LD schemas | DONE | Homepage: LocalBusiness + AggregateRating + FAQPage |
| SEO — sitemap.ts | DONE | All 8 routes + static pages included |
| SEO — robots.ts | DONE | Blocks /admin/ |
| GA4 event tracking | NOT STARTED | 8 custom events |
| IndexNow API ping | NOT STARTED | On ISR revalidation |
| Core Web Vitals optimization | NOT STARTED | LCP ≤ 2.5s, Lighthouse ≥ 90 |
| Image downloads (logos, cars) | NOT STARTED | Replace Figma CDN URLs in components |

### Backend (FastAPI — `code/backend/`)

| Module | Status | Notes |
|---|---|---|
| Project scaffold (FastAPI + SQLAlchemy async) | NOT STARTED | `requirements.txt`, `main.py` |
| Core config + settings module | NOT STARTED | `app/core/config.py` |
| PostgreSQL async session | NOT STARTED | `app/core/db.py` |
| Alembic migrations setup | NOT STARTED | `alembic/` |
| DB Models | NOT STARTED | Route, Fare, Vehicle, Inquiry, Testimonial, BlogPost, Admin |
| Pydantic schemas | NOT STARTED | Request/response schemas per resource |
| Repository layer | NOT STARTED | Async DB queries per model |
| Service layer | NOT STARTED | Business logic |
| API routes — /routes | NOT STARTED | GET list, GET by slug |
| API routes — /fleet | NOT STARTED | GET list, GET by id |
| API routes — /fares | NOT STARTED | GET by route slug, PATCH (admin) |
| API routes — /inquiries | NOT STARTED | POST (public), GET (admin) |
| API routes — /testimonials | NOT STARTED | GET (public), POST, PATCH (admin) |
| API routes — /blog | NOT STARTED | GET list, GET by slug |
| API routes — /auth | NOT STARTED | Login, refresh token |
| Admin JWT auth middleware | NOT STARTED | httpOnly refresh cookie |
| CORS configuration | NOT STARTED | Allow frontend origin |
| Structured logging | NOT STARTED | JSON logs with request_id |
| Tests (pytest + httpx) | NOT STARTED | |
| Docker setup | NOT STARTED | `docker-compose.yml` |
| Seed data | NOT STARTED | Initial routes, fares, fleet |

---

## Immediate Next Steps (Priority Order)

1. **Backend scaffold** — FastAPI project structure, config, DB session, Alembic init
2. **DB models + migrations** — All 7 models, initial migration
3. **Backend API routes** — Routes, Fleet, Fares (public GET endpoints first)
4. **Seed data** — 8 route pages worth of data, 3 vehicle types, fare tables
5. **Frontend scaffold** — Next.js 15, Tailwind v4, design tokens
6. **Route pages (SSG)** — Highest SEO priority — static generation with JSON-LD
7. **Homepage** — Hero, route cards, trust pillars
8. **Global components** — Header, Footer, WhatsApp button
9. **Admin backend** — Auth + protected write endpoints
10. **Admin frontend** — Dashboard UI

---

## Route Pages Checklist (8 destinations)

Each route page requires: H1, meta, distance/duration table, fare table, vehicle options, "Why choose us" bullets, FAQ (5-6 Q&A with schema), CTA to WhatsApp, 3-5 internal links.

| Route | Slug | Status |
|---|---|---|
| Mangalore → Udupi | `/mangalore-to-udupi-cab` | NOT STARTED |
| Mangalore → Coorg | `/mangalore-to-coorg-cab` | NOT STARTED |
| Mangalore → Bangalore | `/mangalore-to-bangalore-cab` | NOT STARTED |
| Mangalore → Kukke Subramanya | `/mangalore-to-kukke-subramanya-cab` | NOT STARTED |
| Mangalore → Dharmasthala | `/mangalore-to-dharmasthala-cab` | NOT STARTED |
| Mangalore → Murudeshwar | `/mangalore-to-murudeshwar-cab` | NOT STARTED |
| Mangalore → Gokarna | `/mangalore-to-gokarna-cab` | NOT STARTED |
| Airport Transfer | `/mangalore-airport-transfer` | NOT STARTED |

---

## SEO Checklist (Per Route Page)

- [ ] Title tag: 60-65 chars, primary keyword first, brand last
- [ ] Meta description: 150-160 chars, includes CTA and phone
- [ ] Single H1 with primary keyword
- [ ] Clean URL slug (hyphenated)
- [ ] `LocalBusiness` + `FAQPage` + `BreadcrumbList` JSON-LD
- [ ] Image alt text: keyword-rich, unique per image
- [ ] 3-5 internal links to other route/fleet pages
- [ ] Self-referencing canonical tag
- [ ] 800-1200 words minimum body content
- [ ] FAQ section: 5-6 natural-language Q&A pairs

---

## Dependencies / Blockers

- Phone number needed from client (currently placeholder)
- Real fare data needed from client
- Cloudflare account needed: R2 bucket (`mtc-assets`), R2 API token, custom domain (`assets.mangaloretravelscorporation.com`) pointed to R2
- Vercel project + Railway/Render account for deployment
- Google Analytics 4 measurement ID from client
- Domain DNS access for Search Console verification
