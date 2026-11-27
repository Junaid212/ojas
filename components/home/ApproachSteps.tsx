"use client";

import { useRef, useState } from "react";
import { registerGsap, useIsoLayoutEffect } from "@/lib/gsap";
import { personalisedCare } from "@/data/siteContent";
import { Container } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

/**
 * Personalised healthcare approach.
 * Desktop: the section is pinned with GSAP ScrollTrigger and the four stages advance with scroll.
 * Mobile / reduced motion: a simple stacked list.
 */
export function ApproachSteps() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const steps = personalisedCare.steps;

  useIsoLayoutEffect(() => {
    const el = root.current;
    const pinEl = pin.current;
    if (!el || !pinEl) return;
    const { gsap, ScrollTrigger } = registerGsap();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: () => `+=${window.innerHeight * 0.75 * steps.length}`,
        pin: pinEl,
        scrub: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          setActive(Math.min(steps.length - 1, Math.floor(self.progress * steps.length * 0.999)));
          if (bar.current) bar.current.style.transform = `scaleY(${self.progress})`;
        },
      });
    });
    return () => mm.revert();
  }, [steps.length]);

  return (
    <section ref={root} aria-labelledby="approach-title" className="relative bg-cream">
      <div ref={pin} className="relative flex items-center py-20 sm:py-28 lg:min-h-screen lg:py-0">
        <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Personalised healthcare" title={personalisedCare.title} id="approach-title" />
            <p className="font-display mt-6 text-2xl italic leading-snug text-botanical">{personalisedCare.lead}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-earth/80">{personalisedCare.body}</p>
          </div>

          <ol className="relative space-y-3 pl-8 sm:pl-10">
            <span aria-hidden className="absolute left-[11px] top-3 bottom-3 w-px bg-forest/15 sm:left-[15px]" />
            <div ref={bar} aria-hidden className="absolute left-[11px] top-3 bottom-3 w-px origin-top bg-botanical sm:left-[15px]" style={{ transform: "scaleY(0)" }} />
            {steps.map((s, i) => {
              const on = i <= active;
              const current = i === active;
              return (
                <li key={s.step} aria-current={current ? "step" : undefined} className="relative">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -left-8 top-6 grid size-6 place-items-center rounded-full border text-[0.6rem] font-bold transition-all duration-500 sm:-left-10 sm:size-8",
                      on ? "border-forest bg-forest text-ivory" : "border-forest/25 bg-ivory text-forest/50 motion-reduce:border-forest motion-reduce:bg-forest motion-reduce:text-ivory",
                    )}
                  >
                    {s.step}
                  </span>
                  <div
                    className={cn(
                      "rounded-2xl p-6 transition-all duration-500 sm:p-7",
                      current ? "glass-light -translate-y-0.5 shadow-[0_26px_50px_-28px_rgba(24,61,43,0.6)]" : "bg-ivory/50 lg:opacity-60 motion-reduce:opacity-100",
                    )}
                  >
                    <h3 className="font-display text-3xl text-forest">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-earth/80">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Container>
      </div>
    </section>
  );
}
