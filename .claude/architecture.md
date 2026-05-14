# Architecture — Mangalore Travels Corporation

## System Overview

Full-stack travel/cab booking website for mangaloretravelscorporation.com.
Monorepo with two independent apps: Next.js frontend + FastAPI backend.
Primary goals: SEO dominance for Mangalore cab searches, WhatsApp-first conversions, owner-managed admin.

---

## Monorepo Layout

```
code/
├── frontend/          # Next.js 15 app (App Router, Static Generation)
│   ├── src/
│   │   ├── app/       # App Router pages + layouts
│   │   ├── components/
│   │   ├── lib/       # API clients, utils, schema helpers
│   │   └── types/
│   ├── public/
│   └── next.config.ts
│
├── backend/           # FastAPI app
│   ├── app/
│   │   ├── api/       # Route handlers (v1/)
│   │   ├── core/      # Config, DB session, security
│   │   ├── models/    # SQLAlchemy ORM models
│   │   ├── schemas/   # Pydantic request/response schemas
│   │   ├── services/  # Business logic
│   │   ├── repositories/  # DB access layer
│   │   └── main.py
│   ├── alembic/       # DB migrations
│   ├── tests/
│   └── requirements.txt
│
└── .claude/           # Project docs (this directory)
```

---

## Tech Stack
| Layer | Technology | Reason |
|---|---|---|
| Frontend | Next.js 15 (App Router) | Static generation = blazing SEO, ISR for dynamic fares |
| Styling | Tailwind CSS v4 | Small bundle, design tokens, utility-first |
| Backend | FastAPI (Python 3.12+) | Async, type-safe, auto OpenAPI docs |
| ORM | SQLAlchemy 2.x (async) | Type-safe, async-native |
| DB | PostgreSQL | Relational, scalable, hosted on Railway/Supabase |
| Migrations | Alembic | Version-controlled schema evolution |
| CDN | Cloudflare (DNS proxy) | Sits in front of Vercel + Railway — edge caching, DDoS, SSL |
| Image Storage | Cloudflare R2 | S3-compatible, 10GB free, zero egress fees, public bucket URL |
| Image Optimization | Next.js `next/image` | Serves WebP/AVIF from R2 via `remotePatterns`, lazy load, `srcset` |
| Image Upload (backend) | boto3 (S3-compat API → R2) | Admin photo uploads go to R2 via FastAPI endpoint |
| Hosting Frontend | Vercel (behind Cloudflare) | Auto-deploy, free SSL; Cloudflare proxies the domain |
| Hosting Backend | Railway / Render (behind Cloudflare) | Free tier, auto-deploy; Cloudflare proxies API subdomain |
| Analytics | Google Analytics 4 | Full event tracking, AI search attribution |
| SEO Monitoring | Google Search Console + Bing Webmaster | Both free, essential for indexing |

---

## Frontend Layer Breakdown

### App Router Pages

```
src/app/
├── (public)/
│   ├── page.tsx                           # Homepage — SSG
│   ├── about/page.tsx                     # About Us
│   ├── fleet/page.tsx                     # Our Fleet
│   ├── corporate/page.tsx                 # Corporate Cab Service
│   ├── wedding/page.tsx                   # Wedding Car Rental
│   ├── contact/page.tsx                   # Contact Us
│   ├── blog/
│   │   ├── page.tsx                       # Blog index
│   │   └── [slug]/page.tsx                # Blog post
│   └── routes/
│       └── [destination]/page.tsx         # Dynamic route pages (SEO critical)
│
└── admin/
    ├── login/page.tsx
    ├── dashboard/page.tsx
    ├── fares/page.tsx
    ├── fleet/page.tsx
    ├── routes/page.tsx
    ├── testimonials/page.tsx
    └── inquiries/page.tsx
```

### Route Pages (SEO Critical)
Each `routes/[destination]` page is statically generated at build time via `generateStaticParams`.
Data fetched from FastAPI at build time. ISR revalidation: 3600s (so fare changes go live within 1 hour).

