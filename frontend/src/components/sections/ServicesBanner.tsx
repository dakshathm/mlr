const FIGMA_ASSETS = {
  carPhoto: "https://www.figma.com/api/mcp/asset/5331cee5-8a9f-49f8-97f6-371b021da45e",
};

export default function ServicesBanner() {
  return (
    <section
      id="services"
      className="bg-primary overflow-hidden"
      aria-label="Our taxi services"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center min-h-[360px] gap-8 py-12 lg:py-0">
          {/* Text */}
          <div className="flex flex-col gap-6 text-white py-10 lg:py-16">
            <h2 className="font-heading text-[clamp(28px,3.5vw,48px)] font-semibold leading-[1.25]">
              Our Taxi Services in Mangalore
            </h2>
            <p className="font-heading text-[15px] leading-[1.8] max-w-[540px] opacity-90">
              Local Taxi Service in Mangalore — book convenient local cabs for
              city travel, shopping trips, office commute, and temple visits.
              Flexible hourly &amp; full-day packages available. Clean vehicles
              with experienced drivers.
            </p>
          </div>

          {/* Car image */}
          <div className="hidden lg:flex items-end justify-end h-full">
            <img
              src={FIGMA_ASSETS.carPhoto}
              alt="Mangalore Travels Corporation cab"
              className="h-[360px] w-auto object-cover rounded-[4px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
