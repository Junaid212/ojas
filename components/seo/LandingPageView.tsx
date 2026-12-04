import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { TherapyCard } from "@/components/services/TherapyCard";
import { FaqSection } from "./FaqSection";
import { JsonLd } from "./JsonLd";
import { getTherapy, therapies, type Therapy } from "@/data/therapies";
import { disclaimers } from "@/data/siteContent";
import type { LandingPage } from "@/data/landingPages";
import { serviceJsonLd } from "@/lib/seo";

export function LandingPageView({ page }: { page: LandingPage }) {
  const related = page.therapySlugs.map(getTherapy).filter((t): t is Therapy => Boolean(t));
  return (
    <>
      <JsonLd data={serviceJsonLd({ name: page.crumb, description: page.description, path: page.path })} />
      <PageHero eyebrow={page.eyebrow} title={page.heading} crumbs={[page.parent, { name: page.crumb, path: page.path }]}>
        <Button href="/contact" variant="gold">Book a Consultation</Button>
      </PageHero>

      <Section>
        <Container className="max-w-4xl space-y-12">
          {page.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-display text-4xl text-forest">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p} className="mt-4 text-lg leading-relaxed text-earth/85">{p}</p>
              ))}
              {s.list && (
                <ul className="mt-4 space-y-2.5">
                  {s.list.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-earth/85">
                      <span aria-hidden className="mt-3 block h-px w-5 shrink-0 bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <p className="text-sm text-earth/65">{disclaimers.concerns}</p>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section tone="cream" aria-labelledby="related-therapies">
          <Container>
            <h2 id="related-therapies" className="font-display text-4xl text-forest">Related therapies</h2>
            <ul className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
              {related.map((t) => (
                <li key={t.slug}>
                  <TherapyCard therapy={t} index={therapies.indexOf(t)} compact />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      <FaqSection title="Common questions" faqs={page.faqs} related={page.related} />
    </>
  );
}
