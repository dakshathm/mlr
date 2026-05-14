const ROUTES = [
  {
    img: "https://www.figma.com/api/mcp/asset/f5866219-f836-46c0-815a-c559674d6091",
    title: "Mangalore to Coorg",
    slug: "/mangalore-to-coorg-cab",
    distance: "138 km",
    duration: "3.5 hrs",
    rating: "4.8",
    price: "3,499",
  },
  {
    img: "https://www.figma.com/api/mcp/asset/dc922371-51f4-402a-ac7b-47d655c38280",
    title: "Mangalore to Udupi",
    slug: "/mangalore-to-udupi-cab",
    distance: "60 km",
    duration: "1.5 hrs",
    rating: "4.9",
    price: "1,299",
  },
  {
    img: "https://www.figma.com/api/mcp/asset/30646c87-03e3-4bf1-bed5-98cc653521ed",
    title: "Mangalore to Bangalore",
    slug: "/mangalore-to-bangalore-cab",
    distance: "352 km",
    duration: "6.5 hrs",
    rating: "4.7",
    price: "5,499",
  },
];

const RUPEE = "https://www.figma.com/api/mcp/asset/15425717-e05f-42c4-9772-bff9c3a5752c";
const ARROW = "https://www.figma.com/api/mcp/asset/f0d031bb-d397-448b-a6f7-27a9807fe5a9";

export default function RouteCards() {
  return (
    <section className="bg-black py-16 lg:py-24" id="routes">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[60px]">
        {/* Section heading */}
        <div className="mb-12 flex flex-col items-center gap-3 text-center">
          <h2 className="font-heading text-[clamp(28px,3.5vw,48px)] font-semibold tracking-[-0.04em] text-white">
            Popular Coastal Routes
          </h2>
          <p className="font-heading text-[18px] font-medium text-white/80">
            Curated experiences through the heart of Karnataka.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ROUTES.map((route) => (
            <a
              key={route.slug}
              href={route.slug}
              className="group overflow-hidden rounded-[20px] bg-white transition-shadow hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative h-[210px] overflow-hidden">
                <img
                  src={route.img}
                  alt={route.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Card body */}
              <div className="p-5">
                <h3 className="font-heading text-[22px] font-medium capitalize text-[#231f20] text-center">
                  {route.title}
                </h3>

                {/* Info chips */}
                <div className="mt-4 flex justify-center gap-2">
                  {[
                    { label: "Distance", value: route.distance },
                    { label: "Est:", value: route.duration },
                    { label: "Rating", value: `${route.rating} ★` },
                  ].map(({ label, value }) => (
                    <div
                      key={label}
                      className="flex flex-col items-center rounded-[10px] bg-[#f9fafb] px-3 py-2 w-[100px]"
                    >
                      <span className="font-heading text-[12px] text-[#535353]">
                        {label}
                      </span>
                      <span className="font-heading text-[16px] font-medium text-[#131212]">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="mt-5 flex items-end justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="font-heading text-[13px] text-[#535353] capitalize">
                      Starting at
                    </span>
                    <div className="flex items-center gap-1">
                      <img
                        src={RUPEE}
                        alt="₹"
                        className="w-5 h-5"
                        aria-hidden="true"
                      />
                      <span className="font-heading text-[22px] font-medium text-[#131212]">
                        {route.price}
                      </span>
                    </div>
                  </div>
                  <img
                    src={ARROW}
                    alt=""
                    aria-hidden="true"
                    className="w-10 h-10 opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
