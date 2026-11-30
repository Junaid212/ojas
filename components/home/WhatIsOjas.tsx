import Image from "next/image";
import { whatIsOjas, brandMessage } from "@/data/siteContent";
import { brand } from "@/data/brand";
import { Container } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

/** "What exactly is Ojas?" — also the destination of the scroll-driven leaf transition (the botanical emblem). */
export function WhatIsOjas() {
  return (
    <section aria-labelledby="what-is-ojas" className="relative bg-ivory px-3 py-16 sm:px-8 sm:py-20">
      {/* soft rounded panel */}
      <div aria-hidden className="pointer-events-none absolute inset-x-3 inset-y-8 rounded-[2rem] border border-forest/10 bg-[radial-gradient(ellipse_50%_55%_at_22%_45%,rgba(135,150,106,0.2),transparent_70%),linear-gradient(160deg,rgba(234,229,216,0.7),rgba(245,241,230,0.4))] shadow-[0_20px_60px_-30px_rgba(24,61,43,0.25)] sm:inset-x-8 sm:inset-y-10 lg:inset-x-12" />
      {/* tulsi sprigs on the panel corners */}
      <Image aria-hidden src="/leaves/leaf-tulsi.svg" alt="" width={100} height={214} unoptimized className="pointer-events-none absolute left-1 top-3 z-[1] h-12 w-auto -rotate-12 sm:left-8 sm:top-3 sm:h-20 lg:left-14" />
      <Image aria-hidden src="/leaves/leaf-tulsi.svg" alt="" width={100} height={214} unoptimized className="pointer-events-none absolute bottom-3 right-2 z-[1] h-12 w-auto rotate-[168deg] sm:bottom-3 sm:right-10 sm:h-20 lg:right-24" />
      <Image aria-hidden src="/leaves/leaf-tulsi.svg" alt="" width={100} height={214} unoptimized className="pointer-events-none absolute right-6 top-[22%] z-[1] hidden h-16 w-auto rotate-[24deg] opacity-80 lg:right-[34%] lg:block" />
      <Container className="relative z-[3] grid items-center gap-8 px-4 py-8 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:py-10">
        {/* Botanical emblem — the leaves arrange themselves around this disc */}
        <div className="relative mx-auto flex aspect-square w-[min(100%,500px)] items-center justify-center">
          <div aria-hidden className="absolute inset-[3%]">
            <svg viewBox="0 0 100 100" className="h-full w-full text-botanical/35">
              <circle cx="50" cy="50" r="49" fill="none" stroke="currentColor" strokeWidth="0.25" strokeDasharray="0.6 1.6" className="origin-center animate-[spin_120s_linear_infinite] [transform-box:fill-box]" />
              <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="0.2" />
            </svg>
          </div>
          <div
            data-leaf-target
            className="relative grid aspect-square w-[52%] place-items-center rounded-full bg-[#545A39] [filter:drop-shadow(0_24px_30px_rgba(15,42,29,0.35))] ring-1 ring-gold/40"
          >
            <div aria-hidden className="absolute inset-[7%] rounded-full border border-gold/30" />
            <div className="relative flex flex-col items-center px-4 text-center">
              <Image src={brand.logo.markLight} alt="" width={215} height={318} className="h-[5.5rem] w-auto sm:h-24" />
              <p className="eyebrow mt-2 text-[0.6rem] text-gold sm:text-[0.66rem]">Essence of Life</p>
            </div>
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="The meaning of Ojas" title={whatIsOjas.title} id="what-is-ojas" />
          <Reveal stagger={0.12} className="mt-3 space-y-2 text-[1.075rem] leading-relaxed text-earth/85">
            {whatIsOjas.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal className="mt-3 flex flex-wrap gap-2.5" stagger={0.06}>
            {whatIsOjas.traits.map((t) => (
              <span key={t} className="glass-light rounded-full px-4 py-2 text-sm font-medium tracking-wide text-forest">
                {t}
              </span>
            ))}
          </Reveal>
          <Reveal delay={0.1} className="mt-10 border-l-2 border-gold pl-6">
            <p className="eyebrow text-botanical">Our belief</p>
            <p className="font-display mt-3 text-2xl leading-snug text-forest sm:text-[1.7rem]">{whatIsOjas.belief}</p>
            {/* <p className="mt-4 text-sm text-earth/70">{brandMessage}</p> */}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
