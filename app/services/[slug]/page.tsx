import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ArrowLeft } from "lucide-react";
import { getTherapy, therapies, therapyCategories } from "@/data/therapies";
import { disclaimers } from "@/data/siteContent";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { TherapyCard } from "@/components/services/TherapyCard";
import { formatINR } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/seo/FaqSection";
import { therapyExtras } from "@/data/therapyExtras";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

const eyebrows = {
  "Ayurvedic therapies": "Ayurvedic therapy",
  "Other therapies": "Supportive therapy",
  "Treatment combinations": "Therapy combination",
} as const;

export function generateStaticParams() {
  return therapies.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTherapy(slug);
  if (!t) return {};
  const facts = t.options.length ? ` ${t.durationLabel}, ${t.priceLabel}.` : "";
  return pageMetadata({
    title: `${t.name} in Mangalore | OJAS Ayurveda`,
    description: `${t.name} at OJAS Ayurveda clinic, Mangalore.${facts} Advised after an individual consultation.`,
    path: `/services/${t.slug}`,
    image: t.image,
  });
}

export default async function TherapyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTherapy(slug);
  if (!t) notFound();
  const cat = therapyCategories.find((c) => c.id === t.category);
  const extra = therapyExtras[t.slug];
  const related = therapies.filter((x) => x.category === t.category && x.slug !== t.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: t.name,
          description: t.procedure,
          path: `/services/${t.slug}`,
          prices: t.options,
        })}
      />
      <PageHero
        eyebrow={`${eyebrows[cat?.group ?? "Ayurvedic therapies"]} in Mangalore`}
        title={t.name}
        text={cat?.title}
        crumbs={[{ name: "Services", path: "/services" }, { name: t.name, path: `/services/${t.slug}` }]}
      >
        <Link href="/services" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ivory/80 hover:text-gold">
          <ArrowLeft className="size-4" aria-hidden /> All therapies
        </Link>
      </PageHero>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ImageReveal src={t.image} alt={`${t.imageAlt}, OJAS Mangalore`} className="aspect-[4/5] w-full" priority sizes="(min-width: 1024px) 45vw, 92vw" />
          </div>

          <div>
            {t.includes && (
              <p className="mb-8 rounded-2xl bg-forest px-6 py-4 text-ivory">
                <span className="eyebrow text-gold">Includes</span>
                <span className="font-display mt-1 block text-2xl">{t.includes}</span>
              </p>
            )}
            <Reveal stagger={0.1} className="space-y-9">
              <div>
                <h2 className="eyebrow text-gold">Procedure</h2>
                <p className="mt-3 text-lg leading-relaxed text-earth/90">{t.procedure}</p>
              </div>
              <div>
                <h2 className="eyebrow text-gold">Listed benefits</h2>
                <p className="mt-3 text-lg leading-relaxed text-earth/90">{t.benefits}</p>
              </div>
              {t.indications && (
                <div>
                  <h2 className="eyebrow text-gold">Traditionally used as supportive care in</h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {t.indications.map((i) => (
                      <li key={i} className="rounded-full bg-forest/[0.07] px-3.5 py-1.5 text-sm font-medium text-forest">{i}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h2 className="eyebrow text-gold">Duration &amp; fee</h2>
                {t.options.length ? (
                  <table className="mt-3 w-full overflow-hidden rounded-2xl border border-forest/10 text-left">
                    <thead className="bg-forest text-ivory">
                      <tr>
                        <th className="px-5 py-3 text-sm font-medium"><span className="inline-flex items-center gap-2"><Clock className="size-4" aria-hidden /> Duration</span></th>
                        <th className="px-5 py-3 text-sm font-medium">Fee</th>
                      </tr>
                    </thead>
                    <tbody className="bg-cream/50">
                      {t.options.map((o) => (
                        <tr key={o.duration} className="border-t border-forest/10">
                          <td className="px-5 py-3.5 font-medium text-forest">{o.duration}</td>
                          <td className="px-5 py-3.5 font-medium text-forest">
                            {formatINR(o.price)}
                            {t.priceNote && <span className="ml-2 text-sm font-normal text-earth/70">{t.priceNote}</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="mt-3 text-earth/80">Please see Fire Cupping and Full Body Hijama for listed durations and fees, or enquire.</p>
                )}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href={`/contact?therapy=${t.slug}`} variant="forest">Enquire / Book a Consultation</Button>
                <Button href="/clinical-care" variant="ghost-dark" arrow={false}>About clinical care</Button>
              </div>
              <p className="text-sm text-earth/65">{disclaimers.therapies}</p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {extra && <FaqSection title={`${t.name}: common questions`} faqs={extra.faqs} related={extra.related} />}

      {related.length > 0 && (
        <Section tone="cream" aria-labelledby="related-title">
          <Container>
            <h2 id="related-title" className="font-display text-4xl text-forest">More in {cat?.title}</h2>
            <ul className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <TherapyCard therapy={r} index={therapies.indexOf(r)} compact />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

    </>
  );
}
