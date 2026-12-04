"use client";

import { useRef } from "react";
import Image from "next/image";
import { MessageCircleHeart, ClipboardCheck, Leaf, Sprout, type LucideIcon } from "lucide-react";
import { registerGsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";

/**
 * "Personalised care" poster section.
 * Laid out on fixed canvases measured in container-width units (1cqw = 1% of the canvas width), so every element keeps
 * the exact proportions of the design: a 1910 × 1067 canvas on desktop, a 330 × 407 canvas on phones/tablets.
 * All numbers below are pixel measurements from those two reference designs.
 */

const olive = "#4b5a2b";
const gold = "#b79c66";
const rule = "#9c8a5c";

const steps: { n: string; title: string; text: string; Icon: LucideIcon }[] = [
  { n: "01", title: "Understand", text: "Personalised Consultations That Put You First.", Icon: MessageCircleHeart },
  { n: "02", title: "Assess", text: "Understanding Your Whole Health, Beyond Symptoms.", Icon: ClipboardCheck },
  { n: "03", title: "Care", text: "Tailored Therapies for Your Unique Needs.", Icon: Leaf },
  { n: "04", title: "Sustain", text: "Lifestyle Guidance for Lasting Wellness.", Icon: Sprout },
];

interface Cfg {
  w: number; // reference canvas width (px)
  h: number; // reference canvas height (px)
  vLine1: { x: number; top: number; h: number };
  vText: { x: number; cy: number; fs: number };
  vLine2: { x: number; top: number };
  heading: { x: number; top: number; fs: number; lh: number };
  sub: { x: number; top: number; fs: number; lineX: number; lineW: number; lineY: number };
  cols: { x: number; y: number }[]; // top-left of each step (icon top)
  step: { icon: number; numDy: number; numFs: number; titleDy: number; titleFs: number; textDy: number; textFs: number; textLh: number; textW: number };
  dividers: { x: number; top: number; h: number }[];
  star: { x: number; y: number; size: number };
  bLine: { x1: number; x2: number; y: number };
  bText: { x: number; top: number; fs: number };
  circle: { x: number; top: number; w: number };
  main: { x: number; top: number; w: number };
}

const desktop: Cfg = {
  w: 1610,
  h: 1107,
  vLine1: { x: 48, top: 97, h: 196 },
  vText: { x: 48, cy: 491, fs: 22 },
  vLine2: { x: 48, top: 700 },
  heading: { x: 268, top: 105, fs: 130, lh: 130 },
  sub: { x: 283, top: 385, fs: 26, lineX: 918, lineW: 122, lineY: 401 },
  cols: [
    { x: 282, y: 565 },
    { x: 505, y: 565 },
    { x: 728, y: 565 },
    { x: 951, y: 565 },
  ],
  step: { icon: 78, numDy: 84, numFs: 22, titleDy: 113, titleFs: 24, textDy: 153, textFs: 17, textLh: 22.5, textW: 128 },
  dividers: [
    { x: 470, top: 593, h: 192 },
    { x: 693, top: 593, h: 192 },
    { x: 916, top: 593, h: 192 },
  ],
  star: { x: 303, y: 900, size: 50 },
  bLine: { x1: 280, x2: 873, y: 900 },
  bText: { x: 314, top: 932, fs: 24 },
  circle: { x: 867, top: 812, w: 252 },
  main: { x: 979, top: 86, w: 823 },
};

const mobile: Cfg = {
  w: 330,
  h: 458,
  vLine1: { x: 17, top: 40, h: 52 },
  vText: { x: 17, cy: 178, fs: 9 },
  vLine2: { x: 17, top: 258 },
  heading: { x: 44, top: 19, fs: 37, lh: 36 },
  sub: { x: 47, top: 90, fs: 10, lineX: 281, lineW: 30, lineY: 98 },
  cols: [
    { x: 44, y: 128 },
    { x: 118, y: 128 },
    { x: 44, y: 254 },
    { x: 118, y: 254 },
  ],
  step: { icon: 27, numDy: 31, numFs: 9.4, titleDy: 43, titleFs: 11.5, textDy: 62, textFs: 7.9, textLh: 10.2, textW: 58 },
  dividers: [
    { x: 108, top: 133, h: 92 },
    { x: 108, top: 259, h: 92 },
  ],
  star: { x: 55, y: 394, size: 14 },
  bLine: { x1: 50, x2: 205, y: 394 },
  bText: { x: 58, top: 406, fs: 6.3 },
  circle: { x: 218, top: 378, w: 74 },
  main: { x: 162, top: 112, w: 184 },
};

function Poster({ c, className, id, variant }: { c: Cfg; className: string; id: string; variant: "sm" | "lg" }) {
  const u = (px: number) => `${((px / c.w) * 100).toFixed(3)}cqw`;
  const s = c.step;
  // both posters are in the page; only the phone one uses real heading tags, so search engines see each heading once
  const H2 = variant === "sm" ? "h2" : "p";
  const H3 = variant === "sm" ? "h3" : "p";
  const heading = (level: number) => (variant === "sm" ? {} : { role: "heading", "aria-level": level });
  return (
    <div data-poster={variant} className={className} style={{ aspectRatio: `${c.w} / ${c.h}`, containerType: "inline-size", ["--ar" as string]: c.w / c.h }}>
      {/* big herb image (behind the text) */}
      <Image data-a="main" aria-hidden src="/images/cover/p-care.webp" alt="" width={2400} height={2400} sizes={c.w > 1000 ? "50vw" : "70vw"} priority={false} className="pointer-events-none absolute" style={{ left: u(c.main.x), top: u(c.main.top), width: u(c.main.w), height: "auto" }} />

      {/* vertical rail */}
      <span data-a="rail" aria-hidden className="absolute" style={{ left: u(c.vLine1.x), top: u(c.vLine1.top), height: u(c.vLine1.h), width: 1, background: rule }} />
      <span data-a="railtext" className="absolute whitespace-nowrap uppercase" style={{ left: u(c.vText.x), top: u(c.vText.cy), fontSize: u(c.vText.fs), letterSpacing: "0.38em", color: olive, writingMode: "vertical-rl", transform: "translate(-50%, -50%) rotate(180deg)" }}>
        Personalised Care
      </span>
      <span data-a="rail" aria-hidden className="absolute bottom-0" style={{ left: u(c.vLine2.x), top: u(c.vLine2.top), width: 1, background: rule }} />

      {/* heading + subtitle */}
      <H2 {...heading(2)} data-a="heading" id={id} className="font-display absolute whitespace-nowrap font-medium" style={{ left: u(c.heading.x), top: u(c.heading.top), fontSize: u(c.heading.fs), lineHeight: u(c.heading.lh), color: olive }}>
        Personalised Care,
        <br />
        Individual Needs.
      </H2>
      <p data-a="sub" className="absolute whitespace-nowrap text-[#1b1b1b]" style={{ left: u(c.sub.x), top: u(c.sub.top), fontSize: u(c.sub.fs), lineHeight: 1.3 }}>
        Personalised Ayurvedic Care for Holistic Healing.
      </p>
      <span data-a="subline" aria-hidden className="absolute" style={{ left: u(c.sub.lineX), top: u(c.sub.lineY), width: u(c.sub.lineW), height: 1, background: gold }} />

      {/* four steps */}
      <ol>
        {steps.map(({ n, title, text, Icon }, i) => {
          const p = c.cols[i];
          return (
            <li key={n} data-a="step">
              <Icon aria-hidden className="absolute" strokeWidth={1.1} style={{ left: u(p.x), top: u(p.y), width: u(s.icon), height: u(s.icon), color: gold }} />
              <span className="font-display absolute" style={{ left: u(p.x), top: u(p.y + s.numDy), fontSize: u(s.numFs), lineHeight: 1.2, color: gold }}>{n}</span>
              <H3 {...heading(3)} className="font-display absolute font-medium" style={{ left: u(p.x), top: u(p.y + s.titleDy), fontSize: u(s.titleFs), lineHeight: 1.2, color: olive }}>{title}</H3>
              <p className="absolute text-[#2a2a2a]" style={{ left: u(p.x), top: u(p.y + s.textDy), width: u(s.textW), fontSize: u(s.textFs), lineHeight: u(s.textLh) }}>{text}</p>
            </li>
          );
        })}
      </ol>
      {c.dividers.map((d, i) => (
        <span key={i} data-a="divider" aria-hidden className="absolute" style={{ left: u(d.x), top: u(d.top), height: u(d.h), width: 1, background: rule }} />
      ))}

      {/* closing line */}
      <svg data-a="star" aria-hidden viewBox="-10 -10 20 20" className="absolute" style={{ left: u(c.star.x - c.star.size / 2), top: u(c.star.y - c.star.size / 2), width: u(c.star.size), height: u(c.star.size), color: "#a58b5b" }}>
        <path d="M0 -9 C0.8 -3 3 -0.8 9 0 C3 0.8 0.8 3 0 9 C-0.8 3 -3 0.8 -9 0 C-3 -0.8 -0.8 -3 0 -9Z" fill="currentColor" />
      </svg>
      <span data-a="bline" aria-hidden className="absolute" style={{ left: u(c.bLine.x1), top: u(c.bLine.y), width: u(c.bLine.x2 - c.bLine.x1), height: 1, background: "#b39f73" }} />
      <p data-a="btext" className="absolute whitespace-nowrap uppercase text-[#161616]" style={{ left: u(c.bText.x), top: u(c.bText.top), fontSize: u(c.bText.fs), letterSpacing: "0.12em", lineHeight: 1.3 }}>
        Traditional Care. Lasting Wellness
      </p>
      <Image data-a="circle" aria-hidden src="/images/cover/pc-circle-img.webp" alt="" width={1200} height={1200} sizes="20vw" className="pointer-events-none absolute" style={{ left: u(c.circle.x), top: u(c.circle.top), width: u(c.circle.w), height: "auto" }} />
    </div>
  );
}

export function ApproachSteps() {
  const root = useRef<HTMLElement>(null);

  /* Scroll-driven entrance: the poster is built up as the section scrolls into view — rails draw, heading and subtitle
     rise, the four steps come in one after another, the herb image slides in and the small circle spins into place.
     scrub ties every movement to the scroll position, so it plays forward and backward with the visitor's finger/wheel. */
  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = registerGsap();
    const mm = gsap.matchMedia();
    const build = (variant: "sm" | "lg", start: string, end: string) => {
      const poster = el.querySelector<HTMLElement>(`[data-poster="${variant}"]`);
      if (!poster) return;
      const q = (name: string) => Array.from(poster.querySelectorAll<HTMLElement>(`[data-a="${name}"]`));
      const tl = gsap.timeline({ defaults: { ease: "power2.out" }, scrollTrigger: { trigger: poster, start, end, scrub: 0.6 } });
      tl.from(q("rail"), { scaleY: 0, transformOrigin: "top center", duration: 1.2, stagger: 0.15 }, 0)
        .from(q("railtext"), { autoAlpha: 0, duration: 0.8 }, 0.3)
        .from(q("heading"), { y: 46, autoAlpha: 0, duration: 1 }, 0.1)
        .from(q("sub"), { x: -28, autoAlpha: 0, duration: 0.8 }, 0.5)
        .from(q("subline"), { scaleX: 0, transformOrigin: "left center", duration: 0.7 }, 0.75)
        .from(q("main"), { x: variant === "lg" ? 140 : 70, y: 30, scale: 0.88, autoAlpha: 0, transformOrigin: "60% 70%", duration: 1.6 }, 0.2);
      q("step").forEach((li, i) => {
        tl.from(Array.from(li.children), { y: 34, autoAlpha: 0, duration: 0.8, stagger: 0.06 }, 0.7 + i * 0.28);
      });
      tl.from(q("divider"), { scaleY: 0, transformOrigin: "top center", duration: 0.8, stagger: 0.2 }, 0.95)
        .from(q("bline"), { scaleX: 0, transformOrigin: "left center", duration: 1 }, 1.9)
        .from(q("star"), { scale: 0, rotate: -90, autoAlpha: 0, duration: 0.8, transformOrigin: "50% 50%" }, 1.8)
        .from(q("btext"), { y: 14, autoAlpha: 0, duration: 0.8 }, 2.1)
        .from(q("circle"), { scale: 0.5, rotate: -35, autoAlpha: 0, duration: 1, transformOrigin: "50% 50%" }, 2.0);
    };
    mm.add("(min-width: 1024px)", () => build("lg", "top 82%", "top 8%"));
    mm.add("(max-width: 1023px)", () => build("sm", "top 88%", "top 6%"));
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="approach-title" className="relative overflow-hidden bg-ivory pb-4 pt-0 lg:flex lg:min-h-[90svh] lg:items-center lg:justify-center lg:py-0 ">
      <div className="w-full">
        {/* phones & tablets */}
        <Poster variant="sm" id="approach-title" c={mobile} className="relative mx-auto w-full max-w-[560px] lg:hidden" />
        {/* desktop */}
        <Poster variant="lg" id="approach-title-lg" c={desktop} className="relative mx-auto hidden w-[min(100%,calc((100svh-var(--header-h)-1.5rem)*1.79))] lg:block" />
      </div>
    </section>
  );
}
