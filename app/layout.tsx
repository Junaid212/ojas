import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { BookingProvider } from "@/components/layout/BookingModal";
import { brand } from "@/data/brand";
import { business } from "@/data/business";
import { JsonLd } from "@/components/seo/JsonLd";
import { clinicJsonLd, OG_IMAGE, SITE_URL } from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});


// Canonical, openGraph.url and per-page titles live in each page (see lib/seo.ts), so nothing here is wrongly inherited.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Ayurveda Clinic in Mangalore | OJAS Holistic Healing",
    template: "%s | OJAS Ayurveda",
  },

  description:
    "OJAS is an Ayurveda and holistic healing centre in Mangalore, bringing traditional Ayurvedic wisdom to thoughtful, personalised healthcare.",

  applicationName: brand.name,

  keywords: [
    "Ayurveda Mangalore",
    "Ayurvedic clinic in Mangalore",
    "Ayurvedic healthcare Mangalore",
    "Panchakarma",
    "Ayurvedic consultation",
    "holistic healing",
    "Ojas Ayurveda",
    "Ayurveda treatment in Mangalore",
    "Ayurveda doctor in Mangalore",
    "Ayurvedic centre in Mangalore"
  ],

  openGraph: {
    type: "website",
    siteName: business.name,
    locale: "en_IN",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "OJAS Ayurveda and Holistic Healing, Mangalore" }],
  },

  twitter: { card: "summary_large_image", images: [OG_IMAGE] },

  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },

  ...(business.googleSiteVerification && { verification: { google: business.googleSiteVerification } }),
};


export const viewport: Viewport = {
  themeColor: "#183D2B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${cormorant.variable} ${dmSans.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ivory focus:px-4 focus:py-2 focus:text-forest"
        >
          Skip to content
        </a>
        <JsonLd data={clinicJsonLd()} />
        <MotionProvider>
          <BookingProvider>
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
            <WhatsAppFloat />
          </BookingProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