Destinations (initial set):
- `mangalore-to-udupi-cab`
- `mangalore-to-coorg-cab`
- `mangalore-to-bangalore-cab`
- `mangalore-to-kukke-subramanya-cab`
- `mangalore-to-dharmasthala-cab`
- `mangalore-to-murudeshwar-cab`
- `mangalore-to-gokarna-cab`
- `mangalore-airport-transfer`

### SEO Architecture
- `generateMetadata()` per page — title, description, OG tags, canonical
- JSON-LD schema injected via `<script type="application/ld+json">` in every page
- Schema types: `LocalBusiness`, `FAQPage`, `BreadcrumbList`, `Review`
- `sitemap.ts` — auto-generated XML sitemap (all routes + blog posts)
- `robots.ts` — allow all, block `/admin/`
- Canonical tags self-referencing on every page
- IndexNow API ping on ISR revalidation

### Component Structure

```
src/components/
├── layout/
│   ├── Header.tsx          # Sticky, logo + trust badge + Book Now CTA
│   ├── Footer.tsx          # NAP, LocalBusiness schema, nav links
│   └── WhatsAppButton.tsx  # Fixed bottom-right, always visible, pulse animation
├── sections/
│   ├── HeroSection.tsx     # Full-viewport video, gradient overlay, animated H1
│   ├── RouteCards.tsx      # 3 featured route cards
│   ├── FleetCards.tsx      # Vehicle type cards with hover effects
│   ├── TrustPillars.tsx    # 4 trust pillars, scroll reveal
│   └── Testimonials.tsx    # Review cards with schema markup
├── route/
│   ├── RouteFareTable.tsx  # Sedan/MUV/Tempo one-way + return fares
│   ├── RouteDetails.tsx    # Distance, duration, stops table
│   └── RouteFAQ.tsx        # FAQ accordion with FAQPage schema
├── admin/
│   └── ...                 # Admin-specific components
└── ui/
    ├── Button.tsx
    ├── Card.tsx
    └── SkeletonLoader.tsx
```

---

## Backend Layer Breakdown

### API Routes (v1)

```
app/api/v1/
├── routes.py       # GET /routes, GET /routes/{slug}
├── fleet.py        # GET /fleet, GET /fleet/{id}
├── fares.py        # GET /fares/{route_slug}, PATCH /fares/{id} (admin)
├── inquiries.py    # POST /inquiries, GET /inquiries (admin)
├── testimonials.py # GET /testimonials, POST /testimonials, PATCH (admin)
├── blog.py         # GET /blog, GET /blog/{slug}
└── auth.py         # POST /auth/login, POST /auth/refresh
```

### Layer Rules
- **Routes** → call services only, never repositories directly
- **Services** → contain all business logic, no FastAPI imports
- **Repositories** → only DB reads/writes via SQLAlchemy async session
- **Schemas** → Pydantic v2, define at service boundary (ORM models never leak to API)

### Database Models

```
models/
├── Route         # slug, from_city, to_city, distance_km, duration_min, stops_json, is_active
├── Fare          # route_id, vehicle_type, base_fare, per_km_rate, return_discount_pct, surge_pct
├── Vehicle       # name, type (SEDAN/MUV/TEMPO), seats, ac, features_json, photos_json, is_active
├── Inquiry       # route_id, name, phone, travel_date, vehicle_type, status, created_at
├── Testimonial   # author, rating, body, route_id, is_approved, created_at
├── BlogPost      # slug, title, body_md, meta_description, published_at
└── Admin         # email, hashed_password
```

### Auth
- Admin-only JWT auth (short-lived access token, refresh token in httpOnly cookie)
- Public endpoints: all GET routes (no auth required)
- Protected endpoints: all write operations + admin reads

---

## Data Flow

