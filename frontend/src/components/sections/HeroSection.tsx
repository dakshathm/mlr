const HERO_BG =
  "https://www.figma.com/api/mcp/asset/7e191513-10f1-4918-811f-dfd781608fc8";

const AVATARS = [
  "https://www.figma.com/api/mcp/asset/1e95cec2-102e-43b7-81b6-e75a874fe39b",
  "https://www.figma.com/api/mcp/asset/191b4d79-40b0-4992-bfe3-8ae56efbb6ad",
  "https://www.figma.com/api/mcp/asset/4f3b91b0-12b2-42df-a01e-a03cc9b4a0d7",
  "https://www.figma.com/api/mcp/asset/9081b56e-8925-4ccc-b2d0-34aa08490040",
];

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919880797829";

export default function HeroSection() {
  const bookHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi, I'd like to book a reliable outstation cab from Mangalore. Please share details."
  )}`;

  return (
    <section
      className="relative min-h-[88vh] overflow-hidden bg-black"
      aria-label="Hero"
    >
      {/* Background image */}
      <img
        src={HERO_BG}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-bottom opacity-65 pointer-events-none"
      />

      {/* Gradient overlay — heavier at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-[60px]">
        <div className="flex min-h-[88vh] flex-col justify-end pb-36 lg:pb-28">
          {/* Hero text — left */}
          <div className="max-w-[500px]">
            <h1 className="font-heading text-[clamp(36px,4.2vw,60px)] font-bold capitalize leading-[1.37] text-white">
              Safe And Reliable Out Station Cabs From Mangalore
            </h1>
            <p className="mt-4 font-heading text-[18px] font-medium leading-[1.75] text-white/85 max-w-[379px]">
              Experience premium inter-city travel with local expertise and a
              legacy of safety. Your comfort is our corporate commitment.
            </p>
            <a
              href={bookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[54px] items-center justify-center rounded-[11px] bg-gradient-to-r from-primary-dark to-primary px-10 font-heading text-[20px] font-semibold uppercase text-white transition-opacity hover:opacity-90"
            >
              Book Now
            </a>
          </div>

          {/* Right side glass cards — desktop only */}
          <div className="absolute right-[60px] top-1/2 hidden -translate-y-1/2 flex-col gap-5 lg:flex">
            {/* Weather card */}
            <div className="w-[340px] overflow-hidden rounded-[24px] bg-white/10 backdrop-blur-md p-4">
              <div className="flex items-center gap-2 mb-3">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  className="w-5 h-5 shrink-0"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <span className="font-heading text-[18px] font-medium tracking-tight text-white">
                  Mangaluru, Karnataka
                </span>
              </div>
              <div className="flex items-end gap-3">
                <span className="font-heading text-[64px] font-medium tracking-tight text-white leading-none">
                  26
                </span>
                <span className="text-[28px] text-white/80 mb-2">°C</span>
              </div>
              <p className="mt-2 font-heading text-[16px] text-white/70">
                Wednesday, 9:00 am · Partly sunny
              </p>
            </div>

            {/* Trust card */}
            <div className="w-[340px] overflow-hidden rounded-[24px] bg-white/10 backdrop-blur-md p-4">
              <p className="font-heading text-[22px] font-semibold tracking-tight text-white leading-[1.5]">
                Your Coastal Journey, Our 15-Year Assurance.
              </p>
              <p className="mt-3 font-heading text-[16px] font-medium leading-[1.5] tracking-tight text-white/85">
                Experience safe, reliable, and premium travel across Mangalore
                and beyond since 2010
              </p>
              {/* Avatar stack */}
              <div className="mt-4 flex">
                {AVATARS.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    aria-hidden="true"
                    className="h-9 w-9 rounded-full border-2 border-white/40 object-cover"
                    style={{ marginLeft: i === 0 ? 0 : -10 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
