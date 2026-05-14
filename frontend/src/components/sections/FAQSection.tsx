"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "What is the starting fare for taxi service in Mangalore?",
    a: "Taxi fares depend on vehicle type and distance. Sedan cabs are budget-friendly, while SUVs and tempo travellers are priced based on usage. Contact us for a custom quote.",
  },
  {
    q: "Do you provide airport taxi service in Mangalore?",
    a: "Yes, we offer 24/7 airport pickup and drop services at Mangalore International Airport. We track your flight to accommodate any delays and guarantee on-time arrivals.",
  },
  {
    q: "Can I book outstation taxi from Mangalore?",
    a: "Absolutely. We cover all major outstation routes — Mangalore to Coorg, Bangalore, Udupi, Chikmagalur, Murudeshwar, Gokarna, and more. Both one-way and round-trip options available.",
  },
  {
    q: "How do I book a cab with Mangalore Travels Corporation?",
    a: "You can book via WhatsApp, phone call, or through our online booking form. We confirm your booking within minutes with driver details and live tracking.",
  },
  {
    q: "What types of vehicles are available?",
    a: "We have Sedans (Swift Dzire, Etios), SUVs (Innova Crysta, Ertiga), Tempo Travellers (12-seater, 14-seater), and Mini Buses (21, 30, 40 seater) for group travel.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[60px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[240px_1fr] lg:gap-20 items-start">
          {/* Left label */}
          <div className="flex items-center gap-2 lg:pt-2">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-5 h-5 text-black rotate-90 shrink-0"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            <span className="font-body text-[18px] font-normal uppercase tracking-wide">
              FAQ Section
            </span>
          </div>

          {/* Right — heading + accordion */}
          <div className="flex flex-col gap-10">
            <h2 className="font-body text-[clamp(28px,3.5vw,50px)] font-medium tracking-[-0.04em] text-black leading-[1.15]">
              Got Questions? We&apos;ve Got Answers
            </h2>

            <div className="flex flex-col divide-y divide-[#e4dddd]">
              {FAQS.map((faq, i) => {
                const isOpen = open === i;
                return (
                  <div key={i} className="py-6">
                    <button
                      className="flex w-full items-start justify-between gap-4 text-left min-h-[44px]"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                    >
                      <span className="font-body text-[18px] lg:text-[22px] font-medium text-black capitalize leading-[1.4]">
                        {i + 1}. {faq.q}
                      </span>
                      <span
                        className={`mt-1 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-90" : "-rotate-90"}`}
                        aria-hidden="true"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="w-5 h-5"
                        >
                          <path d="M15 18l-6-6 6-6" />
                        </svg>
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-4 font-body text-[16px] lg:text-[18px] leading-[1.8] text-[#5c5d61] max-w-[756px] capitalize">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