### Public Route Page (SSG + ISR)
```
Build time:
  Next.js generateStaticParams → GET /api/v1/routes →  list of slugs
  Next.js page fetch           → GET /api/v1/routes/{slug} → full route + fares + FAQs
  Page rendered to static HTML with JSON-LD schema injected

Runtime (user):
  CDN serves static HTML → LCP < 2.5s
  Client hydrates → WhatsApp button activates with pre-filled message
  ISR revalidates every 3600s → fare changes propagate within 1 hour
```

### Admin Fare Update
```
Admin POSTs fare change → FastAPI validates → DB updated → 
On-demand ISR revalidation triggered (Next.js revalidatePath) → 
IndexNow ping to Bing
```

### Booking Inquiry
```
User submits form → POST /api/v1/inquiries → stored in DB →
Email notification to owner → 
Redirect to WhatsApp with auto-populated message (all form fields URL-encoded)
```

---

## SEO Implementation Details

### Per-Page Metadata (Next.js)
```ts
// Route page example
export async function generateMetadata({ params }): Promise<Metadata> {
  return {
    title: `Mangalore to Coorg Cab | Safe & Reliable Taxi — MTC`,  // 60-65 chars
    description: `Book Mangalore to Coorg cab with Mangalore Travels Corporation. 15 years trusted. Sedan, MUV, Tempo. On-time pickup. Transparent fares.`,
    alternates: { canonical: `https://mangaloretravelscorporation.com/mangalore-to-coorg-cab` },
    openGraph: { ... },
  }
}
```

### JSON-LD Schemas Injected Per Page
- Homepage: `LocalBusiness` + `AggregateRating` + `FAQPage`
- Route pages: `LocalBusiness` + `FAQPage` + `BreadcrumbList` + `Service`
- Fleet page: `ItemList` of vehicles
- Blog posts: `Article` + `BreadcrumbList`

### URL Structure
- Route pages: `/mangalore-to-coorg-cab` (no `/routes/` prefix — cleaner SEO slug)
- Blog: `/blog/places-to-visit-near-mangalore`
- Admin: `/admin/` (noindex via robots meta + robots.txt block)

---

## WhatsApp Integration

Pre-filled messages constructed per entry point:

```ts
// Floating button (global)
const baseMsg = "Hi Mangalore Travels, I need a cab. Please share details."

// Route page CTA (destination-aware)
const routeMsg = `Hi, I want to book a cab from Mangalore to ${destination} on [date]. Please share fare and availability.`

// After fare estimate form submission
const formMsg = buildFromFormFields(formData)  // all fields URL-encoded
```

WhatsApp link format:
```
https://wa.me/91XXXXXXXXXX?text=<encoded_message>&utm_source=route_page&utm_medium=whatsapp&utm_campaign=<destination>
```

---

## Analytics Events (GA4)

| Event | Trigger |
|---|---|
| `whatsapp_click` | WhatsApp CTA click |
| `fare_estimate_request` | Fare form submission |
| `route_page_view` | Any `/mangalore-to-*` view |
| `phone_call_click` | Phone number tap (mobile) |
| `fleet_card_click` | Vehicle card click |
| `booking_start` | First field focus in booking form |
| `booking_complete` | Successful form submission |
| `scroll_depth` | 25%, 50%, 75%, 100% scroll |

---

## Design System Tokens

```css
/* Colors */
--color-primary: #B91C1C;    /* Red — CTAs, badges, icons only (8-10% per viewport) */
--color-primary-dark: #991B1B;
--color-black: #0F172A;      /* Headings, footer */
--color-white: #FFFFFF;
--color-gray-50: #F9FAFB;
--color-gray-500: #6B7280;

/* Typography — sourced from Figma design */
--font-heading: 'Urbanist', sans-serif;     /* H1/H2/H3 headings */
--font-display: 'Anton SC', serif;          /* Hero display text */
--font-body: 'Fustat', sans-serif;          /* Body text */
--font-nav: 'Montserrat', sans-serif;       /* Navbar, CTAs */
--font-secondary: 'Poppins', sans-serif;    /* Footer contact */
/* Loaded via Google Fonts CDN link in root layout */

