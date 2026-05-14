import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import BookingWidget from "@/components/sections/BookingWidget";
import RouteCards from "@/components/sections/RouteCards";
import FleetCards from "@/components/sections/FleetCards";
import TrustPillars from "@/components/sections/TrustPillars";
import WhatWeOffer from "@/components/sections/WhatWeOffer";
import AboutCompany from "@/components/sections/AboutCompany";
import Testimonials from "@/components/sections/Testimonials";
import FAQSection from "@/components/sections/FAQSection";

export const metadata: Metadata = {
  title: "Taxi Service in Mangalore | Mangalore Travels Corporation",
  description:
    "Book reliable outstation and local cab service in Mangalore. Airport transfers, Coorg, Bangalore, Udupi trips — safe, affordable rides 24/7. Trusted since 2010.",
  alternates: {
    canonical: "https://mangaloretravelscorporation.com",
  },
  openGraph: {
    title: "Taxi Service in Mangalore | Mangalore Travels Corporation",
    description:
      "Book reliable outstation and local cab service in Mangalore — safe, affordable rides 24/7. Trusted since 2010.",
    url: "https://mangaloretravelscorporation.com",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://mangaloretravelscorporation.com/#business",
      name: "Mangalore Travels Corporation",
      url: "https://mangaloretravelscorporation.com",
      telephone: "+919880797829",
      email: "Info@mangaloretravelscorporation.com",
      foundingDate: "2010",
      description:
        "Trusted taxi service in Mangalore for local travel, airport transfers, and outstation trips since 2010.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Presidency Zone-1, Third Floor, Bendoorwell, Kankanady",
        addressLocality: "Mangalore",
        addressRegion: "Karnataka",
        postalCode: "575002",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 12.9141,
        longitude: 74.856,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "500",
        bestRating: "5",
        worstRating: "1",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the starting fare for taxi service in Mangalore?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Taxi fares depend on vehicle type and distance. Sedan cabs are budget-friendly, while SUVs and tempo travellers are priced based on usage.",
          },
        },
        {
          "@type": "Question",
          name: "Do you provide airport taxi service in Mangalore?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we offer 24/7 airport pickup and drop services at Mangalore International Airport with flight tracking to accommodate delays.",
          },
        },
        {
          "@type": "Question",
          name: "Can I book outstation taxi from Mangalore?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we cover Mangalore to Coorg, Bangalore, Udupi, Chikmagalur, Murudeshwar, Gokarna and more. Both one-way and round-trip available.",
          },
        },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <HeroSection />
        <BookingWidget />
        <RouteCards />
        <FleetCards />
        <TrustPillars />
        <WhatWeOffer />
        <AboutCompany />
        <Testimonials />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
