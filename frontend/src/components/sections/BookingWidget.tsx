"use client";

import { useState } from "react";

const VEHICLE_TYPES = ["Sedan", "SUV / MUV", "Tempo Traveller", "Mini Bus"];
const POPULAR_DESTINATIONS = [
  "Coorg",
  "Bangalore",
  "Udupi",
  "Chikmagalur",
  "Murudeshwar",
  "Gokarna",
  "Kukke Subramanya",
  "Dharmasthala",
  "Mangalore Airport",
];

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919880797829";

export default function BookingWidget() {
  const [tripType, setTripType] = useState<"round" | "oneway">("oneway");
  const [from, setFrom] = useState("Mangalore");
  const [to, setTo] = useState("");
  const [depart, setDepart] = useState("");
  const [vehicle, setVehicle] = useState(VEHICLE_TYPES[0]);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const msg = [
      `Hi, I'd like to book a ${tripType === "round" ? "round trip" : "one-way"} cab.`,
      `From: ${from}`,
      `To: ${to || "—"}`,
      depart ? `Depart: ${depart}` : "",
      `Vehicle: ${vehicle}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-6 lg:px-[60px]">
      <div className="-mt-14 relative z-10 overflow-hidden rounded-[20px] bg-white shadow-[0px_18px_31px_rgba(0,0,0,0.15)]">
        <form onSubmit={handleSearch} className="p-5 lg:p-6">
          {/* Heading + toggles row */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <p className="font-body text-[28px] lg:text-[32px] font-semibold tracking-tight text-black-800">
              Where would you like to go?
            </p>
            <div className="flex items-center gap-6">
              {(["oneway", "round"] as const).map((type) => (
                <label
                  key={type}
                  className="flex cursor-pointer items-center gap-2 min-h-[44px]"
                >
                  <input
                    type="radio"
                    name="tripType"
                    value={type}
                    checked={tripType === type}
                    onChange={() => setTripType(type)}
                    className="sr-only"
                  />
                  <span className="font-body text-[16px] text-gray-muted">
                    {type === "oneway" ? "One-Way" : "Round Trip"}
                  </span>
                  {/* Toggle pill */}
                  <span
                    className={`relative inline-flex h-4 w-8 rounded-full border transition-colors ${
                      tripType === type
                        ? "border-primary"
                        : "border-gray-400"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-3 w-3 rounded-full bg-primary transition-transform ${
                        tripType === type ? "translate-x-4" : "translate-x-0.5"
                      }`}
                    />
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Fields row */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
            <div className="flex flex-1 overflow-hidden rounded-[5px] border border-gray-300">
              {/* From */}
              <div className="relative flex min-w-0 flex-1 border-r border-gray-200">
                <div className="absolute left-0 top-0 h-full w-1 rounded-l bg-primary" />
                <div className="flex flex-1 flex-col justify-center px-4 pl-5 py-3">
                  <label className="font-body text-[14px] text-gray-muted">
                    From
                  </label>
                  <input
                    type="text"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                    placeholder="Mangalore"
                    className="font-body text-[16px] font-medium text-black-800 outline-none bg-transparent placeholder:text-gray-300"
                  />
                </div>
              </div>

              {/* To */}
              <div className="relative flex min-w-0 flex-1 border-r border-gray-200">
                <div className="flex flex-1 flex-col justify-center px-4 py-3">
                  <label className="font-body text-[14px] text-gray-muted">
                    To
                  </label>
                  <input
                    type="text"
                    list="destinations"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                    placeholder="Destination"
                    required
                    className="font-body text-[16px] font-medium text-black-800 outline-none bg-transparent placeholder:text-gray-300"
                  />
                  <datalist id="destinations">
                    {POPULAR_DESTINATIONS.map((d) => (
                      <option key={d} value={d} />
                    ))}
                  </datalist>
                </div>
              </div>

              {/* Depart */}
              <div className="flex min-w-0 flex-1 flex-col justify-center border-r border-gray-200 px-4 py-3">
                <label className="font-body text-[14px] text-gray-muted">
                  Depart
                </label>
                <input
                  type="date"
                  value={depart}
                  onChange={(e) => setDepart(e.target.value)}
                  className="font-body text-[16px] font-medium text-black-800 outline-none bg-transparent"
                />
              </div>

              {/* Vehicle type */}
              <div className="flex min-w-0 flex-1 flex-col justify-center border-r border-gray-200 px-4 py-3">
                <label className="font-body text-[14px] text-gray-muted">
                  Vehicle Type
                </label>
                <select
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  className="font-body text-[16px] font-medium text-black-800 outline-none bg-transparent"
                >
                  {VEHICLE_TYPES.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Search button */}
            <button
              type="submit"
              className="flex min-h-[44px] items-center justify-center rounded-[5px] bg-gradient-to-r from-primary-dark to-primary px-6 lg:w-[122px] text-white transition-opacity hover:opacity-90"
              aria-label="Search for cab"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="w-6 h-6"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
