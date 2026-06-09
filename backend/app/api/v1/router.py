from fastapi import APIRouter

from app.api.v1 import (
    analytics_api,
    auth_api,
    blog_api,
    fares_api,
    fleet_api,
    inquiries_api,
    routes_api,
    testimonials_api,
    upload_api,
)

v1_router = APIRouter(prefix="/api/v1")

v1_router.include_router(routes_api.router)
v1_router.include_router(fleet_api.router)
v1_router.include_router(fares_api.router)
v1_router.include_router(inquiries_api.router)
v1_router.include_router(testimonials_api.router)
v1_router.include_router(blog_api.router)
v1_router.include_router(auth_api.router)
v1_router.include_router(upload_api.router)
v1_router.include_router(analytics_api.router)
