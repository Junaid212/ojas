import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { ClinicalIcon } from "@/components/clinical-care/ClinicalIcon";
import { ConcernsExplorer } from "@/components/home/ConcernsExplorer";
import { Button } from "@/components/ui/Button";
import { clinicalServices, assessmentFactors } from "@/data/clinicalCare";
import { landingPages } from "@/data/landingPages";
import { RelatedLinks } from "@/components/seo/FaqSection";

export const metadata: Metadata = pageMetadata({
  title: "Ayurvedic Clinical Care & Diet Programs, Mangalore",
  description: "Clinical care at OJAS, Mangalore: Ayurvedic consultation, diet and lifestyle guidance, immunity, detox and weight management programmes.",
  path: "/clinical-care",
});

export default function ClinicalCarePage() {
  return (
    <>
      <PageHero
        eyebrow="Ayurvedic clinical care in Mangalore"
        crumbs={[{ name: "Clinical Care", path: "/clinical-care" }]}
        title="Healthcare that looks beyond symptoms"
        // text="Care at Ojas begins with understanding the person as a whole — then recommending what is appropriate, and guiding you towards a healthier way of living."
      >
        <Button href="/contact" variant="gold">Book a Consultation</Button>
      </PageHero>

      {/* Individual assessment */}
      <Section aria-labelledby="assessment-title">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Individual assessment"
              title="Every individual is different"
              id="assessment-title"
              text="Our approach begins with understanding the person as a whole. A consultation looks at five things before anything is recommended."
            />
            <ImageReveal
              src="/images/clinical-apothecary.jpg"
              alt="Brass mortar and pestle with medicinal leaves, herbs and oils"
              className="mt-10 hidden aspect-[4/3] w-full lg:block"
            />
          </div>
          <Reveal as="ol" stagger={0.1} className="space-y-3">
            {assessmentFactors.map((f, i) => (
              <li key={f.title} className="glass-light flex items-center gap-6 rounded-2xl p-6">
                <span className="font-display text-4xl italic text-gold">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-[1.7rem] leading-tight text-forest">{f.title}</h3>
                  <p className="mt-1 text-earth/75">{f.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Services */}
      <Section tone="forest" aria-labelledby="services-title" className="isolate overflow-x-clip">
        {/* background photo — pinned on tablet/desktop, two static copies on phones (nothing pinned, so no jitter) */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
          <div className="absolute inset-x-0 top-0 aspect-[1400/1318] bg-[url('/images/cover/thrp-bg-m.webp')] bg-cover bg-top [mask-image:linear-gradient(to_bottom,black_65%,transparent)] md:hidden" />
          <div className="absolute inset-x-0 bottom-0 aspect-[1400/1318] bg-[url('/images/cover/thrp-bg-m.webp')] bg-cover bg-bottom [mask-image:linear-gradient(to_top,black_65%,transparent)] md:hidden" />
          <div className="sticky top-0 hidden h-[100svh] bg-[url('/images/cover/thrp-bg.webp')] bg-cover bg-center bg-no-repeat md:block" />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(15,42,29,0.55),rgba(24,61,43,0.45))]" />
        <Container className="relative">
          <SectionHeading eyebrow="Clinical care services" title="Six ways we support your health" id="services-title" tone="dark" />
          <ul className="mt-14 space-y-5">
            {clinicalServices.map((s, i) => (
              <li key={s.slug} id={s.slug} className="scroll-mt-28">
                <Reveal className="glass-dark grid gap-6 rounded-3xl p-7 sm:p-10 lg:grid-cols-[auto_1fr_1fr] lg:items-center lg:gap-12">
                  <div className="flex items-center gap-5 lg:block">
                    <span className="grid size-16 place-items-center rounded-2xl border border-ivory/30 bg-gradient-to-br from-ivory/25 to-ivory/5 text-gold shadow-[0_10px_30px_-12px_rgba(8,24,16,0.7),inset_0_1px_0_rgba(245,241,230,0.35)] backdrop-blur-md">
                      <ClinicalIcon name={s.icon} className="size-8" />
                    </span>
                    <span className="font-display text-5xl italic text-ivory/30 lg:mt-4 lg:block">0{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="font-display text-3xl text-ivory sm:text-4xl">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-ivory/75">{s.summary}</p>
                  </div>
                  <ul className="space-y-2.5">
                    {s.covers.map((c) => (
                      <li key={c} className="flex items-start gap-3 text-ivory/85">
                        <span aria-hidden className="mt-2.5 block h-px w-5 shrink-0 bg-gold" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Button href="/contact" variant="gold">Start with a consultation</Button>
          </div>
        </Container>
      </Section>

      {/* Health concerns */}
      <Section id="health-concerns" aria-labelledby="concerns-title">
        <Container>
          <SectionHeading
            eyebrow="Health concerns"
            title="Concerns we care for"
            id="concerns-title"
            text="Select a concern to see how care begins. Every plan is individual."
          />
          <div className="mt-12">
            <ConcernsExplorer />
          </div>
          <RelatedLinks links={landingPages.filter((p) => p.slug !== "panchakarma").map((p) => ({ href: p.path, label: p.eyebrow }))} />
        </Container>
      </Section>

    </>
  );
}
