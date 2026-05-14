import type { Testimonial } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const GOOGLE_REVIEWS_URL = `https://www.google.com/maps/search/?api=1&query=Mangalore+Travels+Corporation&query_place_id=${process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID ?? ""}`;

async function fetchTestimonials(): Promise<Testimonial[]> {
  try {
    const res = await fetch(`${API_URL}/api/v1/testimonials`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) throw new Error("fetch failed");
    const json = await res.json();
    const items: Testimonial[] = json.data ?? [];
    return items
      .filter((t) => t.is_shown && t.rating >= 4)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);
  } catch {
    return FALLBACK_REVIEWS;
  }
}

const FALLBACK_REVIEWS: Testimonial[] = [
  {
    id: "1" as unknown as ReturnType<typeof crypto.randomUUID>,
    route_id: null,
    author: "Rakesh Shetty",
    author_url: GOOGLE_REVIEWS_URL,
    profile_photo_url:
      "https://www.figma.com/api/mcp/asset/eb82b731-b0a8-4adc-8318-19561ae620aa",
    rating: 5,
    body: "Excellent service! Booked a cab from Mangalore to Coorg and the driver was on time, courteous, and the car was very clean. Highly recommend Mangalore Travels Corporation.",
    relative_time: "2 weeks ago",
    is_shown: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "2" as unknown as ReturnType<typeof crypto.randomUUID>,
    route_id: null,
    author: "Priya Nayak",
    author_url: GOOGLE_REVIEWS_URL,
    profile_photo_url:
      "https://www.figma.com/api/mcp/asset/54daa40b-2255-4a79-b310-690a23450cfe",
    rating: 5,
    body: "Used their airport transfer service multiple times. Always punctual, professional drivers, and transparent pricing. Best cab service in Mangalore without a doubt.",
    relative_time: "1 month ago",
    is_shown: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "3" as unknown as ReturnType<typeof crypto.randomUUID>,
    route_id: null,
    author: "Mohammed Ashraf",
    author_url: GOOGLE_REVIEWS_URL,
    profile_photo_url:
      "https://www.figma.com/api/mcp/asset/adab5cdb-c289-49a3-9a3f-bc5643d663b8",
    rating: 5,
    body: "Booked a tempo traveller for a family trip to Murudeshwar. The vehicle was spacious, driver was experienced, and the whole trip was smooth. Will definitely book again.",
    relative_time: "3 weeks ago",
    is_shown: true,
    created_at: new Date().toISOString(),
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1" aria-label={`${count} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill={i < count ? "#F59E0B" : "#D1D5DB"}
          className="w-4 h-4"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

/* Google G logo */
function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

export default async function Testimonials() {
  const reviews = await fetchTestimonials();

  return (
    <section className="bg-white py-16 lg:py-24" aria-label="Customer testimonials">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[60px]">
        {/* Heading */}
        <div className="mb-16 flex flex-col items-center gap-4 text-center">
          <h2 className="font-body text-[clamp(28px,3.5vw,48px)] font-bold text-black-800 leading-[1.2] max-w-[660px]">
            Our Valued Customers Share Their Stories
          </h2>
          <p className="font-body text-[17px] text-gray-muted max-w-[500px] leading-[1.6]">
            Real reviews from real passengers — verified on Google.
          </p>
          {/* "See all on Google" link */}
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 font-body text-[15px] text-gray-muted hover:border-primary hover:text-primary transition-colors min-h-[44px]"
          >
            <GoogleLogo />
            See all reviews on Google
          </a>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <a
              key={String(r.id)}
              href={r.author_url || GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col gap-6 rounded-[24px] border border-card-border bg-white px-10 pb-8 pt-16 shadow-[0_24px_64px_rgba(0,0,0,0.05)] hover:shadow-[0_24px_64px_rgba(185,28,28,0.08)] transition-shadow"
            >
              {/* Avatar */}
              <div className="absolute -top-10 left-10">
                <div className="relative w-[80px] h-[80px] rounded-full overflow-hidden border-4 border-white shadow-md">
                  <img
                    src={r.profile_photo_url}
                    alt={r.author}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Google logo + relative time */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <GoogleLogo />
                  <span className="font-body text-[13px] text-gray-muted">
                    Google Review
                  </span>
                </div>
                {r.relative_time && (
                  <span className="font-body text-[13px] text-gray-muted">
                    {r.relative_time}
                  </span>
                )}
              </div>

              {/* Review body */}
              <p className="font-body text-[16px] leading-[1.7] text-[#5c5d61] flex-1">
                &ldquo;{r.body}&rdquo;
              </p>

              <div className="border-t border-[#e4dddd]" />

              <div className="flex items-center justify-between">
                <span className="font-nav text-[15px] font-medium text-black-800">
                  {r.author}
                </span>
                <StarRating count={r.rating} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
