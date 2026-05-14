const FIGMA = {
  clock: "https://www.figma.com/api/mcp/asset/d09b2856-a090-4faa-9333-ef942e7d0c64",
  shield: "https://www.figma.com/api/mcp/asset/2e2865e9-8d16-4505-8e83-7618c86e4a59",
  money: "https://www.figma.com/api/mcp/asset/5f003b79-7491-480f-9588-3d74b97dd113",
};

const PILLARS = [
  {
    icon: FIGMA.clock,
    title: "On-time Pickup",
    desc: "Punctuality is our hallmark. We value your time above all else.",
  },
  {
    icon: FIGMA.shield,
    title: "Verified Drivers",
    desc: "Police-verified, experienced chauffeurs with local expertise.",
  },
  {
    icon: null,
    title: "Clean Vehicles",
    desc: "Daily sanitized, well-maintained luxury cars for your comfort.",
    cleanIcon: true,
  },
  {
    icon: FIGMA.money,
    title: "Transparent Pricing",
    desc: "No hidden charges. What we quote is what you pay.",
  },
];

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="w-6 h-6 text-[#0c0d13]"
    >
      <path d="M7 17L17 7M17 7H7M17 7v10" />
    </svg>
  );
}

function CleanIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
      <path d="M12 3c-1.2 5.4-5 7.8-5 12a5 5 0 0 0 10 0c0-4.2-3.8-6.6-5-12z" />
      <path d="M12 15v4" />
    </svg>
  );
}

export default function TrustPillars() {
  return (
    <section className="bg-white py-16 lg:py-24" id="why-us">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[60px]">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <div
              key={p.title}
              className="flex flex-col gap-12 rounded-[24px] border border-[rgba(143,144,146,0.24)] bg-white p-6"
            >
              {/* Header row */}
              <div className="flex items-center justify-between">
                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[rgba(107,114,128,0.24)] bg-[#fafafa]">
                  {p.cleanIcon ? (
                    <CleanIcon />
                  ) : (
                    <img
                      src={p.icon!}
                      alt=""
                      aria-hidden="true"
                      className="w-8 h-8"
                    />
                  )}
                </div>
                <ArrowUpRight />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-3">
                <p className="font-body text-[22px] font-semibold leading-[1.4] text-[#0f172a]">
                  {p.title}
                </p>
                <p className="font-body text-[16px] leading-[1.6] text-gray-muted">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
