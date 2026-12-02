import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { BookingProvider } from "@/components/layout/BookingModal";
import { brand } from "@/data/brand";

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


export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      "http://localhost:3000"
  ),

  title: {
    default: "OJAS — Ayurveda & Holistic Healing | Mangalore",
    template: "%s | OJAS Ayurveda & Holistic Healing",
  },

  description:
    "Ojas is a centre for Ayurvedic healthcare and holistic healing in Mangalore — traditional Ayurvedic wisdom meets thoughtful, personalised healthcare.",

  applicationName: brand.name,

  keywords: [
    "Ayurveda Mangalore",
    "Ayurvedic clinic Mangalore",
    "Ayurvedic healthcare Mangalore",
    "Panchakarma",
    "Ayurvedic consultation",
    "holistic healing",
    "Ojas Ayurveda",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    siteName: "OJAS — Ayurveda & Holistic Healing",
    title: "OJAS — Essence of Life.",
    description:
      "Healthcare that looks beyond symptoms. Traditional Ayurvedic wisdom meets thoughtful, personalised healthcare.",
    locale: "en_IN",
    url: "/",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "OJAS Ayurveda and Holistic Healing",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "OJAS — Essence of Life.",
    description:
      "Traditional Ayurvedic wisdom meets thoughtful, personalised healthcare.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};


export const viewport: Viewport = {
  themeColor: "#183D2B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${cormorant.variable} ${dmSans.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ivory focus:px-4 focus:py-2 focus:text-forest"
        >
          Skip to content
        </a>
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
