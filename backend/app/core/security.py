import hashlib
import uuid
from datetime import UTC, datetime, timedelta

from jose import JWTError, jwt
from passlib.context import CryptContext

from app.core.config import settings

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


# ── Password helpers ──────────────────────────────────────────────────────────

def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)


# ── Refresh token SHA-256 hashing ─────────────────────────────────────────────

def hash_refresh_token(raw: str) -> str:
    """Store only the SHA-256 digest — never the raw token."""
    return hashlib.sha256(raw.encode()).hexdigest()


# ── Access token (15 min) ─────────────────────────────────────────────────────

def create_access_token(subject: str) -> str:
    expire = datetime.now(UTC) + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    return jwt.encode(
        {"sub": subject, "exp": expire, "type": "access"},
        settings.SECRET_KEY,
        settings.ALGORITHM,
    )


# ── Refresh token (7 days) ────────────────────────────────────────────────────

def create_refresh_token(subject: str, family_id: str | None = None) -> tuple[str, str]:
    """
    Returns (raw_token, family_id).
    family_id is preserved across rotations so the entire lineage can be
    revoked on reuse detection.
    """
    fid = family_id or str(uuid.uuid4())
    expire = datetime.now(UTC) + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
    token = jwt.encode(
        {"sub": subject, "exp": expire, "type": "refresh", "fid": fid},
        settings.SECRET_KEY,
        settings.ALGORITHM,
    )
    return token, fid


# ── Token decoding ────────────────────────────────────────────────────────────

def decode_access_token(token: str) -> str:
    payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
    if payload.get("type") != "access":
        raise JWTError("Not an access token")
    sub: str | None = payload.get("sub")
    if not sub:
        raise JWTError("Missing subject")
    return sub


def decode_refresh_token(token: str) -> tuple[str, str]:
    """Returns (subject, family_id)."""
    payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
    if payload.get("type") != "refresh":
        raise JWTError("Not a refresh token")
    sub: str | None = payload.get("sub")
    fid: str | None = payload.get("fid")
    if not sub or not fid:
        raise JWTError("Missing claims")
    return sub, fid


# Backward-compat alias used by existing refresh endpoint
def decode_token(token: str) -> str:
    payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
    sub: str | None = payload.get("sub")
    if sub is None:
        raise JWTError("Missing subject")
    return sub
