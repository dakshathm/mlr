"use client";

import { useState } from "react";

interface Template {
  key: string;
  label: string;
  description: string;
  defaultText: string;
}

const TEMPLATES: Template[] = [
  {
    key: "floating_button",
    label: "Floating Button (Global)",
    description: "Shown on every page — generic enquiry message",
    defaultText: "Hi Mangalore Travels, I need a cab. Please share details and availability.",
  },
  {
    key: "route_cta",
    label: "Route Page CTA",
    description: "Shown on route pages — destination is dynamically injected",
    defaultText:
      "Hi, I want to book a cab from Mangalore to {destination} on {date}. Please share fare and availability.",
  },
  {
    key: "fleet_cta",
    label: "Fleet Page CTA",
    description: "Shown on the fleet/vehicles page",
    defaultText: "Hi Mangalore Travels, I am interested in booking a {vehicle_type}. Please share details.",
  },
  {
    key: "form_redirect",
    label: "Booking Form Redirect",
    description: "Sent after the inquiry form is submitted — fields auto-populated",
    defaultText:
      "Hi, I submitted a booking request. Name: {name}, Phone: {phone}, Route: {route}, Date: {travel_date}, Vehicle: {vehicle_type}.",
  },
];

function TemplateCard({ template }: { template: Template }) {
  const [text, setText] = useState(template.defaultText);
  const [saved, setSaved] = useState(false);
  const [edited, setEdited] = useState(false);

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919876543210";

  function handleChange(val: string) {
    setText(val);
    setEdited(true);
    setSaved(false);
  }

  function handleSave() {
    // In a full implementation this would persist to the backend
    setSaved(true);
    setEdited(false);
    setTimeout(() => setSaved(false), 3000);
  }

  function handlePreview() {
    const previewText = text
      .replace("{destination}", "Coorg")
      .replace("{date}", new Date().toLocaleDateString("en-IN"))
      .replace("{vehicle_type}", "MUV")
      .replace("{name}", "Rahul")
      .replace("{phone}", "9876543210")
      .replace("{route}", "Mangalore to Coorg")
      .replace("{travel_date}", new Date().toLocaleDateString("en-IN"));

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(previewText)}`,
      "_blank"
    );
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
      <div className="mb-3">
        <h3 className="font-semibold text-gray-900">{template.label}</h3>
        <p className="mt-0.5 text-xs text-gray-500">{template.description}</p>
      </div>

      <textarea
        rows={4}
        value={text}
        onChange={(e) => handleChange(e.target.value)}
        className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none transition focus:border-[#B91C1C] focus:ring-2 focus:ring-[#B91C1C]/20"
        placeholder="Enter message template…"
      />

      {/* Variable hints */}
      {text.includes("{") && (
        <p className="mt-1 text-xs text-gray-400">
          Variables in <code className="font-mono">{"{curly braces}"}</code> are replaced dynamically at runtime.
        </p>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          onClick={handleSave}
          disabled={!edited}
          className="rounded-lg bg-[#B91C1C] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#991B1B] disabled:opacity-40"
        >
          {saved ? "✓ Saved" : "Save Template"}
        </button>
        <button
          onClick={handlePreview}
          className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:border-[#B91C1C] hover:text-[#B91C1C]"
        >
          Preview in WhatsApp ↗
        </button>
        <button
          onClick={() => { setText(template.defaultText); setEdited(false); }}
          className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-400 transition hover:bg-gray-50"
        >
          Reset to default
        </button>
      </div>
    </div>
  );
}

export default function WhatsAppPage() {
  const [number, setNumber] = useState(
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919876543210"
  );
  const [numberSaved, setNumberSaved] = useState(false);

  function saveNumber() {
    // In production, persist via environment update or DB config
    setNumberSaved(true);
    setTimeout(() => setNumberSaved(false), 3000);
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#0F172A]">WhatsApp Templates</h2>
        <p className="text-sm text-gray-500">
          Edit the pre-filled messages sent from each entry point on the website
        </p>
      </div>

      {/* Business number */}
      <div className="mb-8 rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100">
        <h3 className="mb-3 font-semibold text-gray-900">Business WhatsApp Number</h3>
        <div className="flex flex-wrap gap-3">
          <div className="flex-1">
            <input
              type="tel"
              value={number}
              onChange={(e) => { setNumber(e.target.value); setNumberSaved(false); }}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-[#B91C1C]"
              placeholder="91XXXXXXXXXX (include country code, no +)"
            />
            <p className="mt-1 text-xs text-gray-400">
              Format: 91XXXXXXXXXX — include country code, no + or spaces
            </p>
          </div>
          <button
            onClick={saveNumber}
            className="min-h-[44px] rounded-lg bg-[#B91C1C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#991B1B]"
          >
            {numberSaved ? "✓ Saved" : "Update Number"}
          </button>
        </div>
      </div>

      {/* Message templates */}
      <div className="space-y-4">
        {TEMPLATES.map((t) => (
          <TemplateCard key={t.key} template={t} />
        ))}
      </div>
    </div>
  );
}
