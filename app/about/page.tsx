import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { brand } from "@/data/brand";
import { whatIsOjas, philosophy, personalisedCare, holisticApproach, brandMessage, quote } from "@/data/siteContent";
import { ApproachSteps } from "@/components/home/ApproachSteps";

export const metadata: Metadata = pageMetadata({
  title: "About OJAS | Holistic Healing Centre in Mangalore",
  description: "About OJAS, a holistic healing and Ayurveda centre in Mangalore: our meaning, philosophy and personalised approach that looks beyond symptoms.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About our Ayurveda centre in Mangalore"
        crumbs={[{ name: "About", path: "/about" }]}
        title="Rooted in Ayurveda, Committed to Holistic Healing"
        // text="Where traditional Ayurvedic wisdom meets thoughtful, personalised healthcare — and people come to understand their health, address their concerns and work towards long-term well-being."
      />

      {/* Introduction + Essence of Life */}
      <Section aria-labelledby="intro-title">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Introduction" title="A Holistic Approach to Better Health" id="intro-title" />
            <Reveal stagger={0.12} className="mt-8 space-y-0 text-lg leading-relaxed text-earth/85">
              <p>{brand.positioning}</p>
              <p>{brandMessage}</p>
            </Reveal>
          </div>
          <ImageReveal src="/images/clinical-apothecary.jpg" alt="Brass mortar and pestle with medicinal leaves, herbs and oils used in Ayurveda, OJAS Mangalore" className="aspect-[5/4] w-full" priority />
        </Container>
      </Section>

      {/* Meaning of Ojas */}
      {/* <Section tone="cream" aria-labelledby="meaning-title">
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
      </Section> */}

      {/* Healthcare beyond symptoms + philosophy */}
      {/* <Section tone="forest" aria-labelledby="beyond-title" className="overflow-hidden">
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
      </Section> */}

      {/* Personalised care */}
      {/* <Section aria-labelledby="personal-title">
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
      </Section> */}
      <ApproachSteps />

      {/* Holistic healing approach */}
      <Section tone="cream" aria-labelledby="holistic-title" className="overflow-hidden !py-14 sm:!py-20">
        {/* drifting leaves (decorative) */}
        {[
          { c: "-left-3 -top-3 w-14 -rotate-[35deg] opacity-70 sm:left-2 sm:w-20", s: "betel", b: "" },
          { c: "right-[4%] -top-3 w-14 rotate-[28deg] sm:w-20", s: "neem", b: "" },
          { c: "left-[40%] top-[30%] hidden w-10 rotate-[160deg] opacity-40 blur-[3px] lg:block", s: "tulsi", b: "" },
          { c: "right-[2%] bottom-[6%] w-16 rotate-[24deg] opacity-80 sm:w-24", s: "moringa", b: "" },
          { c: "left-[34%] -bottom-4 w-12 -rotate-[28deg] opacity-70 sm:w-16", s: "bay", b: "" },
        ].map((l) => (
          <Image key={l.s} aria-hidden src={`/leaves/leaf-${l.s}.svg`} alt="" width={100} height={214} unoptimized className={`drift pointer-events-none absolute opacity-90 ${l.c}`} />
        ))}
        <Container className="relative grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-3 flex items-center gap-3 text-[0.62rem] text-botanical">
              <span aria-hidden className="h-px w-7 bg-botanical/60" />
              Holistic healing
            </p>
            <h2 id="holistic-title" className="font-display max-w-md text-[2rem] leading-[1.12] text-forest sm:text-[2.4rem]">
              {holisticApproach.title}
            </h2>
            <ImageReveal
              src="/images/cover/hp.webp"
              alt="Brass mortar and pestle with medicinal leaves, herbs, oils and cupping glasses"
              className="mt-6 aspect-[4/3] w-full max-w-[26rem]"
              rounded="rounded-3xl"
            />
          </div>
          <Reveal as="ol" stagger={0.1} className="lg:mt-3">
            {holisticApproach.points.map((p, i) => (
              <li key={p} className="flex items-baseline gap-4 border-t border-forest/15 py-5 last:border-b sm:gap-5 sm:py-[1.15rem]">
                <span className="font-display text-base italic text-gold">0{i + 1}</span>
                <span className="font-display text-[1.25rem] leading-snug text-forest sm:text-[1.4rem]">{p}</span>
              </li>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Quote */}
      {/* <section aria-label="Philosophy quote" className="bg-ivory py-24 sm:py-32">
        <Container>
          <figure className="mx-auto max-w-4xl text-center">
            <blockquote className="font-display text-3xl italic leading-[1.25] text-forest sm:text-5xl">“{quote.text}”</blockquote>
            <figcaption className="eyebrow mt-8 text-botanical">{quote.attribution}</figcaption>
          </figure>
        </Container>
      </section> */}

    </>
  );
}
