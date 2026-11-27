"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { concernCategories, healthConcerns, type HealthConcern } from "@/data/healthConcerns";
import { disclaimers } from "@/data/siteContent";
import { relatedTherapies } from "@/lib/concerns";
import { ConcernIcon } from "@/components/ui/ConcernIcon";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function ConcernsExplorer({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [cat, setCat] = useState<string>("all");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const dark = tone === "dark";

  const list = useMemo(() => (cat === "all" ? healthConcerns : healthConcerns.filter((c) => c.category === cat)), [cat]);
  const open = openSlug ? healthConcerns.find((c) => c.slug === openSlug) ?? null : null;
  const triggerRef = useRef<HTMLElement | null>(null);

  const chips = [{ id: "all", title: "All concerns" }, ...concernCategories];

  return (
    <div>
      <div role="tablist" aria-label="Filter health concerns" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {chips.map((c) => {
          const active = cat === c.id;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={active}
              onClick={() => setCat(c.id)}
              className={cn(
                "relative min-h-11 shrink-0 rounded-full px-5 text-sm font-medium transition-colors",
                dark
                  ? active ? "text-forest-deep" : "text-ivory/80 hover:text-ivory border border-ivory/20"
                  : active ? "text-ivory" : "text-forest/80 hover:text-forest border border-forest/15",
              )}
            >
              {active && (
                <motion.span
                  layoutId={`concern-chip-${tone}`}
                  className={cn("absolute inset-0 -z-0 rounded-full", dark ? "bg-gold" : "bg-forest")}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{c.title}</span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((c) => (
            <motion.li
              layout
              key={c.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <button
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setOpenSlug(c.slug);
                }}
                className={cn(
                  "group flex min-h-[5.25rem] w-full items-center gap-4 rounded-2xl p-4 text-left transition-all duration-300 hover:-translate-y-0.5",
                  dark ? "glass-dark hover:border-gold/50" : "glass-light hover:border-botanical/40 hover:shadow-[0_22px_44px_-22px_rgba(24,61,43,0.5)]",
                )}
              >
                <span
                  className={cn(
                    "grid size-12 shrink-0 place-items-center rounded-xl transition-colors",
                    dark ? "bg-ivory/10 text-gold group-hover:bg-gold group-hover:text-forest-deep" : "bg-forest/8 text-botanical group-hover:bg-forest group-hover:text-ivory",
                  )}
                  style={dark ? undefined : { backgroundColor: "rgba(24,61,43,0.07)" }}
                >
                  <ConcernIcon name={c.icon} className="size-6" />
                </span>
                <span className={cn("flex-1 text-[0.98rem] font-medium leading-snug", dark ? "text-ivory" : "text-forest")}>{c.label}</span>
                <ArrowUpRight className={cn("size-4 shrink-0 opacity-0 transition-all group-hover:opacity-100", dark ? "text-gold" : "text-botanical")} aria-hidden />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <p className={cn("mt-6 max-w-2xl text-sm", dark ? "text-ivory/60" : "text-earth/65")}>{disclaimers.concerns}</p>

      <AnimatePresence>
        {open && (
          <ConcernDialog
            concern={open}
            onClose={() => {
              setOpenSlug(null);
              triggerRef.current?.focus();
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ConcernDialog({ concern, onClose }: { concern: HealthConcern; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const related = relatedTherapies(concern.slug);
  const category = concernCategories.find((c) => c.id === concern.category);

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[70] grid place-items-end sm:place-items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button aria-label="Close" className="absolute inset-0 cursor-default bg-forest-deep/70 backdrop-blur-sm" onClick={onClose} tabIndex={-1} />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="concern-title"
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="relative max-h-[88svh] w-full overflow-y-auto rounded-t-3xl bg-ivory p-7 shadow-2xl sm:max-w-xl sm:rounded-3xl sm:p-9"
      >
        <button ref={closeRef} onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-forest/15 text-forest hover:bg-forest hover:text-ivory">
          <X className="size-5" />
        </button>
        <span className="grid size-14 place-items-center rounded-2xl bg-forest text-gold">
          <ConcernIcon name={concern.icon} className="size-7" />
        </span>
        <p className="eyebrow mt-5 text-botanical">{category?.title}</p>
        <h3 id="concern-title" className="font-display mt-2 pr-10 text-3xl font-medium leading-tight text-forest">
          {concern.label}
        </h3>
        <p className="mt-4 leading-relaxed text-earth/85">
          At Ojas, care for this concern begins with a consultation — understanding your health history, body constitution, lifestyle,
          diet and individual concerns — before any therapy or programme is recommended.
        </p>

        {related.length > 0 && (
          <div className="mt-6">
            <p className="eyebrow text-botanical">Mentioned for this concern in our therapy list</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {related.map((t) => (
                <li key={t.slug}>
                  <Link href={`/services/${t.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-forest/20 px-4 text-sm font-medium text-forest transition-colors hover:bg-forest hover:text-ivory">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="mt-6 text-xs text-earth/60">{disclaimers.concerns}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button href={`/contact?concern=${concern.slug}`} variant="forest">Book a Consultation</Button>
          <Button href="/clinical-care" variant="ghost-dark" arrow={false}>View clinical care</Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
