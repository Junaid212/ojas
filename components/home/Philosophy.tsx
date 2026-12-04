import Image from "next/image";
import { Brain, UserRoundCheck, Sprout, HeartPulse, type LucideIcon } from "lucide-react";
import { philosophy, philosophyCard } from "@/data/siteContent";
import { brand } from "@/data/brand";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/animations/Reveal";

const icons: Record<string, LucideIcon> = { mind: Brain, person: UserRoundCheck, sprout: Sprout, heart: HeartPulse };

function Badge({ className = "", markClass }: { className?: string; markClass: string }) {
  return (
    <span className={`flex items-center justify-center rounded-full bg-[#545A39] ring-[3px] ring-ivory shadow-[0_6px_18px_rgba(15,42,29,0.3)] ${className}`}>
      <Image src={brand.logo.markLight} alt="" width={215} height={318} className={`block w-auto ${markClass}`} />
    </span>
  );
}

export function Philosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="relative overflow-hidden bg-ivory px-0 py-14 sm:px-8 sm:py-20">
      <Container className="relative px-0 sm:px-0 lg:px-0">
        <Reveal className="text-center">
          <p className="eyebrow mb-3 flex items-center justify-center gap-3 text-gold">
            <span aria-hidden className="h-px w-9 bg-gold/70" />
            Our philosophy
          </p>
          <h2 id="philosophy-title" className="font-display mx-auto max-w-4xl text-3xl leading-tight text-forest sm:text-5xl">
            {philosophy.lead}
          </h2>
        </Reveal>

        <div className="relative mt-10 grid gap-3 lg:grid-cols-[0.8fr_1.2fr] lg:gap-5">
          {/* quote over photo */}
          <Reveal className="relative min-h-[320px] overflow-hidden rounded-[1.75rem] lg:min-h-[420px]">
            <Image src="/images/cover/phil.webp" alt="" fill sizes="(min-width:1024px) 38vw, 92vw" className="object-cover object-bottom" />
            {/* <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ivory/85 via-ivory/40 to-transparent" /> */}
            <p className="font-display relative max-w-[28rem] p-7 text-2xl leading-snug text-forest sm:p-9 sm:text-[1.7rem]">
              “{philosophyCard.quote}”
            </p>
          </Reveal>

          {/* badge on the seam between the stacked cards (mobile) */}
          <div className="relative z-[2] -my-1.5 h-0 lg:hidden">
            <Badge className="absolute left-1/2 top-0 size-16 -translate-x-1/2 -translate-y-1/2" markClass="h-8" />
          </div>

          {/* four pillars */}
          <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-[#545A39] p-6 text-ivory sm:p-8 lg:p-10">
            <Image aria-hidden src="/leaves/fade-leaf.png" alt="" width={100} height={214} unoptimized className="pointer-events-none absolute top-[102px] -right-0 h-72 w-auto rotate-[18deg]" />
            <ul className="relative">
              {philosophyCard.points.map((p, i) => (
                <li key={p.title} className={`flex items-center gap-4 py-5 sm:gap-5 first:pt-0 last:pb-0 ${i > 0 ? "border-t-2 border-dotted border-gold/50" : ""}`}>
                  {(() => {
                    const Icon = icons[p.icon];
                    return <Icon aria-hidden className="size-11 shrink-0 text-gold sm:size-11" strokeWidth={1} />;
                  })()}
                  <p className="text-[0.95rem] leading-relaxed text-ivory/90">
                    <strong className="font-semibold text-ivory">{p.title}:</strong> {p.text}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* badge on the seam (desktop: between cards; mobile: hidden) */}
          <Badge className="absolute left-[calc((100%-1.25rem)*0.4+0.625rem)] top-1/2 z-[2] hidden size-20 -translate-x-1/2 -translate-y-1/2 lg:flex" markClass="h-10" />
        </div>

        {/* closing statement */}
        <div className="relative mx-auto mt-12 max-w-xl">
          <Badge className="absolute left-1/2 top-0 z-[2] size-11 -translate-x-1/2 -translate-y-1/2" markClass="h-6" />
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-[#545A39] px-5 pb-5 pt-7 text-center sm:gap-5">
            <Image aria-hidden src="/leaves/leaf-bay.svg" alt="" width={100} height={214} unoptimized className="hidden h-9 w-auto -rotate-90 opacity-70 sm:block" />
            <p className="text-[0.95rem] leading-relaxed text-earth">&quot;{philosophy.paragraphs[2]}&quot;</p>
            <Image aria-hidden src="/leaves/leaf-bay.svg" alt="" width={100} height={214} unoptimized className="hidden h-9 w-auto rotate-90 opacity-70 sm:block" />
          </div>
        </div>
      </Container>
    </section>
  );
}
