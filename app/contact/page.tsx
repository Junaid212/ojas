import type { Metadata } from "next";
import { Suspense } from "react";
import { MapPin, Phone, MessageCircle, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/animations/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { contact, mapEmbedUrl, mapLinkUrl, whatsappLink } from "@/data/brand";

export const metadata: Metadata = {
  title: "Contact & Book a Consultation",
  description:
    "Book a consultation at Ojas — Ayurveda & Holistic Healing, Kankanady Gate Building, Kankanady Bypass Road, Mangalore. Call +91 9740656699, WhatsApp or send an enquiry.",
  alternates: { canonical: "/contact" },
};

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "OJAS — Ayurveda & Holistic Healing",
    telephone: contact.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "#7/21, 3rd Floor, Kankanady Gate Building, Kankanady Bypass Road",
      addressLocality: "Mangalore",
      postalCode: "575002",
      addressCountry: "IN",
    },
    sameAs: [contact.instagramUrl],
  };

  const cards = [
    { icon: Phone, label: "Call us", value: contact.phoneDisplay, href: contact.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", value: "Message the clinic", href: whatsappLink("Hello Ojas, I would like to book a consultation."), external: true },
    { icon: InstagramIcon, label: "Instagram", value: `@${contact.instagramHandle}`, href: contact.instagramUrl, external: true },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Contact"
        title="Book a consultation"
        text="Understand your health, talk through your concerns and learn which care is appropriate for you."
      />

      <Section className="!pb-12">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal stagger={0.1} className="space-y-4">
            {cards.map(({ icon: Icon, label, value, href, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="glass-light group flex min-h-20 items-center gap-5 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_44px_-24px_rgba(24,61,43,0.55)]"
              >
                <span className="grid size-13 shrink-0 place-items-center rounded-xl bg-forest text-gold" style={{ width: 52, height: 52 }}>
                  <Icon className="size-6" />
                </span>
                <span>
                  <span className="eyebrow block text-[0.64rem] text-botanical">{label}</span>
                  <span className="font-display text-2xl text-forest">{value}</span>
                </span>
              </a>
            ))}
            <address className="glass-light flex items-start gap-5 rounded-2xl p-5 not-italic">
              <span className="grid shrink-0 place-items-center rounded-xl bg-forest text-gold" style={{ width: 52, height: 52 }}>
                <MapPin className="size-6" aria-hidden />
              </span>
              <span>
                <span className="eyebrow block text-[0.64rem] text-botanical">Visit</span>
                <span className="font-display mt-0.5 block text-2xl leading-snug text-forest">
                  {contact.addressLines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </span>
                <a href={mapLinkUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-botanical hover:text-forest">
                  Open in Google Maps <ExternalLink className="size-4" aria-hidden />
                </a>
              </span>
            </address>
          </Reveal>

          <Suspense fallback={<div className="glass-light min-h-[32rem] rounded-3xl" aria-busy />}>
            <ContactForm />
          </Suspense>
        </Container>
      </Section>

      <Section tone="ivory" className="!pt-6 !pb-20 sm:!pb-28" aria-label="Location map">
        <Container>
          <div className="overflow-hidden rounded-3xl border border-forest/10 shadow-[0_30px_60px_-34px_rgba(24,61,43,0.6)]">
            <iframe
              title="Map showing Ojas — Kankanady Gate Building, Kankanady Bypass Road, Mangalore"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[22rem] w-full border-0 sm:h-[28rem]"
              allowFullScreen
            />
          </div>
          <p className="mt-4 text-sm text-earth/60">Map is located from the printed address. {contact.addressOneLine}</p>
        </Container>
      </Section>
    </>
  );
}
