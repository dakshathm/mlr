const TAXI_ICON =
  "https://www.figma.com/api/mcp/asset/854e5abc-97cc-48a1-980d-4d44d71b3ede";

const SERVICES = [
  {
    title: "City Taxi",
    desc: "Mangalore Local Taxi Service",
    href: "/#services",
  },
  {
    title: "Outstation Taxi",
    desc: "MUV Cabs for Long Trips",
    href: "/mangalore-to-coorg-cab",
  },
  {
    title: "Luxury Cabs",
    desc: "Travel in Royal Style",
    href: "/fleet",
  },
  {
    title: "Wedding Cars",
    desc: "Let the Journey Begin",
    href: "/wedding",
  },
];

export default function WhatWeOffer() {
  return (
    <section className="bg-[#0f172a] py-10 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[60px]">
        {/* Heading */}
        <div className="flex flex-col items-center gap-2 text-center text-white mb-8">
          <h2 className="font-body text-[clamp(28px,3.5vw,48px)] font-semibold tracking-[-0.04em] uppercase">
            What We Offer
          </h2>
          <p className="font-body text-[18px] font-normal capitalize text-white/75">
            The best Taxi Service in Mangalore
          </p>
        </div>

        {/* Service items row */}
        <div className="flex flex-wrap justify-center divide-x divide-white/20">
          {SERVICES.map((svc) => (
            <a
              key={svc.title}
              href={svc.href}
              className="group flex items-start gap-4 px-8 py-4 min-w-[200px] hover:bg-white/5 transition-colors"
            >
              <img
                src={TAXI_ICON}
                alt=""
                aria-hidden="true"
                className="w-10 h-10 shrink-0 mt-0.5 opacity-90"
              />
              <div className="flex flex-col gap-2 text-white">
                <p className="font-body text-[22px] font-medium whitespace-nowrap">
                  {svc.title}
                </p>
                <p className="font-body text-[17px] leading-[1.9] text-white/75">
                  {svc.desc}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
