"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { therapies, therapyCategories, type TherapyCategoryId } from "@/data/therapies";
import { TherapyCard } from "./TherapyCard";
import { cn } from "@/lib/utils";

const groups = ["Ayurvedic therapies", "Other therapies", "Treatment combinations"] as const;

export function ServicesDirectory() {
  const [filter, setFilter] = useState<"all" | TherapyCategoryId>("all");

  const visibleCategories = useMemo(
    () => therapyCategories.filter((c) => filter === "all" || c.id === filter),
    [filter],
  );

  const chips = [{ id: "all" as const, title: "All therapies" }, ...therapyCategories.map((c) => ({ id: c.id, title: c.title }))];

  return (
    <div>
      <div className="sticky top-[var(--header-h)] z-30 -mx-5 border-b border-forest/10 bg-ivory/85 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div role="tablist" aria-label="Filter therapies by category" className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto md:flex-wrap md:overflow-visible">
          {chips.map((c) => {
            const active = filter === c.id;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(c.id)}
                className={cn(
                  "relative min-h-11 shrink-0 whitespace-nowrap rounded-full px-5 text-sm font-medium transition-colors",
                  active ? "text-ivory" : "border border-forest/15 text-forest/80 hover:text-forest",
                )}
              >
                {active && (
                  <motion.span layoutId="svc-chip" className="absolute inset-0 rounded-full bg-brand-green" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="relative z-10">{c.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-14 space-y-20">
        {groups.map((g) => {
          const cats = visibleCategories.filter((c) => c.group === g);
          if (!cats.length) return null;
          return (
            <section key={g} aria-labelledby={`grp-${g}`}>
              <h2 id={`grp-${g}`} className="font-display text-4xl font-medium text-forest sm:text-5xl">
                {g}
              </h2>
              <div className="mt-3 h-px w-full bg-gradient-to-r from-gold/70 to-transparent" />
              <div className="mt-10 space-y-16">
                {cats.map((c) => {
                  const items = therapies.filter((t) => t.category === c.id);
                  return (
                    <div key={c.id} id={c.id} className="scroll-mt-48">
                      <div className="max-w-2xl">
                        <h3 className="font-display text-2xl text-botanical sm:text-3xl">{c.title}</h3>
                        <p className="mt-2 text-earth/75">{c.blurb}</p>
                      </div>
                      <ul className="mt-8 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                        <AnimatePresence mode="popLayout">
                          {items.map((t, i) => (
                            <motion.li
                              key={t.slug}
                              layout
                              initial={false}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                            >
                              <TherapyCard therapy={t} index={therapies.indexOf(t)} minimal />
                            </motion.li>
                          ))}
                        </AnimatePresence>
                      </ul>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
