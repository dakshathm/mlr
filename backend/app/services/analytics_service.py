from datetime import UTC, date, datetime, timedelta

from sqlalchemy import case, cast, func, select, Integer
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.fare import Fare, VehicleType
from app.models.inquiry import Inquiry, InquiryStatus
from app.models.route import Route
from app.models.testimonial import Testimonial
from app.models.vehicle import Vehicle


class AnalyticsService:
    def __init__(self, db: AsyncSession):
        self.db = db

    # ── Summary KPIs ──────────────────────────────────────────────────────────

    async def get_summary(self) -> dict:
        now = datetime.now(UTC)
        thirty_days_ago = now - timedelta(days=30)
        seven_days_ago = now - timedelta(days=7)

        # Total inquiries
        total_q = await self.db.execute(select(func.count()).select_from(Inquiry))
        total_inquiries = total_q.scalar_one()

        # This week's inquiries
        week_q = await self.db.execute(
            select(func.count()).select_from(Inquiry)
            .where(Inquiry.created_at >= seven_days_ago)
        )
        week_inquiries = week_q.scalar_one()

        # Conversion rate (CONFIRMED + COMPLETED / total)
        converted_q = await self.db.execute(
            select(func.count()).select_from(Inquiry)
            .where(Inquiry.status.in_([InquiryStatus.CONFIRMED, InquiryStatus.COMPLETED]))
        )
        converted = converted_q.scalar_one()
        conversion_rate = round((converted / total_inquiries * 100) if total_inquiries else 0, 1)

        # Pending (NEW)
        pending_q = await self.db.execute(
            select(func.count()).select_from(Inquiry)
            .where(Inquiry.status == InquiryStatus.NEW)
        )
        pending = pending_q.scalar_one()

        # Active vehicles
        vehicles_q = await self.db.execute(
            select(func.count()).select_from(Vehicle).where(Vehicle.is_active == True)
        )
        active_vehicles = vehicles_q.scalar_one()

        # Active routes
        routes_q = await self.db.execute(select(func.count()).select_from(Route))
        active_routes = routes_q.scalar_one()

        # Avg review rating
        rating_q = await self.db.execute(
            select(func.avg(Testimonial.rating))
            .where(Testimonial.is_shown == True)
        )
        avg_rating = round(float(rating_q.scalar_one() or 0), 1)

        # Total reviews shown
        reviews_q = await self.db.execute(
            select(func.count()).select_from(Testimonial).where(Testimonial.is_shown == True)
        )
        total_reviews = reviews_q.scalar_one()

        return {
            "total_inquiries": total_inquiries,
            "week_inquiries": week_inquiries,
            "converted": converted,
            "conversion_rate": conversion_rate,
            "pending": pending,
            "active_vehicles": active_vehicles,
            "active_routes": active_routes,
            "avg_rating": avg_rating,
            "total_reviews": total_reviews,
        }

    # ── Inquiries by status ───────────────────────────────────────────────────

    async def get_status_breakdown(self) -> list[dict]:
        res = await self.db.execute(
            select(Inquiry.status, func.count().label("count"))
            .group_by(Inquiry.status)
        )
        return [{"status": r.status.value, "count": r.count} for r in res]

    # ── Inquiries by vehicle type ─────────────────────────────────────────────

    async def get_vehicle_breakdown(self) -> list[dict]:
        res = await self.db.execute(
            select(Inquiry.vehicle_type, func.count().label("count"))
            .where(Inquiry.vehicle_type.isnot(None))
            .group_by(Inquiry.vehicle_type)
        )
        return [{"vehicle_type": r.vehicle_type or "Unknown", "count": r.count} for r in res]

    # ── Inquiries over last 30 days (daily) ───────────────────────────────────

    async def get_daily_inquiries(self, days: int = 30) -> list[dict]:
        since = datetime.now(UTC) - timedelta(days=days)
        res = await self.db.execute(
            select(
                func.date_trunc("day", Inquiry.created_at).label("day"),
                func.count().label("count"),
            )
            .where(Inquiry.created_at >= since)
            .group_by("day")
            .order_by("day")
        )
        rows = res.all()
        # Fill missing days with 0
        result_map = {r.day.date(): r.count for r in rows}
        output = []
        for i in range(days):
            d = (datetime.now(UTC) - timedelta(days=days - 1 - i)).date()
            output.append({"date": d.isoformat(), "count": result_map.get(d, 0)})
        return output

    # ── Top routes by inquiry volume ──────────────────────────────────────────

    async def get_top_routes(self, limit: int = 8) -> list[dict]:
        res = await self.db.execute(
            select(Route.name, Route.slug, func.count(Inquiry.id).label("inquiries"))
            .join(Inquiry, Inquiry.route_id == Route.id, isouter=True)
            .group_by(Route.id, Route.name, Route.slug)
            .order_by(func.count(Inquiry.id).desc())
            .limit(limit)
        )
        return [{"route": r.name, "slug": r.slug, "inquiries": r.inquiries} for r in res]

    # ── Rating distribution ───────────────────────────────────────────────────

    async def get_rating_distribution(self) -> list[dict]:
        res = await self.db.execute(
            select(Testimonial.rating, func.count().label("count"))
            .where(Testimonial.is_shown == True)
            .group_by(Testimonial.rating)
            .order_by(Testimonial.rating.desc())
        )
        return [{"rating": r.rating, "count": r.count} for r in res]

    # ── Recent inquiries (for dashboard feed) ────────────────────────────────

    async def get_recent_inquiries(self, limit: int = 10) -> list[dict]:
        res = await self.db.execute(
            select(Inquiry, Route.name.label("route_name"))
            .join(Route, Inquiry.route_id == Route.id, isouter=True)
            .order_by(Inquiry.created_at.desc())
            .limit(limit)
        )
        return [
            {
                "id": str(r.Inquiry.id),
                "name": r.Inquiry.name,
                "phone": r.Inquiry.phone,
                "route": r.route_name or "—",
                "vehicle_type": r.Inquiry.vehicle_type or "—",
                "status": r.Inquiry.status.value,
                "created_at": r.Inquiry.created_at.isoformat(),
            }
            for r in res
        ]

    # ── Weekly comparison ─────────────────────────────────────────────────────

    async def get_weekly_comparison(self) -> dict:
        now = datetime.now(UTC)
        this_week_start = now - timedelta(days=7)
        last_week_start = now - timedelta(days=14)

        this_week_q = await self.db.execute(
            select(func.count()).select_from(Inquiry)
            .where(Inquiry.created_at >= this_week_start)
        )
        last_week_q = await self.db.execute(
            select(func.count()).select_from(Inquiry)
            .where(Inquiry.created_at >= last_week_start, Inquiry.created_at < this_week_start)
        )
        this_week = this_week_q.scalar_one()
        last_week = last_week_q.scalar_one()
        change_pct = round(((this_week - last_week) / last_week * 100) if last_week else 0, 1)
        return {"this_week": this_week, "last_week": last_week, "change_pct": change_pct}
