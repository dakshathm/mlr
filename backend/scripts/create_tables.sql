-- ── ENUM TYPES ────────────────────────────────────────────────────────────────
DO $$ BEGIN
    CREATE TYPE vehicletype AS ENUM ('SEDAN', 'MUV', 'TEMPO');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
    CREATE TYPE inquirystatus AS ENUM ('NEW', 'CONTACTED', 'CONFIRMED', 'COMPLETED', 'CANCELLED');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- ── admins ────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS admins (
    id              UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    email           VARCHAR(180) NOT NULL UNIQUE,
    hashed_password VARCHAR(255) NOT NULL,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ix_admins_email ON admins (email);

-- ── refresh_tokens ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS refresh_tokens (
    id             UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    admin_id       UUID        NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
    token_hash     VARCHAR(64) NOT NULL UNIQUE,
    family_id      VARCHAR(36) NOT NULL,
    expires_at     TIMESTAMPTZ NOT NULL,
    revoked        BOOLEAN     NOT NULL DEFAULT FALSE,
    revoked_reason VARCHAR(60),
    created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ix_refresh_tokens_admin_id   ON refresh_tokens (admin_id);
CREATE INDEX IF NOT EXISTS ix_refresh_tokens_token_hash ON refresh_tokens (token_hash);
CREATE INDEX IF NOT EXISTS ix_refresh_tokens_family_id  ON refresh_tokens (family_id);

-- ── routes ────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS routes (
    id            UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    slug          VARCHAR(120) NOT NULL UNIQUE,
    from_city     VARCHAR(80)  NOT NULL,
    to_city       VARCHAR(80)  NOT NULL,
    distance_km   INTEGER      NOT NULL,
    duration_min  INTEGER      NOT NULL,
    stops         JSONB        NOT NULL DEFAULT '[]',
    why_choose_us JSONB        NOT NULL DEFAULT '[]',
    is_active     BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ix_routes_slug ON routes (slug);

-- ── fares ─────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS fares (
    id                  UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    route_id            UUID        NOT NULL REFERENCES routes(id) ON DELETE CASCADE,
    vehicle_type        vehicletype NOT NULL,
    base_fare           INTEGER     NOT NULL,
    per_km_rate         INTEGER     NOT NULL,
    return_discount_pct INTEGER     NOT NULL DEFAULT 10,
    surge_pct           INTEGER     NOT NULL DEFAULT 0,
    surge_start_date    DATE,
    surge_end_date      DATE,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ix_fares_route_id ON fares (route_id);

-- ── faqs ──────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS faqs (
    id       UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    route_id UUID         NOT NULL REFERENCES routes(id) ON DELETE CASCADE,
    question VARCHAR(300) NOT NULL,
    answer   TEXT         NOT NULL,
    "order"  INTEGER      NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS ix_faqs_route_id ON faqs (route_id);

-- ── vehicles ──────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS vehicles (
    id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    name         VARCHAR(120) NOT NULL,
    vehicle_type vehicletype  NOT NULL,
    seats        INTEGER      NOT NULL,
    ac           BOOLEAN      NOT NULL DEFAULT TRUE,
    features     JSONB        NOT NULL DEFAULT '[]',
    photos       JSONB        NOT NULL DEFAULT '[]',
    is_active    BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at   TIMESTAMPTZ  NOT NULL DEFAULT now()
);

-- ── testimonials ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS testimonials (
    id                UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    google_review_id  VARCHAR(64)  NOT NULL UNIQUE,
    route_id          UUID         REFERENCES routes(id) ON DELETE SET NULL,
    author            VARCHAR(120) NOT NULL,
    author_url        VARCHAR(500) NOT NULL,
    profile_photo_url VARCHAR(500) NOT NULL,
    rating            INTEGER      NOT NULL,
    body              TEXT         NOT NULL,
    google_time       INTEGER      NOT NULL,
    relative_time     VARCHAR(60)  NOT NULL,
    is_shown          BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at        TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at        TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ix_testimonials_google_review_id ON testimonials (google_review_id);
CREATE INDEX IF NOT EXISTS ix_testimonials_route_id         ON testimonials (route_id);

-- ── inquiries ─────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS inquiries (
    id           UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
    route_id     UUID          REFERENCES routes(id) ON DELETE SET NULL,
    name         VARCHAR(120)  NOT NULL,
    phone        VARCHAR(20)   NOT NULL,
    email        VARCHAR(180),
    travel_date  DATE,
    vehicle_type VARCHAR(20),
    message      TEXT,
    status       inquirystatus NOT NULL DEFAULT 'NEW',
    created_at   TIMESTAMPTZ   NOT NULL DEFAULT now(),
    updated_at   TIMESTAMPTZ   NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ix_inquiries_route_id ON inquiries (route_id);

-- ── blog_posts ────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS blog_posts (
    id               UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
    slug             VARCHAR(200) NOT NULL UNIQUE,
    title            VARCHAR(200) NOT NULL,
    body_md          TEXT         NOT NULL,
    meta_description VARCHAR(160) NOT NULL,
    published_at     TIMESTAMPTZ,
    created_at       TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at       TIMESTAMPTZ  NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ix_blog_posts_slug ON blog_posts (slug);

-- ── alembic_version ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS alembic_version (
    version_num VARCHAR(32) NOT NULL PRIMARY KEY
);
INSERT INTO alembic_version (version_num)
VALUES ('manual_initial')
ON CONFLICT DO NOTHING;
