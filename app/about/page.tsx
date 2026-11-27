import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { brand } from "@/data/brand";
import { whatIsOjas, philosophy, personalisedCare, holisticApproach, brandMessage, quote } from "@/data/siteContent";

export const metadata: Metadata = {
  title: "About Ojas",
  description:
    "Ojas represents the essence of all bodily tissues in Ayurveda — vitality, strength, resilience and well-being. Learn about the Ojas philosophy: healthcare that looks beyond symptoms.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Ojas"
        title="A centre for Ayurvedic healthcare and holistic healing"
        // text="Where traditional Ayurvedic wisdom meets thoughtful, personalised healthcare — and people come to understand their health, address their concerns and work towards long-term well-being."
      />

      {/* Introduction + Essence of Life */}
      <Section aria-labelledby="intro-title">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Introduction" title="Essence of Life." id="intro-title" />
            <Reveal stagger={0.12} className="mt-8 space-y-0 text-lg leading-relaxed text-earth/85">
              <p>{brand.positioning}</p>
              <p>{brandMessage}</p>
            </Reveal>
          </div>
          <ImageReveal src="/images/clinical-apothecary.jpg" alt="Brass mortar and pestle with medicinal leaves, herbs, oils and glass cups" className="aspect-[5/4] w-full" priority />
        </Container>
      </Section>

      {/* Meaning of Ojas */}
      <Section tone="cream" aria-labelledby="meaning-title">
        <Container className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="Meaning of Ojas in Ayurveda" title={whatIsOjas.title} id="meaning-title" />
            <div className="mt-10 grid size-44 place-items-center rounded-full bg-forest-grad ring-1 ring-gold/40 shadow-[0_30px_60px_-28px_rgba(15,42,29,0.8)]">
              <Image src={brand.logo.markLight} alt="" width={215} height={318} className="h-24 w-auto" />
            </div>
          </div>
          <div>
            <Reveal stagger={0.12} className="space-y-6 text-[1.1rem] leading-relaxed text-earth/85">
              {whatIsOjas.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <Reveal stagger={0.07} className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {whatIsOjas.traits.map((t) => (
                <div key={t} className="glass-light rounded-2xl px-5 py-5 text-center">
                  <p className="font-display text-2xl text-forest">{t}</p>
                </div>
              ))}
            </Reveal>
            <Reveal className="mt-10 rounded-3xl bg-forest-grad p-8 text-ivory sm:p-10">
              <p className="eyebrow text-gold">Our belief</p>
              <p className="font-display mt-4 text-2xl leading-snug sm:text-3xl">{whatIsOjas.belief}</p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Healthcare beyond symptoms + philosophy */}
      <Section tone="forest" aria-labelledby="beyond-title" className="overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -right-32 top-0 size-[32rem] rounded-full bg-botanical/25 blur-3xl" />
        <Container className="relative">
          <SectionHeading eyebrow="Healthcare beyond symptoms" title={philosophy.lead} id="beyond-title" tone="dark" />
          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
            <Reveal stagger={0.14} className="space-y-6 text-lg leading-relaxed text-ivory/80">
              {philosophy.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <Reveal stagger={0.1} className="grid gap-4 sm:grid-cols-2">
              {philosophy.pillars.map((p) => (
                <div key={p.title} className="glass-dark rounded-2xl p-6">
                  <h3 className="font-display text-2xl text-gold">{p.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ivory/75">{p.text}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Personalised care */}
      <Section aria-labelledby="personal-title">
        <Container>
          <SectionHeading eyebrow="Personalised care" title={personalisedCare.lead} id="personal-title" />
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-earth/80">{personalisedCare.body}</p>
          <Reveal as="ol" stagger={0.1} className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {personalisedCare.steps.map((s) => (
              <li key={s.step} className="glass-light rounded-3xl p-7">
                <span className="font-display text-4xl italic text-gold">{s.step}</span>
                <h3 className="font-display mt-3 text-3xl text-forest">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-earth/80">{s.text}</p>
              </li>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Holistic healing approach */}
      <Section tone="cream" aria-labelledby="holistic-title">
        <Container className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Holistic healing" title={holisticApproach.title} id="holistic-title" />
            <p className="mt-6 text-lg leading-relaxed text-earth/80">{holisticApproach.text}</p>
          </div>
          <Reveal as="ul" stagger={0.1} className="space-y-0">
            {holisticApproach.points.map((p, i) => (
              <li key={p} className="flex items-baseline gap-5 border-t border-forest/15 py-5 last:border-b">
                <span className="font-display text-2xl italic text-gold">0{i + 1}</span>
                <span className="font-display text-2xl leading-snug text-forest">{p}</span>
              </li>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Quote */}
      <section aria-label="Philosophy quote" className="bg-ivory py-24 sm:py-32">
        <Container>
          <figure className="mx-auto max-w-4xl text-center">
            <blockquote className="font-display text-3xl italic leading-[1.25] text-forest sm:text-5xl">“{quote.text}”</blockquote>
            <figcaption className="eyebrow mt-8 text-botanical">{quote.attribution}</figcaption>
          </figure>
        </Container>
      </section>

    </>
  );
}
