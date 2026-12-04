"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, IndianRupee, ArrowUpRight } from "lucide-react";
import { therapyCategories, type Therapy } from "@/data/therapies";
import { registerGsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";

/** Glass therapy cards that fly in from outside the section (left / right / below, by column) and settle in place. */
export function TherapyGlassCards({ therapies }: { therapies: Therapy[] }) {
  const listRef = useRef<HTMLUListElement>(null);

  useIsoLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const { gsap, ScrollTrigger } = registerGsap();
    const cards = Array.from(list.children) as HTMLElement[];
    const reduced = prefersReducedMotion();
    const mm = gsap.matchMedia();

    /* PHONES — a pinned stack. ONE element (the list) is pinned by ScrollTrigger (position: fixed, which the browser keeps
       perfectly still while scrolling); the cards inside are plain absolutely-positioned boxes that a scrubbed timeline
       slides up over each other. No per-card position:sticky, so nothing can fight the browser's scrolling. */
    mm.add("(max-width: 767px)", () => {
      if (reduced) return;
      list.dataset.stack = "1";
      // the pinned box is exactly as tall as the tallest card plus the little peeks of the cards underneath
      const fit = () => {
        list.style.height = "";
        const tallest = Math.max(...cards.map((c) => (c.firstElementChild as HTMLElement | null)?.offsetHeight ?? c.offsetHeight));
        list.style.height = `${tallest + (cards.length - 1) * 12}px`;
      };
      fit();
      ScrollTrigger.addEventListener("refreshInit", fit);
      const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 84;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: list,
          start: () => `top top+=${headerH + Math.max(12, (window.innerHeight - headerH - list.offsetHeight) / 2)}`,
          end: () => `+=${(cards.length - 1) * window.innerHeight * 0.65}`,
          pin: true,
          pinSpacing: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      cards.slice(1).forEach((card, i) => {
        tl.fromTo(card, { y: () => window.innerHeight }, { y: 0, ease: "none", duration: 1, immediateRender: true }, i);
      });
      return () => {
        ScrollTrigger.removeEventListener("refreshInit", fit);
        list.style.height = "";
        delete list.dataset.stack;
        gsap.set(cards, { clearProps: "transform" });
      };
    });

    /* TABLET / DESKTOP — grid; the cards fly in from outside the section, once each. */
    mm.add("(min-width: 768px)", () => {
      if (reduced) return;
      const lr = list.getBoundingClientRect();
      const centre = lr.left + lr.width / 2;
      const vw = window.innerWidth;
      const triggers: ScrollTrigger[] = [];
      const tweens: gsap.core.Tween[] = [];
      cards.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const side = cx < centre - 40 ? -1 : cx > centre + 40 ? 1 : 0;
        const inner = (card.firstElementChild as HTMLElement) ?? card;
        gsap.set(inner, { x: side * vw * 0.7, y: side === 0 ? 160 : 60, rotate: side * 8, scale: 0.85, opacity: 0 });
        // a one-shot tween started by the trigger (not driven by it), so a ScrollTrigger refresh can never rewind or replay it
        triggers.push(
          ScrollTrigger.create({
            trigger: card,
            start: "top 90%",
            once: true,
            onEnter: () => {
              tweens.push(
                gsap.to(inner, { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, duration: 1.25, delay: (i % 3) * 0.12, ease: "power3.out", overwrite: "auto", clearProps: "transform,opacity" }),
              );
            },
          }),
        );
      });
      return () => {
        triggers.forEach((t) => t.kill());
        tweens.forEach((t) => t.kill());
        gsap.set(cards.map((c) => c.firstElementChild), { clearProps: "transform,opacity" });
      };
    });

    return () => mm.revert();
  }, [therapies.length]);

  return (
    <ul ref={listRef} className="group/stack md:grid md:grid-cols-2 md:gap-6 xl:grid-cols-3 max-md:data-[stack]:relative">
      {therapies.map((t, i) => {
        const cat = therapyCategories.find((c) => c.id === t.category);
        const label = cat?.group === "Treatment combinations" ? "Combination" : cat?.group === "Other therapies" ? "Supportive" : "Ayurvedic";
        return (
          <li key={t.slug} style={{ ["--o" as string]: `${i * 12}px` }} className="mb-6 md:mb-0 max-md:group-data-[stack]/stack:absolute max-md:group-data-[stack]/stack:inset-x-0 max-md:group-data-[stack]/stack:top-[var(--o)] max-md:group-data-[stack]/stack:mb-0">
            <article className="group flex h-full flex-col max-md:bg-[#4b5232] max-md:backdrop-blur-none overflow-hidden rounded-3xl border border-ivory/20 bg-gradient-to-br from-ivory/[0.16] to-ivory/[0.05] p-3 shadow-[0_24px_60px_-28px_rgba(8,24,16,0.7),inset_0_1px_0_rgba(245,241,230,0.25)] backdrop-blur-xl transition-[translate,border-color] duration-500 hover:-translate-y-1.5 hover:border-gold/50">
              <Link href={`/services/${t.slug}`} className="relative block aspect-[4/3] overflow-hidden rounded-2xl" aria-label={`${t.name} — details`}>
                <Image
                  src={t.image}
                  alt={t.imageAlt}
                  fill
                  sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 92vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                  loading="lazy"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep/50 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-forest-deep">{label}</span>
                <span aria-hidden className="font-display absolute bottom-2 right-4 text-lg italic text-ivory/80">{String(i + 1).padStart(2, "0")}</span>
              </Link>

              <div className="flex flex-1 flex-col px-3 pb-2 pt-4 text-center max-md:px-1 max-md:pb-0.5 max-md:pt-2.5">
                <h3 className="font-display text-[1.45rem] leading-tight text-ivory max-md:text-[1.85rem] max-md:font-semibold">
                  <Link href={`/services/${t.slug}`} className="hover:text-gold">{t.name}</Link>
                </h3>
                <p className="mt-1.5 line-clamp-1 text-[0.85rem] leading-snug text-ivory/75 max-md:mt-1 max-md:line-clamp-2 max-md:min-h-[2.75em] max-md:text-[1rem] max-md:text-ivory/90">{t.procedure}</p>
                <div className="mt-3 flex items-center justify-center gap-5 text-[0.82rem] text-ivory/85 max-md:mt-2 max-md:text-[1.08rem] max-md:font-bold max-md:text-ivory">
                  <span className="inline-flex items-center gap-1.5"><Clock className="size-4 text-gold" aria-hidden />{t.durationLabel}</span>
                  <span className="inline-flex items-center gap-1"><IndianRupee className="size-4 text-gold" aria-hidden />{t.priceLabel.replace("₹", "")}</span>
                </div>
                <div className="mt-auto pt-4 max-md:pt-2.5">
                  <Link
                    href={`/contact?therapy=${t.slug}`}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-gold/60 bg-ivory/10 px-6 text-sm font-medium text-ivory transition-colors hover:bg-gold hover:text-forest-deep"
                  >
                    <span>Enquire<span className="sr-only"> about {t.name}</span></span> <ArrowUpRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
