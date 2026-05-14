import type { Metadata } from "next";
import "./globals.css";
import WhatsAppButton from "@/components/layout/WhatsAppButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://mangaloretravelscorporation.com"),
  title: {
    default: "Taxi Service in Mangalore | Mangalore Travels Corporation",
    template: "%s | Mangalore Travels Corporation",
  },
  description:
    "Book reliable cab service in Mangalore. Airport transfers, outstation trips, local taxi — safe, affordable rides 24/7. Trusted since 2010.",
  openGraph: {
    siteName: "Mangalore Travels Corporation",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton+SC&family=Fustat:wght@300;400;500;600;700&family=Montserrat:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600&family=Poppins:wght@400;500;600&family=Urbanist:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