/* Type scale */
--text-h1: 3.5rem;   /* 56px, weight 700, line-height 1.15 */
--text-h2: 2.5rem;   /* 40px, weight 700, line-height 1.3 */
--text-h3: 1.5rem;   /* 24px, weight 600, line-height 1.4 */
--text-body: 1rem;   /* 16px, weight 400, line-height 1.7 */
```

---

## Core Web Vitals Targets

| Metric | Target |
|---|---|
| LCP (mobile) | ≤ 2.5s |
| INP | ≤ 200ms |
| CLS | ≤ 0.1 |
| Lighthouse Performance (mobile) | ≥ 90 |
| Lighthouse SEO | 100 |

Optimizations: WebP/AVIF via `next/image` (images served from Cloudflare R2), `font-display: swap`, critical CSS inlined, JS deferred, Cloudflare CDN edge caching for all static assets.

---

## Environment Variables

### Frontend (`frontend/.env.local`)
```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX
NEXT_PUBLIC_R2_PUBLIC_URL=https://assets.mangaloretravelscorporation.com   # R2 custom domain or <bucket>.r2.dev
INDEXNOW_KEY=...
```

### Backend (`backend/.env`)
```
DATABASE_URL=postgresql+asyncpg://user:pass@host:5432/mtc_db
SECRET_KEY=...
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7
ADMIN_EMAIL=...
CORS_ORIGINS=["https://mangaloretravelscorporation.com","http://localhost:3000"]

# Cloudflare R2 (S3-compatible)
CLOUDFLARE_ACCOUNT_ID=...
R2_ACCESS_KEY_ID=...
R2_SECRET_ACCESS_KEY=...
R2_BUCKET_NAME=mtc-assets
R2_PUBLIC_URL=https://assets.mangaloretravelscorporation.com   # R2 custom domain or <bucket>.r2.dev
R2_ENDPOINT_URL=https://<ACCOUNT_ID>.r2.cloudflarestorage.com
```

---

## Cloudflare Setup (DNS + CDN + R2)

### DNS Proxy (Cloudflare as CDN layer)
- Domain `mangaloretravelscorporation.com` DNS hosted on Cloudflare
- A/CNAME records point to Vercel (frontend) with **Proxy enabled (orange cloud)**
- API subdomain `api.mangaloretravelscorporation.com` points to Railway/Render with **Proxy enabled**
- Assets subdomain `assets.mangaloretravelscorporation.com` → R2 bucket custom domain
- Cloudflare handles: SSL termination, DDoS mitigation, edge caching, Brotli compression

### Cloudflare R2 Bucket
- Bucket: `mtc-assets` (public read access for served images)
- Upload path convention: `vehicles/{vehicle_id}/{filename}.webp`
- Access via S3-compatible API using `boto3` in FastAPI:
  ```python
  import boto3
  s3 = boto3.client(
      "s3",
      endpoint_url=settings.R2_ENDPOINT_URL,
      aws_access_key_id=settings.R2_ACCESS_KEY_ID,
      aws_secret_access_key=settings.R2_SECRET_ACCESS_KEY,
      region_name="auto",
  )
  ```
- Public URL: `https://assets.mangaloretravelscorporation.com/vehicles/{vehicle_id}/{filename}.webp`

### Next.js Image Configuration (`next.config.ts`)
```ts
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'assets.mangaloretravelscorporation.com',  // R2 custom domain
    },
  ],
  formats: ['image/avif', 'image/webp'],
}
```
`next/image` auto-converts to WebP/AVIF, generates `srcset`, adds lazy loading — no Cloudinary needed.

### Cloudflare Cache Rules
- Static assets (`/assets/*`, `*.webp`, `*.woff2`): Cache 1 year
- HTML pages: Cache 1 hour (Vercel ISR handles freshness)
- API responses: No cache (bypass for `/api/*`)
- Admin routes (`/admin/*`): Bypass cache entirely
