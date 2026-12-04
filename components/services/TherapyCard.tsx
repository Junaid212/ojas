"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowUpRight, IndianRupee } from "lucide-react";
import type { Therapy } from "@/data/therapies";
import { therapyCategories } from "@/data/therapies";
import { cn } from "@/lib/utils";

/**
 * Therapy "file" card — presented as part of an Ayurvedic healthcare offering
 * (procedure, listed benefits, duration, fee), not as a spa menu.
 */
export function TherapyCard({ therapy, index = 0, compact = false, minimal = false }: { therapy: Therapy; index?: number; compact?: boolean; minimal?: boolean }) {
  const cat = therapyCategories.find((c) => c.id === therapy.category);
  const code = String(index + 1).padStart(2, "0");
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-ivory ring-1 ring-forest/10 shadow-[0_24px_50px_-30px_rgba(24,61,43,0.55)]"
    >
      <Link href={`/services/${therapy.slug}`} className="relative block aspect-[4/3] overflow-hidden" aria-label={`${therapy.name} — details`}>
        <Image
          src={therapy.image}
          alt={therapy.imageAlt}
          fill
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 92vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
          loading="lazy"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-transparent to-transparent" />
        <span className="glass-olive absolute left-4 top-4 rounded-full px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ivory">
          {cat?.group === "Treatment combinations" ? "Combination" : cat?.group === "Other therapies" ? "Supportive therapy" : "Ayurvedic therapy"}
        </span>
        <span aria-hidden className="absolute bottom-3 right-4 font-display text-lg italic text-ivory/70">{code}</span>
      </Link>

      {minimal ? (
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="font-display text-[1.75rem] font-medium leading-tight text-forest">
            <Link href={`/services/${therapy.slug}`} className="hover:text-botanical">{therapy.name}</Link>
          </h3>
          <div className="mt-4">
            <p className="eyebrow mb-1 text-[0.64rem] text-gold">Procedure</p>
            <p className="line-clamp-3 text-[0.95rem] leading-relaxed text-earth/85">{therapy.procedure}</p>
          </div>
          <div className="mt-auto pt-6">
            <Link
              href={`/services/${therapy.slug}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-forest px-5 text-sm font-medium text-ivory transition-colors hover:bg-botanical"
            >
              <span>Details<span className="sr-only"> about {therapy.name}</span></span>
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      ) : (
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-[1.75rem] font-medium leading-tight text-forest">
          <Link href={`/services/${therapy.slug}`} className="hover:text-botanical">{therapy.name}</Link>
        </h3>
        {therapy.includes && <p className="mt-2 text-sm font-semibold text-botanical">Includes: {therapy.includes}</p>}

        <dl className={cn("mt-4 space-y-3 text-[0.95rem] leading-relaxed text-earth/85", compact && "line-clamp-none")}>
          <div>
            <dt className="eyebrow mb-1 text-[0.64rem] text-gold">Procedure</dt>
            <dd className={cn(compact && "line-clamp-3")}>{therapy.procedure}</dd>
          </div>
          <div>
            <dt className="eyebrow mb-1 text-[0.64rem] text-gold">Listed benefits</dt>
            <dd className={cn(compact && "line-clamp-3")}>{therapy.benefits}</dd>
          </div>
          {!compact && therapy.indications && (
            <div>
              <dt className="eyebrow mb-1.5 text-[0.64rem] text-gold">Traditionally used as supportive care in</dt>
              <dd className="flex flex-wrap gap-1.5">
                {therapy.indications.map((i) => (
                  <span key={i} className="rounded-full bg-forest/[0.07] px-2.5 py-1 text-xs font-medium text-forest">{i}</span>
                ))}
              </dd>
            </div>
          )}
        </dl>

        <div className="mt-auto pt-6">
          <div className="flex items-stretch divide-x divide-forest/10 rounded-2xl border border-forest/10 bg-cream/60 text-forest">
            <div className="flex flex-1 items-center gap-2.5 px-4 py-3">
              <Clock className="size-4 text-botanical" aria-hidden />
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-earth/55">Duration</p>
                <p className="text-sm font-semibold">{therapy.durationLabel}</p>
              </div>
            </div>
            <div className="flex flex-1 items-center gap-2.5 px-4 py-3">
              <IndianRupee className="size-4 text-botanical" aria-hidden />
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-earth/55">Fee</p>
                <p className="text-sm font-semibold">{therapy.priceLabel}</p>
                {therapy.priceNote && <p className="text-[0.7rem] text-earth/65">{therapy.priceNote}</p>}
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <Link
              href={`/contact?therapy=${therapy.slug}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-green px-5 text-sm font-medium text-ivory transition-colors hover:bg-botanical"
            >
              <span>Enquire<span className="sr-only"> about {therapy.name}</span></span>
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
            <Link href={`/services/${therapy.slug}`} className="inline-flex min-h-11 items-center text-sm font-medium text-forest underline-offset-4 hover:underline">
              <span>Full details<span className="sr-only"> of {therapy.name}</span></span>
            </Link>
          </div>
        </div>
      </div>
      )}
    </motion.article>
  );
}
