import Image from "next/image";
import { hero } from "@/data/siteContent";
import { Button } from "@/components/ui/Button";
import { MortarScene } from "./MortarScene";

/**
 * Cinematic hero. The leaves themselves are rendered by <LeafStage/> (shared with the About section);
 * this component supplies the scene (forest-green backdrop, mortar & pestle) and the copy that is
 * revealed as the leaves settle.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-botanical-hero grain relative flex min-h-[100svh] items-center overflow-hidden text-ivory"
    >
      <noscript>
        <style>{`[data-hero-reveal],[data-mortar]{opacity:1 !important;transform:none !important}`}</style>
      </noscript>

      {/* soft out-of-focus foliage — depth & parallax (decorative, deliberately dark and blurred) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
        <div data-parallax="0.12" className="absolute -left-16 top-[6%] w-[22rem] -rotate-[28deg] opacity-30 blur-[3px] brightness-50 sm:w-[30rem]">
          <Image src="/leaves/leaf-betel.svg" alt="" width={100} height={214} unoptimized className="h-auto w-full" />
        </div>
        <div data-parallax="0.2" className="absolute -right-10 top-[-6%] w-[18rem] rotate-[34deg] opacity-25 blur-[4px] brightness-50 sm:w-[26rem]">
          <Image src="/leaves/leaf-bay.svg" alt="" width={100} height={214} unoptimized className="h-auto w-full" />
        </div>
        <div data-parallax="0.08" className="absolute bottom-[-12%] left-[8%] hidden w-[20rem] rotate-[160deg] opacity-25 blur-[3px] brightness-50 md:block">
          <Image src="/leaves/leaf-neem.svg" alt="" width={100} height={214} unoptimized className="h-auto w-full" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest-deep/70 to-transparent" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-4 px-5 pb-12 pt-[calc(var(--header-h)+0.5rem)] sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:px-12 lg:pb-8">
        <div data-hero-copy className="relative z-[4] mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          {/* the small line and the headline together form the page's H1 */}
          <h1 id="hero-title">
            <span data-hero-reveal style={{ opacity: 0 }} className="eyebrow mb-5 flex items-center justify-center gap-3 text-gold lg:mb-6 lg:justify-start">
              <span aria-hidden className="h-px w-10 shrink-0 bg-gold/70" />
              {hero.eyebrow}
            </span>{" "}
            <span
              data-hero-reveal
              style={{ opacity: 0 }}
              className="font-display block text-[clamp(3.1rem,9vw,7.6rem)] font-semibold uppercase leading-[0.9] tracking-[0.01em] text-ivory"
            >
              Essence
              <br />
              of Life.
            </span>
          </h1>
          <p
            data-hero-reveal
            style={{ opacity: 0 }}
            className="font-display mt-6 text-[clamp(1.5rem,3vw,2.25rem)] italic leading-tight text-gold"
          >
            {hero.supporting}
          </p>
          <p data-hero-reveal style={{ opacity: 0 }} className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ivory/80 sm:text-lg lg:mx-0">
            {hero.description}
          </p>
          <div data-hero-reveal style={{ opacity: 0 }} className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:mt-9 lg:justify-start [&>span]:block sm:[&>span]:inline-block [&_a]:w-full sm:[&_a]:w-auto">
            <Button href={hero.primaryCta.href} variant="gold">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="ghost-light" arrow={false}>
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>

        {/* on phones the mortar comes first so the leaves land in view on load */}
        <div className="order-first mx-auto w-[min(88vw,46svh)] lg:order-none lg:mt-8 lg:w-full lg:max-w-none">
          <MortarScene />
        </div>
      </div>

      <div aria-hidden className="absolute bottom-5 left-1/2 z-[4] hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] uppercase tracking-[0.3em] text-ivory/50 lg:flex">
        Scroll
        <span className="block h-8 w-px bg-gradient-to-b from-ivory/60 to-transparent" />
      </div>
    </section>
  );
}
