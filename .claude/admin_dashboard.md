# Admin Dashboard Specification

## Access

- URL: `mangaloretravelscorporation.com/admin/` (noindex, blocked in robots.txt)
- Auth: Email + password (JWT, short-lived access token + httpOnly refresh cookie)
- Single admin account (the business owner)
- Robots meta: `<meta name="robots" content="noindex, nofollow">` on all `/admin/*` pages

---

## Dashboard Modules

### 1. Fare Management

The owner can update fares without touching code. Changes propagate to route pages via ISR within 1 hour.

**Fields editable per route:**
- Base fare (INR)
- Per-km rate (INR)
- Vehicle multipliers: Sedan ×1.0, MUV ×1.5, Tempo Traveller ×2.0
- Round-trip discount percentage (default: 10%)
- Seasonal surge percentage (e.g., Dec holidays: +15%)
- Effective date range for surge

**Fare calculation (backend service):**
```
calculated_fare = base_fare + (distance_km × per_km_rate)
vehicle_fare   = calculated_fare × vehicle_multiplier
surge_fare     = vehicle_fare × (1 + surge_pct / 100)
return_fare    = surge_fare × (1 - return_discount_pct / 100)
```

**Display on route page fare table:**
| Vehicle | One-Way | Round Trip |
|---|---|---|
| Executive Sedan | ₹X,XXX | ₹X,XXX |
| Premium MUV | ₹X,XXX | ₹X,XXX |
| Tempo Traveller | ₹X,XXX | ₹X,XXX |

After save → backend triggers `revalidatePath('/mangalore-to-[destination]-cab')` via Next.js on-demand ISR API + IndexNow ping to Bing.

---

### 2. Fleet Management

**Per vehicle fields:**
- Vehicle name (e.g., "Toyota Innova Crysta")
- Type: SEDAN / MUV / TEMPO
- Seat count
- AC: Yes / No
- Features: Wi-Fi, luggage space, charger, music system (multi-select checkboxes)
- Photos: upload up to 5 images — FastAPI `POST /api/v1/admin/upload` uploads to Cloudflare R2, stores public URL in DB. `next/image` handles WebP conversion and responsive `srcset` at render time.
- Availability toggle (active/inactive — inactive vehicles hidden from public fleet page)

---

### 3. Route Pages

**Admin can:**
- Add new route destination (pick destination name → slug auto-generated as `mangalore-to-[destination]-cab`)
- Edit per route:
  - Distance (km)
  - Estimated duration (minutes)
  - Suggested stops (JSON list of stop names)
  - Route-specific "Why choose us" bullets (3 per route)
  - FAQ questions and answers (5-6 per route — used for FAQPage schema)
- Toggle route active/inactive

**Rule:** Adding a new route triggers static page generation via `next build` re-run or on-demand ISR seeding.

---

### 4. Testimonials

- View all submitted testimonials (name, rating, body, date, associated route)
- Approve / reject each testimonial
- Add testimonials manually (owner-entered, with client permission checkbox)
- Star rating (1-5)
- Approved testimonials appear on homepage + relevant route page
- Aggregate rating auto-calculated for `AggregateRating` schema (shown in footer)

---

### 5. Booking Inquiries

- View all form submissions with: name, phone, email, pickup, drop, travel date, vehicle preference, message
- Filter by: route, date range, status
- Status workflow: `NEW` → `CONTACTED` → `CONFIRMED` → `COMPLETED` / `CANCELLED`
- Export to CSV (for offline tracking or SMS follow-ups)
- Inquiry count badge on admin nav (unread count)

---

### 6. WhatsApp Templates

- Edit the default auto-reply message template (used with WhatsApp Cloud API when at scale)
- Add/edit seasonal greetings (e.g., "Happy Ugadi! Book early...")
- Update business WhatsApp number (if it ever changes)
- View current active template text for each entry point (floating button, route CTA, fleet CTA, form redirect)

---

### 7. Analytics Snapshot

Embedded read-only GA4 summary on the admin homepage:
- Today's visitors
- Top 5 landing pages (route pages)
- WhatsApp click count (today / this week)
- Phone call clicks (today / this week)
- Booking form submissions (today / this week)
- Conversion rate (WhatsApp clicks + form submissions ÷ sessions)

---

## Admin API Endpoints (Backend — protected)

All admin endpoints require `Authorization: Bearer <access_token>`.

| Method | Path | Action |
|---|---|---|
| POST | `/api/v1/auth/login` | Email/password login, returns tokens |
| POST | `/api/v1/auth/refresh` | Refresh access token |
| PATCH | `/api/v1/fares/{id}` | Update fare for a route+vehicle combo |
| POST | `/api/v1/fleet` | Add vehicle |
| PATCH | `/api/v1/fleet/{id}` | Edit vehicle |
| DELETE | `/api/v1/fleet/{id}` | Remove vehicle |
| POST | `/api/v1/routes` | Add new route destination |
| PATCH | `/api/v1/routes/{slug}` | Edit route metadata |
| GET | `/api/v1/inquiries` | List all inquiries (filterable) |
| PATCH | `/api/v1/inquiries/{id}` | Update inquiry status |
| GET | `/api/v1/testimonials?approved=false` | List pending testimonials |
| PATCH | `/api/v1/testimonials/{id}` | Approve/reject or edit |
| POST | `/api/v1/testimonials` | Add manual testimonial |
| POST | `/api/v1/admin/upload` | Upload image file → Cloudflare R2, returns public URL |
| DELETE | `/api/v1/admin/upload` | Delete image from R2 bucket |

---

## Admin Frontend Implementation Notes

- Admin pages live under `src/app/admin/`
- Auth guard: middleware redirects unauthenticated requests from `/admin/*` to `/admin/login`
- Mobile-responsive (owner updates fares from phone)
- No public navigation links to `/admin/` — URL must be typed directly
- Forms use server actions or client-side fetch to admin API
- Optimistic UI for status changes (inquiry status, testimonial approve/reject)

---

## Security Rules

- Admin password stored as bcrypt hash (never plaintext)
- Access token expires in 30 minutes
- Refresh token in httpOnly, SameSite=Strict cookie (7 days)
- All admin writes logged with timestamp and action summary
- Rate limit login endpoint: 5 attempts per 15 minutes per IP
- CORS: only frontend origin allowed
