import Link from "next/link";
import Image from "next/image";

const QUICK_LINKS = [
  { label: "Service", href: "/#services" },
  { label: "Book Online", href: "/#book" },
  { label: "Car Rental", href: "/fleet" },
  { label: "Outstation Taxi Service", href: "/mangalore-to-coorg-cab" },
  { label: "Updates", href: "/blog" },
  { label: "Terms and Conditions", href: "/terms" },
];

const SERVICE_LINKS = [
  { label: "Tour Plan", href: "/#services" },
  { label: "Coorg", href: "/mangalore-to-coorg-cab" },
  { label: "Chikmagalur", href: "/mangalore-to-chikmagalur-cab" },
  { label: "Temple Tour & Trip", href: "/mangalore-to-dharmasthala-cab" },
  { label: "Outstation Taxi Service", href: "/mangalore-to-bangalore-cab" },
  { label: "Mangalore Airport Taxi", href: "/mangalore-airport-transfer" },
  { label: "Wedding Car in Mangalore", href: "/wedding" },
  { label: "Luxury Cabs", href: "/fleet" },
];

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 pt-16 pb-8 lg:px-[60px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          {/* Brand column */}
          <div className="flex flex-col gap-6">
            <Image
              src="/images/logo-white.png"
              alt="Mangalore Travels Corporation"
              width={279}
              height={93}
              className="h-16 w-auto object-contain"
            />
            <p className="font-body text-[15px] leading-relaxed text-gray-300 max-w-xs">
              Trusted taxi service in Mangalore since 2010. Safe, affordable,
              and on-time rides across Mangalore and beyond.
            </p>
            <div className="flex gap-4 mt-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-700 text-gray-400 hover:border-primary hover:text-primary transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-col gap-5">
            <h3 className="font-body text-[18px] font-semibold capitalize">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2 font-body text-[16px] font-normal text-gray-300">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-primary transition-colors capitalize"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-5">
            <h3 className="font-body text-[18px] font-semibold capitalize">
              Service
            </h3>
            <ul className="flex flex-col gap-2 font-body text-[16px] font-normal text-gray-300">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-primary transition-colors capitalize"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div className="flex flex-col gap-5">
            <h3 className="font-body text-[18px] font-semibold capitalize">
              Location
            </h3>
            <address className="not-italic font-body text-[16px] leading-[1.8] text-gray-300">
              Presidency Zone-1, Third Floor,
              <br />
              Bendoorwell, Kankanady,
              <br />
              Mangalore 575002
            </address>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-gray-800" />

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between font-secondary text-[16px] text-gray-300">
          <p className="lowercase">© 2026 — Copyright</p>
          <a
            href="mailto:Info@mangaloretravelscorporation.com"
            className="flex items-center gap-2 hover:text-primary transition-colors lowercase"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-5 h-5 shrink-0"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 7L2 7" />
            </svg>
            Info@mangaloretravelscorporation.com
          </a>
          <a
            href="tel:+919880797829"
            className="flex items-center gap-2 hover:text-primary transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-5 h-5 shrink-0"
            >
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.7A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.15a16 16 0 006.94 6.94l1.52-1.52a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            +91 98807 97829
          </a>
        </div>

        <div className="mt-4 border-t border-gray-800" />
      </div>

      {/* Large brand text */}
      <p
        className="select-none overflow-hidden text-[clamp(60px,10vw,144px)] font-body font-bold tracking-[-0.04em] uppercase text-gray-900 leading-none px-0 whitespace-nowrap"
        aria-hidden="true"
      >
        MANGALORE&nbsp;&nbsp;tRAVELS
      </p>
    </footer>
  );
}
