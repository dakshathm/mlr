from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.api.dependencies import require_admin
from app.core.db import get_db
from app.services.analytics_service import AnalyticsService

router = APIRouter(prefix="/admin/analytics", tags=["analytics"])


def _svc(db: AsyncSession = Depends(get_db)) -> AnalyticsService:
    return AnalyticsService(db)


@router.get("/summary")
async def summary(svc: AnalyticsService = Depends(_svc), _=Depends(require_admin)):
    return await svc.get_summary()


@router.get("/status-breakdown")
async def status_breakdown(svc: AnalyticsService = Depends(_svc), _=Depends(require_admin)):
    return await svc.get_status_breakdown()


@router.get("/vehicle-breakdown")
async def vehicle_breakdown(svc: AnalyticsService = Depends(_svc), _=Depends(require_admin)):
    return await svc.get_vehicle_breakdown()


@router.get("/daily-inquiries")
async def daily_inquiries(
    days: int = 30,
    svc: AnalyticsService = Depends(_svc),
    _=Depends(require_admin),
):
    return await svc.get_daily_inquiries(days=min(days, 90))


@router.get("/top-routes")
async def top_routes(svc: AnalyticsService = Depends(_svc), _=Depends(require_admin)):
    return await svc.get_top_routes()


@router.get("/rating-distribution")
async def rating_distribution(svc: AnalyticsService = Depends(_svc), _=Depends(require_admin)):
    return await svc.get_rating_distribution()


@router.get("/recent-inquiries")
async def recent_inquiries(svc: AnalyticsService = Depends(_svc), _=Depends(require_admin)):
    return await svc.get_recent_inquiries()


@router.get("/weekly-comparison")
async def weekly_comparison(svc: AnalyticsService = Depends(_svc), _=Depends(require_admin)):
    return await svc.get_weekly_comparison()
