import { getTherapy } from "./therapies";
import { contact } from "./brand";
import type { Faq } from "@/lib/seo";

/**
 * Extra content for the therapy pages that are search targets (instead of creating competing duplicate pages).
 * The answers use only facts already on the site.
 * TODO (doctor review): add fuller copy for each — what happens in a session, preparation, aftercare,
 * and who should not have the therapy.
 */
const faqsFor = (slug: string, label: string): Faq[] => {
  const t = getTherapy(slug)!;
  return [
    { q: `How long does ${label} take?`, a: `${label} at OJAS is listed at ${t.durationLabel}.` },
    { q: `What is the fee for ${label} in Mangalore?`, a: `The listed fee is ${t.priceLabel} for ${t.durationLabel}. Please confirm the current fee when you book.` },
    { q: `Do I need a consultation before ${label}?`, a: "Yes. Therapies are recommended after a consultation, based on your health history and individual needs." },
    { q: "Where is the clinic?", a: `${contact.addressOneLine}. Call ${contact.phoneDisplay} to book.` },
  ];
};

export const therapyExtras: Record<string, { faqs: Faq[]; related: { href: string; label: string }[] }> = {
  shirodhara: {
    faqs: faqsFor("shirodhara", "Shirodhara"),
    related: [
      { href: "/conditions/stress-insomnia", label: "Ayurvedic support for stress and sleep concerns" },
      { href: "/services/ayurvedic-consultation", label: "Ayurvedic doctor consultation in Mangalore" },
    ],
  },
  "abhyangam-sweda": {
    faqs: faqsFor("abhyangam-sweda", "Abhyangam with Sweda"),
    related: [
      { href: "/conditions/back-pain", label: "Ayurvedic care for back pain" },
      { href: "/services/panchakarma", label: "Panchakarma treatment in Mangalore" },
    ],
  },
};
