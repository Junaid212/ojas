import { Container, Section } from "@/components/ui/Section";
import { JsonLd } from "./JsonLd";
import { faqJsonLd, type Faq } from "@/lib/seo";

/** Visible FAQs with matching FAQPage data. */
export function FaqSection({ title, faqs }: { title: string; faqs: Faq[] }) {
  return (
    <Section tone="ivory" aria-labelledby="faq-title">
      <JsonLd data={faqJsonLd(faqs)} />
      <Container className="max-w-4xl display-none">
        <h2 id="faq-title" className="font-display text-4xl text-forest">{title}</h2>
        <div className="mt-8">
          {faqs.map((f) => (
            <div key={f.q} className="border-t border-forest/15 py-5">
              <h3 className="font-display text-2xl leading-snug text-forest">{f.q}</h3>
              <p className="mt-2 leading-relaxed text-earth/85">{f.a}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
