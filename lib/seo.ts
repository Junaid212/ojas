import type { Metadata } from "next";
import { business } from "@/data/business";
import { contact, mapLinkUrl } from "@/data/brand";

export const SITE_URL = business.siteUrl;
export const OG_IMAGE = "/og-image.jpg";
export const CLINIC_ID = `${SITE_URL}/#clinic`;

export const absoluteUrl = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

/** Complete per-page metadata. Next merges metadata shallowly, so openGraph and twitter are always given in full. */
export function pageMetadata({
  title,
  description,
  path,
  image = OG_IMAGE,
  index = true,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  index?: boolean;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: business.name, locale: "en_IN", url: path, title, description, images: [{ url: image }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}

export const clinicJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "MedicalBusiness", // a subtype of LocalBusiness
  "@id": CLINIC_ID,
  name: business.name,
  url: SITE_URL,
  image: absoluteUrl(OG_IMAGE),
  logo: absoluteUrl("/logo/logo.png"),
  telephone: contact.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: "#7/21, 3rd Floor, Kankanady Gate Building, Kankanady Bypass Road",
    addressLocality: "Mangalore",
    addressRegion: "Karnataka",
    postalCode: "575002",
    addressCountry: "IN",
  },
  hasMap: mapLinkUrl,
  areaServed: business.areaServed.map((name) => ({ "@type": "City", name })),
  sameAs: [contact.instagramUrl, contact.facebookUrl, business.googleBusinessUrl].filter(Boolean),
  ...(business.geo && { geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng } }),
  ...(business.openingHours.length && {
    openingHoursSpecification: business.openingHours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
  }),
});

export const serviceJsonLd = ({ name, description, path, prices = [] }: { name: string; description: string; path: string; prices?: { duration: string; price: number }[] }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  serviceType: name,
  description,
  url: absoluteUrl(path),
  provider: { "@id": CLINIC_ID },
  areaServed: business.areaServed.map((n) => ({ "@type": "City", name: n })),
  ...(prices.length && {
    offers: prices.map((p) => ({ "@type": "Offer", name: `${name}, ${p.duration}`, price: p.price, priceCurrency: "INR" })),
  }),
});

export interface Faq {
  q: string;
  a: string;
}

export const faqJsonLd = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export interface Crumb {
  name: string;
  path: string;
}

export const breadcrumbJsonLd = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
});
