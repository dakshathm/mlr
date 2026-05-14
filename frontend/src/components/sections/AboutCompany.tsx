"use client";

import { useState } from "react";

const RED_CAR =
  "https://www.figma.com/api/mcp/asset/741a6099-cf12-4c82-b8e7-1dcb0e27f6e1";

const FORD_IMG =
  "https://www.figma.com/api/mcp/asset/0b142579-afba-44b1-bcc6-b64afb6b56eb";

const UBER_IMG =
  "https://www.figma.com/api/mcp/asset/4d4d0c74-bcce-4236-8090-f7041a746ab1";

const FRAME_IMG =
  "https://www.figma.com/api/mcp/asset/4626ef4c-ae8e-42df-a22d-835775f45331";

const ACCORDIONS = [
  {
    num: "01",
    title: "15 Years in Business",
    body: "Mangalore Travels Corporation was established in 2010 with a mission to provide the best service and best price on taxi service in Mangalore.",
  },
  {
    num: "02",
    title: "Trusted by Millions",
    body: "Over the years, we have built lasting trust with thousands of passengers, 50+ corporate clients, and hotel partnerships across Mangalore.",
  },
  {
    num: "03",
    title: "Affordable Taxi Prices",
    body: "We believe premium travel should be accessible. Our transparent, no-hidden-charge pricing ensures you always get the best value.",
  },
];

const STATS = [
  { value: "31,874+", label: "TRIPS COMPLETED" },
  { value: "247+", label: "CORPORATE CLIENTS SERVED" },
  { value: "31,874+", label: "HAPPY CUSTOMERS" },
  { value: "198+", label: "BOOKINGS ONLINE" },
];

const STAT_PHOTOS = [FORD_IMG, FRAME_IMG, UBER_IMG];

export default function AboutCompany() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="about" className="bg-white">
      {/* Top: heading + body + accordion + car */}
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-[60px] lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left */}
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="font-body text-[clamp(28px,3.5vw,48px)] font-semibold tracking-tight text-black-800">
                Mangalore Travels Corporation
              </h2>
            </div>

            {/* Accordion */}
            <div className="flex flex-col divide-y divide-gray-200">
              {ACCORDIONS.map((item, i) => {
                const isOpen = open === i;
                return (
                  <div key={item.num} className="py-5">
                    <div className="flex flex-col gap-4">
                      <p className="font-body text-[30px] font-medium text-black-800">
                        {item.num}
                      </p>
                      <button
                        className="flex w-full items-center justify-between gap-4 text-left min-h-[44px]"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                      >
                        <span className="font-nav text-[22px] font-medium text-black-800">
                          {item.title}
                        </span>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className={`w-5 h-5 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </button>
                      {isOpen && (
                        <p className="font-body text-[16px] leading-[1.6] text-gray-muted max-w-[450px]">
                          {item.body}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right — description + car */}
          <div className="flex flex-col justify-center gap-8">
            <p className="font-body text-[17px] leading-[1.75] text-gray-muted text-justify">
              Founded in 2010, Mangalore Travels Corporation has spent over a
              decade delivering safe, reliable, and affordable travel services.
              With thousands of satisfied travelers, 50+ corporate clients, and
              trusted hotel partnerships, we provide 24/7 taxi, rental, and
              outstation services designed for comfort and convenience.
            </p>

            {/* Red car */}
            <div className="flex justify-center">
              <img
                src={RED_CAR}
                alt="Mangalore Travels Corporation taxi"
                className="w-full max-w-[480px] object-contain"
                style={{ transform: "scaleX(-1)" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stats bento grid */}
      <div className="mx-auto max-w-[1440px] px-6 pb-16 lg:px-[60px] lg:pb-24">
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {/* Photo tiles interspersed with stat tiles */}
          <div className="col-span-2 row-span-1 overflow-hidden rounded-[24px] h-[231px] lg:col-span-1">
            <img
              src={STAT_PHOTOS[0]}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
          </div>
          {STATS.slice(0, 2).map((s) => (
            <div
              key={s.label}
              className="relative overflow-hidden rounded-[24px] bg-[#fbf3f3] h-[231px] flex flex-col justify-between p-6"
            >
              <p className="font-body text-[20px] text-[#231f20] leading-[1.3] w-[180px]">
                {s.label}
              </p>
              <p className="font-nav text-[42px] font-semibold text-black-800">
                {s.value}
              </p>
            </div>
          ))}
          <div className="overflow-hidden rounded-[24px] h-[231px]">
            <img
              src={STAT_PHOTOS[1]}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
          </div>
          {STATS.slice(2).map((s) => (
            <div
              key={s.label}
              className="relative overflow-hidden rounded-[24px] bg-[#fbf3f3] h-[231px] flex flex-col justify-between p-6"
            >
              <p className="font-body text-[20px] text-[#231f20] leading-[1.3] w-[180px]">
                {s.label}
              </p>
              <p className="font-nav text-[42px] font-semibold text-black-800">
                {s.value}
              </p>
            </div>
          ))}
          <div className="col-span-2 overflow-hidden rounded-[24px] h-[231px] lg:col-span-1">
            <img
              src={STAT_PHOTOS[2]}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
