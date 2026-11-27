import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { ServicesDirectory } from "@/components/services/ServicesDirectory";
import { disclaimers } from "@/data/siteContent";
import { therapies } from "@/data/therapies";

export const metadata: Metadata = {
  title: "Services — Ayurvedic Therapies",
  description:
    "Ayurvedic therapies at Ojas, Mangalore: Shirodhara, Kizhi, Kati Basti, Abhyangam, Netra Seka, Nasya, Virechana, plus cupping, Hijama and acupuncture — with procedures, listed benefits, durations and fees.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Ojas therapies",
    itemListElement: therapies.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name })),
  };
  return (
    <>
      <noscript>
        <style>{`[data-motion-li]{opacity:1 !important;transform:none !important}`}</style>
      </noscript>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Services"
        title="Ayurvedic therapies, advised with care"
        // text="Traditional therapies are one part of care at Ojas — recommended after a consultation, alongside diet and lifestyle guidance, and shaped around your individual needs."
      />
      <Section className="!pt-6">
        <Container>
          <div className="mb-10 rounded-2xl border border-gold/40 bg-cream/70 p-5 text-sm leading-relaxed text-earth/80 sm:p-6">
            <strong className="font-semibold text-forest">Please note.</strong> {disclaimers.therapies}
          </div>
          <ServicesDirectory />
        </Container>
      </Section>
    </>
  );
}
