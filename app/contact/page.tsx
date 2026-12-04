import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { MapPin, Phone, ExternalLink, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/animations/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { contact, mapEmbedUrl, mapLinkUrl, whatsappLink } from "@/data/brand";

export const metadata: Metadata = pageMetadata({
  title: "Contact OJAS Ayurveda Clinic in Mangalore",
  description: "Book a consultation at OJAS Ayurveda clinic, Kankanady Bypass Road, Mangalore. Call +91 9740656699, message on WhatsApp or send an enquiry.",
  path: "/contact",
});

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="block size-7" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export default function ContactPage() {
  const cards = [
    { icon: Phone, label: "Call us", value: contact.phoneDisplay, href: contact.phoneHref },
    { icon: WhatsAppIcon, highlight: true, label: "WhatsApp", value: "Message the clinic", href: whatsappLink("Hello Ojas, I would like to book a consultation."), external: true },
    { icon: InstagramIcon, label: "Instagram", value: `@${contact.instagramHandle}`, href: contact.instagramUrl, external: true },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact our Ayurveda clinic in Mangalore"
        crumbs={[{ name: "Contact", path: "/contact" }]}
        title="Your Journey to Better Health Begins Here"
        // text="Understand your health, talk through your concerns and learn which care is appropriate for you."
      />

      <Section className="!pb-12">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <Reveal stagger={0.1} className="space-y-4">
            {cards.map(({ icon: Icon, label, value, href, external, highlight }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={cn(
                  "group flex min-h-20 items-center gap-5 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5",
                  highlight
                    ? "bg-[linear-gradient(110deg,#A9B584,#5d6a3d)] shadow-[0_22px_44px_-20px_rgba(31,168,85,0.65)]"
                    : "glass-light hover:shadow-[0_24px_44px_-24px_rgba(24,61,43,0.55)]",
                )}
              >
                <span className={cn("grid shrink-0 place-items-center rounded-xl", highlight ? "bg-brand-green text-gold" : "bg-brand-green text-gold")} style={{ width: 52, height: 52 }}>
                  <Icon className="size-6" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn("eyebrow block text-[0.64rem]", highlight ? "text-[#f3e3ba]" : "text-botanical")}>{label}</span>
                  <span className={cn("mt-1 block break-words text-[1.05rem] leading-relaxed sm:text-lg", highlight ? "font-semibold text-ivory" : "font-medium text-forest")}>{value}</span>
                </span>
                {highlight && (
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-ivory text-forest transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowUpRight className="size-4" />
                  </span>
                )}
              </a>
            ))}
            <address className="glass-light flex items-start gap-5 rounded-2xl p-5 not-italic">
              <span className="grid shrink-0 place-items-center rounded-xl bg-brand-green text-gold" style={{ width: 52, height: 52 }}>
                <MapPin className="size-6" aria-hidden />
              </span>
              <span>
                <span className="eyebrow block text-[0.64rem] text-botanical">Visit</span>
                <span className="mt-1 block break-words text-[1.05rem] font-medium leading-relaxed text-forest sm:text-lg">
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
