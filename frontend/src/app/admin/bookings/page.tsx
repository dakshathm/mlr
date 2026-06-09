"use client";

import { useCallback, useEffect, useState } from "react";
import { adminApi } from "../_lib/adminAxios";

type InquiryStatus = "NEW" | "CONTACTED" | "CONFIRMED" | "COMPLETED" | "CANCELLED";

interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  vehicle_type?: string;
  travel_date?: string;
  status: InquiryStatus;
  created_at: string;
  message?: string;
}

const STATUS_COLORS: Record<InquiryStatus, string> = {
  NEW: "bg-blue-100 text-blue-700",
  CONTACTED: "bg-yellow-100 text-yellow-700",
  CONFIRMED: "bg-green-100 text-green-700",
  COMPLETED: "bg-gray-100 text-gray-600",
  CANCELLED: "bg-red-100 text-red-600",
};

const STATUS_FLOW: InquiryStatus[] = ["NEW", "CONTACTED", "CONFIRMED", "COMPLETED", "CANCELLED"];

export default function BookingsPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<InquiryStatus | "ALL">("ALL");
  const [updating, setUpdating] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await adminApi.get<Inquiry[] | { data: Inquiry[] }>("/api/v1/inquiries");
      const items = Array.isArray(data) ? data : (data as { data: Inquiry[] }).data ?? [];
      setInquiries(items);
    } catch {
      setError("Failed to load bookings.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function updateStatus(id: string, status: InquiryStatus) {
    setUpdating(id);
    try {
      await adminApi.patch(`/api/v1/inquiries/${id}`, { status });
      setInquiries((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
    } catch {
      alert("Failed to update status.");
    } finally {
      setUpdating(null);
    }
  }

  const filtered = filter === "ALL" ? inquiries : inquiries.filter((i) => i.status === filter);

  function exportCSV() {
    const header = ["Name", "Phone", "Email", "Vehicle", "Travel Date", "Status", "Created"].join(",");
    const rows = filtered.map((i) =>
      [i.name, i.phone, i.email ?? "", i.vehicle_type ?? "", i.travel_date ?? "", i.status, i.created_at].join(",")
    );
    const csv = [header, ...rows].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `bookings-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A]">Booking Inquiries</h2>
          <p className="text-sm text-gray-500">{inquiries.length} total inquiries</p>
        </div>
        <button
          onClick={exportCSV}
          className="rounded-lg bg-[#0F172A] px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
        >
          Export CSV
        </button>
      </div>

      {/* Status filter */}
      <div className="mb-4 flex flex-wrap gap-2">
        {(["ALL", ...STATUS_FLOW] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={[
              "rounded-full px-3 py-1 text-xs font-medium transition",
              filter === s ? "bg-[#B91C1C] text-white" : "bg-white text-gray-600 ring-1 ring-gray-200 hover:ring-[#B91C1C]",
            ].join(" ")}
          >
            {s}
          </button>
        ))}
      </div>

      {error && <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 animate-pulse rounded-xl bg-gray-100" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl bg-white py-16 text-center ring-1 ring-gray-100">
          <p className="text-gray-400">No inquiries found</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-gray-100">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3 hidden md:table-cell">Vehicle</th>
                <th className="px-4 py-3 hidden lg:table-cell">Travel Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((inquiry) => (
                <tr key={inquiry.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{inquiry.name}</td>
                  <td className="px-4 py-3 text-gray-600">
                    <a href={`tel:${inquiry.phone}`} className="hover:text-[#B91C1C]">
                      {inquiry.phone}
                    </a>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell text-gray-600">
                    {inquiry.vehicle_type ?? "—"}
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell text-gray-600">
                    {inquiry.travel_date ?? "—"}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-1 text-xs font-medium ${STATUS_COLORS[inquiry.status]}`}>
                      {inquiry.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={inquiry.status}
                      disabled={updating === inquiry.id}
                      onChange={(e) => updateStatus(inquiry.id, e.target.value as InquiryStatus)}
                      className="rounded-lg border border-gray-200 px-2 py-1 text-xs outline-none focus:border-[#B91C1C]"
                    >
                      {STATUS_FLOW.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
