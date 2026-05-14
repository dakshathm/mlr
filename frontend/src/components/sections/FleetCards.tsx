const FLEET = [
  {
    img: "https://www.figma.com/api/mcp/asset/16612e3b-c6b1-4b11-a9c1-cdec6e3965b0",
    name: "Premium Sedan",
    badge: "Economy+",
    badgeColor: "#69c889",
    href: "/fleet",
  },
  {
    img: "https://www.figma.com/api/mcp/asset/3de50968-f7c6-4d3a-a5b9-bef632d36dd4",
    name: "SUV / MUV",
    badge: "Popular",
    badgeColor: "#b91c1c",
    href: "/fleet",
  },
  {
    img: "https://www.figma.com/api/mcp/asset/6c163f43-e370-44c1-a331-72c255b943ec",
    name: "Tempo Traveller",
    badge: "Group",
    badgeColor: "#1d4ed8",
    href: "/fleet",
  },
];

const SEDAN_FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
      </svg>
    ),
    label: "4 Passengers",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M22 11h-1.5C20.2 7.13 17.2 4 13.5 3.5V2h-3v1.5C6.8 4 3.8 7.13 3.5 11H2v2h1.5c.3 3.87 3.3 7 7 7.5V22h3v-1.5c3.7-.5 6.7-3.63 7-7.5H22v-2zm-10 7c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z" />
      </svg>
    ),
    label: "Fully Air Conditioned",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 4l5 2.18V11c0 3.5-2.33 6.79-5 7.93-2.67-1.14-5-4.43-5-7.93V7.18L12 5z" />
      </svg>
    ),
    label: "Professional Driving",
  },
];

export default function FleetCards() {
  return (
    <section id="fleet" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[60px]">
        {/* Heading */}
        <div className="mb-12 flex flex-col items-center gap-3 text-center">
          <h2 className="font-heading text-[clamp(28px,3.5vw,48px)] font-semibold tracking-[-0.04em] text-black-800">
            Our Premium Fleet
          </h2>
          <p className="font-heading text-[18px] font-medium text-gray-muted max-w-[540px]">
            From corporate events to family trips, we have the perfect ride for
            every occasion.
          </p>
        </div>

        {/* Vehicle photos grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FLEET.map((v) => (
            <a
              key={v.name}
              href={v.href}
              className="group overflow-hidden rounded-[20px] border border-[#e6e6e6] bg-white h-[360px] relative transition-shadow hover:shadow-lg"
            >
              <img
                src={v.img}
                alt={v.name}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </a>
          ))}
        </div>

        {/* Sedan specs row */}
        <div className="mt-10 flex flex-col items-start gap-8 rounded-[20px] border border-[#e6e6e6] p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3">
            <p className="font-nav text-[22px] font-medium text-[#0c0d13]">
              Premium Sedan
            </p>
            <span
              className="inline-flex items-center justify-center rounded-[10px] px-4 py-1 font-nav text-[11px] font-medium uppercase text-white w-fit"
              style={{ backgroundColor: "#69c889" }}
            >
              Economy+
            </span>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:gap-10">
            {SEDAN_FEATURES.map((f) => (
              <div key={f.label} className="flex items-center gap-3 text-[#0c0d13]">
                {f.icon}
                <span className="font-nav text-[17px] capitalize">{f.label}</span>
              </div>
            ))}
          </div>

          <a
            href="/fleet"
            className="flex min-h-[44px] items-center justify-center rounded-[10px] bg-primary-dark px-8 font-nav text-[20px] font-medium capitalize text-white transition-colors hover:bg-primary whitespace-nowrap"
          >
            Select Model
          </a>
        </div>
      </div>
    </section>
  );
}
