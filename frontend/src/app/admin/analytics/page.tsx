"use client";

import { useEffect, useState } from "react";
import { adminApi } from "../_lib/adminAxios";

interface InquiryStats {
  total: number;
  new_count: number;
  today: number;
}

interface VehicleCount {
  total: number;
}

interface RouteCount {
  total: number;
}

interface TestimonialStats {
  total: number;
  pending: number;
}

function StatCard({
  label,
  value,
  sub,
  icon,
  loading,
}: {
  label: string;
  value: string | number;
  sub?: string;
  icon: string;
  loading: boolean;
}) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          {loading ? (
            <div className="mt-2 h-8 w-20 animate-pulse rounded-md bg-gray-200" />
          ) : (
            <p className="mt-1 text-3xl font-bold text-[#0F172A]">{value}</p>
          )}
          {sub && <p className="mt-1 text-xs text-gray-400">{sub}</p>}
        </div>
        <span className="text-2xl">{icon}</span>
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);
  const [inquiries, setInquiries] = useState<InquiryStats>({ total: 0, new_count: 0, today: 0 });
  const [vehicles, setVehicles] = useState<VehicleCount>({ total: 0 });
  const [routes, setRoutes] = useState<RouteCount>({ total: 0 });
  const [testimonials, setTestimonials] = useState<TestimonialStats>({ total: 0, pending: 0 });
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const [inqList, vehicleList, routeList, testList] = await Promise.allSettled([
          adminApi.get<{ data: unknown[] }>("/api/v1/inquiries"),
          adminApi.get<{ data: unknown[] }>("/api/v1/fleet"),
          adminApi.get<{ data: unknown[] }>("/api/v1/routes"),
          adminApi.get<{ data: unknown[] }>("/api/v1/testimonials"),
        ]);

        if (inqList.status === "fulfilled") {
          const items = Array.isArray(inqList.value) ? inqList.value : (inqList.value as { data: unknown[] }).data ?? [];
          setInquiries({ total: items.length, new_count: 0, today: 0 });
        }
        if (vehicleList.status === "fulfilled") {
          const items = Array.isArray(vehicleList.value) ? vehicleList.value : (vehicleList.value as { data: unknown[] }).data ?? [];
          setVehicles({ total: items.length });
        }
        if (routeList.status === "fulfilled") {
          const items = Array.isArray(routeList.value) ? routeList.value : (routeList.value as { data: unknown[] }).data ?? [];
          setRoutes({ total: items.length });
        }
        if (testList.status === "fulfilled") {
          const items = Array.isArray(testList.value) ? testList.value : (testList.value as { data: unknown[] }).data ?? [];
          setTestimonials({ total: items.length, pending: 0 });
        }
      } catch {
        setError("Failed to load stats. Check your connection.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#0F172A]">Analytics Overview</h2>
        <p className="text-sm text-gray-500">
          {new Date().toLocaleDateString("en-IN", { dateStyle: "full" })}
        </p>
      </div>

      {error && (
        <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Total Inquiries" value={inquiries.total} icon="📋" loading={loading} />
        <StatCard label="Active Routes" value={routes.total} icon="🗺️" loading={loading} />
        <StatCard label="Fleet Vehicles" value={vehicles.total} icon="🚗" loading={loading} />
        <StatCard label="Testimonials" value={testimonials.total} icon="⭐" loading={loading} />
      </div>

      {/* Quick links */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { href: "/admin/bookings", label: "Manage Bookings", desc: "View and update inquiry status", icon: "📋" },
          { href: "/admin/fares", label: "Update Fares", desc: "Edit route fares — changes go live in 1 hour", icon: "💰" },
          { href: "/admin/fleet", label: "Manage Fleet", desc: "Add or edit vehicle listings", icon: "🚗" },
          { href: "/admin/testimonials", label: "Testimonials", desc: "Approve or hide Google reviews", icon: "⭐" },
          { href: "/admin/whatsapp", label: "WhatsApp Templates", desc: "Edit pre-filled message templates", icon: "💬" },
        ].map(({ href, label, desc, icon }) => (
          <a
            key={href}
            href={href}
            className="flex items-start gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition hover:ring-[#B91C1C]/40"
          >
            <span className="text-2xl">{icon}</span>
            <div>
              <p className="font-semibold text-[#0F172A]">{label}</p>
              <p className="mt-0.5 text-sm text-gray-500">{desc}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
