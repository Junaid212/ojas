import type { Metadata } from "next";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { ServicesDirectory } from "@/components/services/ServicesDirectory";
import { disclaimers } from "@/data/siteContent";
import { therapies } from "@/data/therapies";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedLinks } from "@/components/seo/FaqSection";

export const metadata: Metadata = pageMetadata({
  title: "Ayurveda & Panchakarma Treatments in Mangalore | OJAS",
  description: "Ayurvedic therapies at OJAS, Mangalore: Panchakarma, Shirodhara, Abhyangam, Kizhi, Basti, cupping and acupuncture, with durations and fees.",
  path: "/services",
});

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "OJAS therapies",
    itemListElement: therapies.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: absoluteUrl(`/services/${t.slug}`) })),
  };
  return (
    <>
      <noscript>
        <style>{`[data-motion-li]{opacity:1 !important;transform:none !important}`}</style>
      </noscript>
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="Ayurvedic treatments in Mangalore"
        crumbs={[{ name: "Services", path: "/services" }]}
        title="Ayurvedic therapies, advised with care"
        // text="Traditional therapies are one part of care at Ojas — recommended after a consultation, alongside diet and lifestyle guidance, and shaped around your individual needs."
      />
      <Section className="!pt-6">
        <Container>
          <div className="mb-10 rounded-2xl border border-gold/40 bg-cream/70 p-5 text-sm leading-relaxed text-earth/80 sm:p-6">
            <strong className="font-semibold text-forest">Please note.</strong> {disclaimers.therapies}
          </div>
          <ServicesDirectory />
          <RelatedLinks
            links={[
              { href: "/services/panchakarma", label: "Panchakarma treatment in Mangalore" },
              { href: "/services/ayurvedic-consultation", label: "Ayurvedic doctor consultation in Mangalore" },
              { href: "/contact", label: "Contact our Mangalore clinic" },
            ]}
          />
        </Container>
      </Section>
    </>
  );
}
