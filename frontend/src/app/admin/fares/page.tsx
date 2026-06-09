"use client";

import { useEffect, useState } from "react";
import { adminApi } from "../_lib/adminAxios";

interface Route {
  id: string;
  slug: string;
  from_city: string;
  to_city: string;
}

interface Fare {
  id: string;
  route_id: string;
  vehicle_type: string;
  base_fare: number;
  per_km_rate: number;
  return_discount_pct: number;
  surge_pct: number;
}

const VEHICLE_LABELS: Record<string, string> = {
  SEDAN: "Executive Sedan",
  MUV: "Premium MUV",
  TEMPO: "Tempo Traveller",
};

export default function FaresPage() {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [selectedRoute, setSelectedRoute] = useState<string>("");
  const [fares, setFares] = useState<Fare[]>([]);
  const [edited, setEdited] = useState<Record<string, Partial<Fare>>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  useEffect(() => {
    adminApi
      .get<Route[] | { data: Route[] }>("/api/v1/routes")
      .then((data) => {
        const items = Array.isArray(data) ? data : (data as { data: Route[] }).data ?? [];
        setRoutes(items);
        if (items.length > 0) setSelectedRoute(items[0].slug);
      })
      .catch(() => setMessage({ text: "Failed to load routes.", type: "error" }))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!selectedRoute) return;
    setFares([]);
    setEdited({});
    adminApi
      .get<Fare[] | { data: Fare[] }>(`/api/v1/fares/${selectedRoute}`)
      .then((data) => {
        const items = Array.isArray(data) ? data : (data as { data: Fare[] }).data ?? [];
        setFares(items);
      })
      .catch(() => setMessage({ text: "Failed to load fares.", type: "error" }));
  }, [selectedRoute]);

  function handleChange(fareId: string, field: keyof Fare, value: number) {
    setEdited((prev) => ({
      ...prev,
      [fareId]: { ...prev[fareId], [field]: value },
    }));
  }

  async function handleSave() {
    setSaving(true);
    setMessage(null);
    const updates = Object.entries(edited);
    if (updates.length === 0) {
      setMessage({ text: "No changes to save.", type: "error" });
      setSaving(false);
      return;
    }
    try {
      await Promise.all(
        updates.map(([id, changes]) => adminApi.patch(`/api/v1/fares/${id}`, changes))
      );
      setEdited({});
      setMessage({ text: "Fares updated! Route page will revalidate within 1 hour.", type: "success" });
      // Refresh fares
      const data = await adminApi.get<Fare[] | { data: Fare[] }>(`/api/v1/fares/${selectedRoute}`);
      const items = Array.isArray(data) ? data : (data as { data: Fare[] }).data ?? [];
      setFares(items);
    } catch {
      setMessage({ text: "Failed to save some fares. Please retry.", type: "error" });
    } finally {
      setSaving(false);
    }
  }

  function fieldValue(fare: Fare, field: keyof Fare): number {
    const e = edited[fare.id];
    return (e && field in e ? e[field] : fare[field]) as number;
  }

  const hasChanges = Object.keys(edited).length > 0;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A]">Fare Management</h2>
          <p className="text-sm text-gray-500">Changes go live on route pages within 1 hour via ISR</p>
        </div>
        {hasChanges && (
          <button
            onClick={handleSave}
            disabled={saving}
            className="rounded-lg bg-[#B91C1C] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#991B1B] disabled:opacity-60"
          >
            {saving ? "Saving…" : `Save Changes (${Object.keys(edited).length})`}
          </button>
        )}
      </div>

      {message && (
        <div className={`mb-4 rounded-lg px-4 py-3 text-sm ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {message.text}
        </div>
      )}

      {/* Route selector */}
      {loading ? (
        <div className="h-10 w-48 animate-pulse rounded-lg bg-gray-100" />
      ) : (
        <div className="mb-6">
          <label className="mb-1 block text-sm font-medium text-gray-700">Select route</label>
          <select
            value={selectedRoute}
            onChange={(e) => setSelectedRoute(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#B91C1C]"
          >
            {routes.map((r) => (
              <option key={r.slug} value={r.slug}>
                {r.from_city} → {r.to_city}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Fare table */}
      {fares.length > 0 ? (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-gray-100">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                <th className="px-4 py-3">Vehicle</th>
                <th className="px-4 py-3">Base Fare (₹)</th>
                <th className="px-4 py-3">Per KM Rate (₹)</th>
                <th className="px-4 py-3">Return Discount (%)</th>
                <th className="px-4 py-3">Surge (%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {fares.map((fare) => (
                <tr key={fare.id} className={edited[fare.id] ? "bg-yellow-50" : ""}>
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {VEHICLE_LABELS[fare.vehicle_type] ?? fare.vehicle_type}
                  </td>
                  {(["base_fare", "per_km_rate", "return_discount_pct", "surge_pct"] as const).map((field) => (
                    <td key={field} className="px-4 py-3">
                      <input
                        type="number"
                        min={0}
                        step={field === "base_fare" || field === "per_km_rate" ? 1 : 0.1}
                        value={fieldValue(fare, field)}
                        onChange={(e) => handleChange(fare.id, field, Number(e.target.value))}
                        className="w-24 rounded-lg border border-gray-200 px-3 py-1.5 text-sm outline-none focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/20"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : selectedRoute && !loading ? (
        <div className="rounded-xl bg-white py-12 text-center ring-1 ring-gray-100">
          <p className="text-gray-400">No fares configured for this route</p>
        </div>
      ) : null}

      {/* Fare formula reference */}
      <div className="mt-6 rounded-xl bg-gray-50 p-4 text-xs text-gray-500">
        <p className="font-medium text-gray-700 mb-1">Fare Calculation Formula</p>
        <code className="block leading-relaxed">
          calculated = base_fare + (distance_km × per_km_rate)<br />
          with_surge = calculated × (1 + surge_pct / 100)<br />
          return_fare = with_surge × (1 − return_discount_pct / 100)
        </code>
      </div>
    </div>
  );
}
