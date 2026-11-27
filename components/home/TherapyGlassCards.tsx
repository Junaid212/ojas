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
    if (!list || prefersReducedMotion()) return;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      const cards = Array.from(list.children) as HTMLElement[];
      const lr = list.getBoundingClientRect();
      const centre = lr.left + lr.width / 2;
      const vw = window.innerWidth;
      cards.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const side = cx < centre - 40 ? -1 : cx > centre + 40 ? 1 : 0;
        // animate the inner card, never the sticky <li> itself (transforms on a sticky element make it shake on phones)
        const inner = (card.firstElementChild as HTMLElement) ?? card;
        gsap.from(inner, {
          x: side * vw * 0.7,
          y: side === 0 ? 160 : 60,
          rotate: side * 8,
          scale: 0.85,
          opacity: 0,
          duration: 1.25,
          delay: (i % 3) * 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: card, start: "top 90%", once: true },
        });
      });
    }, list);
    return () => ctx.revert();
  }, [therapies.length]);

  return (
    <ul ref={listRef} className="md:grid md:grid-cols-2 md:gap-6 xl:grid-cols-3">
      {therapies.map((t, i) => {
        const cat = therapyCategories.find((c) => c.id === t.category);
        const label = cat?.group === "Treatment combinations" ? "Combination" : cat?.group === "Other therapies" ? "Supportive" : "Ayurvedic";
        return (
          <li key={t.slug} className="sticky mb-8 md:static md:mb-0" style={{ top: `calc(var(--header-h) + 0.75rem + ${i * 12}px)` }}>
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

              <div className="flex flex-1 flex-col px-3 pb-2 pt-4 text-center">
                <h3 className="font-display text-[1.45rem] leading-tight text-ivory">
                  <Link href={`/services/${t.slug}`} className="hover:text-gold">{t.name}</Link>
                </h3>
                <p className="mt-1.5 line-clamp-1 text-[0.85rem] leading-snug text-ivory/75">{t.procedure}</p>
                <div className="mt-3 flex items-center justify-center gap-5 text-[0.82rem] text-ivory/85">
                  <span className="inline-flex items-center gap-1.5"><Clock className="size-4 text-gold" aria-hidden />{t.durationLabel}</span>
                  <span className="inline-flex items-center gap-1"><IndianRupee className="size-4 text-gold" aria-hidden />{t.priceLabel.replace("₹", "")}</span>
                </div>
                <div className="mt-auto pt-4">
                  <Link
                    href={`/contact?therapy=${t.slug}`}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-gold/60 bg-ivory/10 px-6 text-sm font-medium text-ivory transition-colors hover:bg-gold hover:text-forest-deep"
                  >
                    Enquire <ArrowUpRight className="size-4" aria-hidden />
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
