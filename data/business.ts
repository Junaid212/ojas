/**
 * Facts used for SEO (metadata and structured data). Name, address and phone come from data/brand.ts so they
 * stay identical everywhere. Anything left empty is simply omitted from the markup — never fill in guesses.
 */
export const business = {
  /** TODO: confirm whether the live domain uses "www". */
  siteUrl: "https://ojasayurveda.com",
  name: "OJAS - Ayurveda & Holistic Healing",
  areaServed: ["Mangalore"],

  /** TODO: opening hours, e.g. { days: ["Monday", "Tuesday"], opens: "09:00", closes: "18:00" } */
  openingHours: [] as { days: string[]; opens: string; closes: string }[],

  /** TODO: map coordinates from the Google Business Profile, e.g. { lat: 12.0, lng: 74.0 } */
  geo: null as { lat: number; lng: number } | null,

  /** TODO: Google Business Profile link. */
  googleBusinessUrl: "",

  /** TODO: Google Search Console verification code (only the content="…" value). */
  googleSiteVerification: "",
};
