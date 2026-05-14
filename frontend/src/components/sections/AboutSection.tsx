const FIGMA_ASSETS = {
  taxiImage: "https://www.figma.com/api/mcp/asset/dc35f6e6-d767-4469-a74f-562bce3543a6",
};

const SERVICES = [
  { num: "01", label: "National Tours" },
  { num: "02", label: "Airport Transfers" },
  { num: "03", label: "Chauffeur Drive Services" },
  { num: "04", label: "Frequent Inspections" },
  { num: "05", label: "Well Maintained Vehicles" },
  { num: "06", label: "Special Event Trips" },
  { num: "07", label: "Long Distance Journeys" },
  { num: "08", label: "Corporate Cab Service" },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[60px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16 items-start">
          {/* Left — heading + image */}
          <div className="flex flex-col gap-8">
            <h2 className="font-heading text-[clamp(32px,3.5vw,48px)] font-semibold leading-[1.25] text-black-800 capitalize">
              Taxi Service in Mangalore Book Reliable Cab at Best Price
            </h2>
            <div className="rounded-[19px] overflow-hidden w-full aspect-[3/2]">
              <img
                src={FIGMA_ASSETS.taxiImage}
                alt="Mangalore Travels Corporation taxi fleet"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right — description + services grid */}
          <div className="flex flex-col gap-8 lg:pt-4">
            <div className="flex flex-col gap-3">
              <h3 className="font-heading text-[22px] font-semibold text-black-800">
                Used by Millions of People!
              </h3>
              <p className="font-body text-[17px] leading-[1.9] text-gray-body text-justify">
                Looking for a trusted taxi service in Mangalore for local
                travel, airport transfers, or outstation trips? Welcome to
                Mangalore Travels Corporation, one of the most reliable cab
                service providers offering safe, affordable, and on-time taxi
                services across Mangalore and nearby destinations. Whether you
                need a quick city ride or a long-distance journey, we provide
                well-maintained vehicles, professional drivers, and 24/7
                support.
              </p>
            </div>

            {/* Services grid */}
            <div className="grid grid-cols-2 gap-y-4 gap-x-6">
              {SERVICES.map(({ num, label }) => (
                <div
                  key={num}
                  className="flex items-center gap-3"
                >
                  <span className="font-heading text-[20px] font-semibold text-primary shrink-0 w-8">
                    {num}
                  </span>
                  <span className="font-heading text-[17px] font-medium text-black-800 capitalize">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
