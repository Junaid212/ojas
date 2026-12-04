import Link from "next/link";
import { Container, Section } from "@/components/ui/Section";
import { JsonLd } from "./JsonLd";
import { faqJsonLd, type Faq } from "@/lib/seo";

/** Visible FAQs (with matching FAQPage data) followed by descriptive links to related pages. */
export function FaqSection({ title, faqs, related }: { title: string; faqs: Faq[]; related: { href: string; label: string }[] }) {
  return (
    <Section tone="ivory" aria-labelledby="faq-title">
      <JsonLd data={faqJsonLd(faqs)} />
      <Container className="max-w-4xl">
        <h2 id="faq-title" className="font-display text-4xl text-forest">{title}</h2>
        <div className="mt-8">
          {faqs.map((f) => (
            <div key={f.q} className="border-t border-forest/15 py-5">
              <h3 className="font-display text-2xl leading-snug text-forest">{f.q}</h3>
              <p className="mt-2 leading-relaxed text-earth/85">{f.a}</p>
            </div>
          ))}
        </div>
        <RelatedLinks links={related} />
      </Container>
    </Section>
  );
}

export function RelatedLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <ul className="mt-8 flex flex-wrap gap-3">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="inline-flex min-h-11 items-center rounded-full border border-forest/25 px-5 text-sm font-medium text-forest transition-colors hover:bg-forest hover:text-ivory">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
