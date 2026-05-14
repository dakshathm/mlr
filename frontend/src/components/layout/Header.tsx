"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Taxi Service in Mangalore", href: "/#services" },
  { label: "Our Service", href: "/#fleet" },
  { label: "Contact Us", href: "/contact" },
  { label: "Self Drive Cars", href: "/fleet" },
];

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919880797829";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const bookNowHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi, I'd like to book a cab with Mangalore Travels Corporation."
  )}`;

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <nav
        className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 lg:px-[60px]"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo.png"
            alt="Mangalore Travels Corporation"
            width={189}
            height={63}
            className="h-12 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 lg:flex font-nav text-[17px] font-normal capitalize">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-black hover:text-primary transition-colors duration-150"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Book Now CTA */}
        <a
          href={bookNowHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:flex items-center justify-center rounded-[10px] bg-primary-dark px-6 py-3 font-nav text-[16px] font-medium uppercase text-white transition-colors hover:bg-primary min-h-[44px]"
        >
          Book Now
        </a>

        {/* Mobile hamburger */}
        <button
          className="flex h-11 w-11 items-center justify-center rounded-md lg:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span className="sr-only">{menuOpen ? "Close" : "Open"} menu</span>
          <div className="flex flex-col gap-1.5">
            <span
              className={`block h-0.5 w-6 bg-black transition-transform duration-200 ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 bg-black transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 bg-black transition-transform duration-200 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-6 pb-6 lg:hidden">
          <ul className="flex flex-col gap-4 pt-4 font-nav text-[17px]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-1 text-black hover:text-primary"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={bookNowHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center rounded-[10px] bg-primary-dark px-6 py-3 font-medium uppercase text-white min-h-[44px]"
            onClick={() => setMenuOpen(false)}
          >
            Book Now
          </a>
        </div>
      )}
    </header>
  );
}
