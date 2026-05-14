const FIGMA_ASSETS = {
  airportImg: "https://www.figma.com/api/mcp/asset/3fd1daaf-5ff2-47ee-a3b7-d8b2cfecf43f",
  outstationImg: "https://www.figma.com/api/mcp/asset/4653b5d0-d373-4be4-aa9d-56ab2af23c24",
  tempoImg: "https://www.figma.com/api/mcp/asset/357ddb06-3267-4a9a-84ce-ef60990e34e1",
};

const SERVICES = [
  {
    img: FIGMA_ASSETS.airportImg,
    title: "Airport Taxi Service in Mangalore",
    href: "/mangalore-airport-transfer",
    features: [
      "24/7 airport pickup & drop",
      "On-time pickup guarantee",
      "Flight tracking for delays",
      "Hassle-free booking",
    ],
  },
  {
    img: FIGMA_ASSETS.outstationImg,
    title: "Outstation Taxi from Mangalore",
    href: "/mangalore-to-coorg-cab",
    features: [
      "Mangalore to Coorg taxi",
      "Mangalore to Bangalore cab",
      "Mangalore to Udupi taxi",
      "Mangalore to Chikmagalur trip",
    ],
  },
  {
    img: FIGMA_ASSETS.tempoImg,
    title: "Tempo Traveller & Group Travel",
    href: "/fleet",
    features: [
      "12 Seater Tempo Traveller",
      "14 Seater Tempo Traveller",
      "21 Seater Mini Bus",
      "30 & 40 Seater Bus",
    ],
  },
];

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      className="w-5 h-5 text-primary shrink-0"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

export default function ServiceCards() {
  return (
    <section id="fleet" className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[60px]">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc) => (
            <a
              key={svc.title}
              href={svc.href}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-card-border bg-card-bg transition-shadow hover:shadow-lg"
            >
              <div className="h-[220px] overflow-hidden">
                <img
                  src={svc.img}
                  alt={svc.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-4 p-5">
                <h3 className="font-heading text-[20px] font-semibold text-center text-black-800 capitalize leading-[1.4]">
                  {svc.title}
                </h3>
                <ul className="flex flex-col gap-2">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <ArrowIcon />
                      <span className="font-heading text-[16px] font-medium text-gray-body capitalize">
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
