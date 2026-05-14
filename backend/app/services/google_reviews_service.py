import hashlib

import httpx
from fastapi import HTTPException, status

from app.core.config import settings
from app.repositories.testimonial_repo import TestimonialRepository
from app.schemas.testimonial import GoogleSyncResult

# Google Places API only returns the 5 most recent reviews on the free tier.
# Only reviews where the reviewer has a real profile photo are synced —
# default Google avatars use a path that doesn't contain "/a/" in the URL.
_DEFAULT_AVATAR_MARKER = "photo.jpg"


def _is_real_photo(url: str) -> bool:
    return "/a/" in url or "googleusercontent.com/a" in url


def _make_google_review_id(author_name: str, time: int) -> str:
    return hashlib.md5(f"{author_name}{time}".encode()).hexdigest()


async def sync_google_reviews(repo: TestimonialRepository) -> GoogleSyncResult:
    if not settings.GOOGLE_PLACES_API_KEY or not settings.GOOGLE_PLACE_ID:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Google Places API not configured",
        )

    async with httpx.AsyncClient(timeout=10) as client:
        resp = await client.get(
            "https://maps.googleapis.com/maps/api/place/details/json",
            params={
                "place_id": settings.GOOGLE_PLACE_ID,
                "fields": "reviews",
                "reviews_sort": "newest",
                "key": settings.GOOGLE_PLACES_API_KEY,
            },
        )

    if resp.status_code != 200:
        raise HTTPException(status_code=status.HTTP_502_BAD_GATEWAY, detail="Google Places API error")

    reviews = resp.json().get("result", {}).get("reviews", [])

    synced = 0
    skipped = 0

    for review in reviews:
        photo_url: str = review.get("profile_photo_url", "")

        if not photo_url or not _is_real_photo(photo_url):
            skipped += 1
            continue

        if not review.get("text", "").strip():
            skipped += 1
            continue

        google_review_id = _make_google_review_id(review["author_name"], review["time"])

        _, created = await repo.upsert(
            {
                "google_review_id": google_review_id,
                "author": review["author_name"],
                "author_url": review.get("author_url", ""),
                "profile_photo_url": photo_url,
                "rating": review["rating"],
                "body": review["text"],
                "google_time": review["time"],
                "relative_time": review.get("relative_time_description", ""),
                "is_shown": True,
            }
        )
        synced += 1 if created else 0
        skipped += 0 if created else 1

    return GoogleSyncResult(synced=synced, skipped=skipped)
