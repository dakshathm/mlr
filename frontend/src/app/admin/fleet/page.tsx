"use client";

import { useCallback, useEffect, useState } from "react";
import { adminApi } from "../_lib/adminAxios";

interface Vehicle {
  id: string;
  name: string;
  type: "SEDAN" | "MUV" | "TEMPO";
  seats: number;
  ac: boolean;
  is_active: boolean;
  features?: string[];
}

const VEHICLE_TYPES = ["SEDAN", "MUV", "TEMPO"] as const;

const BLANK_VEHICLE: Omit<Vehicle, "id"> = {
  name: "",
  type: "SEDAN",
  seats: 4,
  ac: true,
  is_active: true,
  features: [],
};

export default function FleetPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ...BLANK_VEHICLE });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminApi.get<Vehicle[] | { data: Vehicle[] }>("/api/v1/fleet");
      const items = Array.isArray(data) ? data : (data as { data: Vehicle[] }).data ?? [];
      setVehicles(items);
    } catch {
      setError("Failed to load fleet.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function openAdd() {
    setForm({ ...BLANK_VEHICLE });
    setEditingId(null);
    setShowForm(true);
  }

  function openEdit(v: Vehicle) {
    const { id, ...rest } = v;
    setForm(rest);
    setEditingId(id);
    setShowForm(true);
  }

  async function handleSave() {
    if (!form.name.trim()) { setError("Vehicle name is required."); return; }
    setSaving(true);
    setError("");
    try {
      if (editingId) {
        await adminApi.patch(`/api/v1/fleet/${editingId}`, form);
        setMessage("Vehicle updated.");
      } else {
        await adminApi.post("/api/v1/fleet", form);
        setMessage("Vehicle added.");
      }
      setShowForm(false);
      await load();
    } catch {
      setError("Failed to save vehicle.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(v: Vehicle) {
    try {
      await adminApi.patch(`/api/v1/fleet/${v.id}`, { is_active: !v.is_active });
      setVehicles((prev) => prev.map((x) => x.id === v.id ? { ...x, is_active: !v.is_active } : x));
    } catch {
      alert("Failed to update status.");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this vehicle? This cannot be undone.")) return;
    try {
      await adminApi.delete(`/api/v1/fleet/${id}`);
      setVehicles((prev) => prev.filter((v) => v.id !== id));
      setMessage("Vehicle deleted.");
    } catch {
      alert("Failed to delete vehicle.");
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A]">Fleet Management</h2>
          <p className="text-sm text-gray-500">{vehicles.length} vehicles registered</p>
        </div>
        <button
          onClick={openAdd}
          className="rounded-lg bg-[#B91C1C] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#991B1B]"
        >
          + Add Vehicle
        </button>
      </div>

      {message && (
        <div className="mb-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
          {message}
        </div>
      )}
      {error && (
        <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Add / Edit Form */}
      {showForm && (
        <div className="mb-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
          <h3 className="mb-4 font-semibold text-gray-900">
            {editingId ? "Edit Vehicle" : "Add New Vehicle"}
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-gray-700">Vehicle Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Toyota Innova Crysta"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#B91C1C]"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as Vehicle["type"] }))}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#B91C1C]"
              >
                {VEHICLE_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Seats</label>
              <input
                type="number"
                min={1}
                max={26}
                value={form.seats}
                onChange={(e) => setForm((f) => ({ ...f, seats: Number(e.target.value) }))}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#B91C1C]"
              />
            </div>
            <div className="flex items-center gap-3">
              <input
                id="ac"
                type="checkbox"
                checked={form.ac}
                onChange={(e) => setForm((f) => ({ ...f, ac: e.target.checked }))}
                className="h-4 w-4 rounded border-gray-300 text-[#B91C1C]"
              />
              <label htmlFor="ac" className="text-sm text-gray-700">AC Available</label>
            </div>
            <div className="flex items-center gap-3">
              <input
                id="active"
                type="checkbox"
                checked={form.is_active}
                onChange={(e) => setForm((f) => ({ ...f, is_active: e.target.checked }))}
                className="h-4 w-4 rounded border-gray-300 text-[#B91C1C]"
              />
              <label htmlFor="active" className="text-sm text-gray-700">Active (shown publicly)</label>
            </div>
          </div>
          <div className="mt-4 flex gap-3">
            <button
              onClick={handleSave}
              disabled={saving}
              className="rounded-lg bg-[#B91C1C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#991B1B] disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save Vehicle"}
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Vehicle list */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => <div key={i} className="h-16 animate-pulse rounded-xl bg-gray-100" />)}
        </div>
      ) : vehicles.length === 0 ? (
        <div className="rounded-xl bg-white py-16 text-center ring-1 ring-gray-100">
          <p className="text-gray-400">No vehicles. Click &ldquo;Add Vehicle&rdquo; to get started.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-gray-100">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50 text-left text-xs font-medium uppercase tracking-wide text-gray-500">
                <th className="px-4 py-3">Vehicle</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Seats</th>
                <th className="px-4 py-3">AC</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {vehicles.map((v) => (
                <tr key={v.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{v.name}</td>
                  <td className="px-4 py-3 text-gray-600">{v.type}</td>
                  <td className="px-4 py-3 text-gray-600">{v.seats}</td>
                  <td className="px-4 py-3 text-gray-600">{v.ac ? "Yes" : "No"}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleActive(v)}
                      className={`rounded-full px-2 py-1 text-xs font-medium transition ${
                        v.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {v.is_active ? "Active" : "Inactive"}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEdit(v)}
                        className="rounded-lg border border-gray-200 px-3 py-1 text-xs text-gray-600 hover:border-[#B91C1C] hover:text-[#B91C1C]"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(v.id)}
                        className="rounded-lg border border-red-100 px-3 py-1 text-xs text-red-500 hover:border-red-300"
                      >
                        Delete
                      </button>
                    </div>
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
