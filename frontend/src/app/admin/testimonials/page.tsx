"use client";

import { useCallback, useEffect, useState } from "react";
import { adminApi } from "../_lib/adminAxios";

interface Testimonial {
  id: string;
  author: string;
  rating: number;
  body: string;
  is_shown: boolean;
  google_review_id?: string;
  google_time?: string;
  profile_photo_url?: string;
  relative_time?: string;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={s <= rating ? "text-yellow-400" : "text-gray-200"}>★</span>
      ))}
    </span>
  );
}

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [filter, setFilter] = useState<"ALL" | "SHOWN" | "HIDDEN">("ALL");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await adminApi.get<Testimonial[] | { data: Testimonial[] }>("/api/v1/testimonials");
      const items = Array.isArray(data) ? data : (data as { data: Testimonial[] }).data ?? [];
      setTestimonials(items);
    } catch {
      setError("Failed to load testimonials.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function toggleShown(t: Testimonial) {
    try {
      await adminApi.patch(`/api/v1/testimonials/${t.id}`, { is_shown: !t.is_shown });
      setTestimonials((prev) =>
        prev.map((x) => x.id === t.id ? { ...x, is_shown: !t.is_shown } : x)
      );
    } catch {
      alert("Failed to update testimonial.");
    }
  }

  async function syncGoogleReviews() {
    setSyncing(true);
    setMessage("");
    try {
      await adminApi.post("/api/v1/testimonials/sync");
      setMessage("Google reviews synced successfully.");
      await load();
    } catch {
      setError("Sync failed. Check GOOGLE_PLACES_API_KEY configuration.");
    } finally {
      setSyncing(false);
    }
  }

  const filtered = testimonials.filter((t) => {
    if (filter === "SHOWN") return t.is_shown;
    if (filter === "HIDDEN") return !t.is_shown;
    return true;
  });

  const shownCount = testimonials.filter((t) => t.is_shown).length;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A]">Testimonials</h2>
          <p className="text-sm text-gray-500">
            {shownCount} of {testimonials.length} shown publicly
          </p>
        </div>
        <button
          onClick={syncGoogleReviews}
          disabled={syncing}
          className="rounded-lg bg-[#B91C1C] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#991B1B] disabled:opacity-60"
        >
          {syncing ? "Syncing…" : "Sync Google Reviews"}
        </button>
      </div>

      {message && (
        <div className="mb-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">{message}</div>
      )}
      {error && (
        <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}

      {/* Filter tabs */}
      <div className="mb-4 flex gap-2">
        {(["ALL", "SHOWN", "HIDDEN"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={[
              "rounded-full px-3 py-1 text-xs font-medium transition",
              filter === f
                ? "bg-[#B91C1C] text-white"
                : "bg-white text-gray-600 ring-1 ring-gray-200 hover:ring-[#B91C1C]",
            ].join(" ")}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-36 animate-pulse rounded-xl bg-gray-100" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl bg-white py-16 text-center ring-1 ring-gray-100">
          <p className="text-gray-400">No testimonials. Click &ldquo;Sync Google Reviews&rdquo; to import.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.map((t) => (
            <div
              key={t.id}
              className={`rounded-xl bg-white p-5 shadow-sm ring-1 transition ${t.is_shown ? "ring-gray-100" : "opacity-60 ring-gray-100"}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  {t.profile_photo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={t.profile_photo_url} alt={t.author} className="h-10 w-10 rounded-full object-cover" />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-lg font-bold text-gray-500">
                      {t.author[0]}
                    </div>
                  )}
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{t.author}</p>
                    <StarRating rating={t.rating} />
                  </div>
                </div>
                <button
                  onClick={() => toggleShown(t)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
                    t.is_shown
                      ? "bg-green-100 text-green-700 hover:bg-green-200"
                      : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  {t.is_shown ? "Shown" : "Hidden"}
                </button>
              </div>
              <p className="mt-3 text-sm text-gray-600 line-clamp-3">{t.body}</p>
              {t.relative_time && (
                <p className="mt-2 text-xs text-gray-400">{t.relative_time}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
