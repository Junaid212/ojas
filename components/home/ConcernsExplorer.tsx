"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { concernCategories, healthConcerns, type HealthConcern } from "@/data/healthConcerns";
import { disclaimers } from "@/data/siteContent";
import { relatedTherapies } from "@/lib/concerns";
import { ConcernIcon } from "@/components/ui/ConcernIcon";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/** Puzzle tiles: brand colours in a checkerboard (olive / forest against sage / gold tints). */
const tiles = {
  dark: [
    { "--tile": "#545A39", "--ink": "#f5f1e6", "--chip": "rgba(245,241,230,0.14)", "--icon": "#d9c28c" },
    { "--tile": "#183d2b", "--ink": "#f5f1e6", "--chip": "rgba(245,241,230,0.12)", "--icon": "#d9c28c" },
  ],
  light: [
    { "--tile": "#dfe5cc", "--ink": "#183d2b", "--chip": "#f5f1e6", "--icon": "#545A39" },
    { "--tile": "#ecdfbf", "--ink": "#183d2b", "--chip": "#f5f1e6", "--icon": "#545A39" },
  ],
};

/** Tiles per row: 2 on phones, then 3, 4 and 5 as the screen widens (matches the flex-basis classes on each tile). */
const breakpoints = [
  ["(min-width: 1024px)", 5],
  ["(min-width: 768px)", 4],
  ["(min-width: 640px)", 3],
] as const;
const subscribeColumns = (onChange: () => void) => {
  const lists = breakpoints.map(([q]) => window.matchMedia(q));
  lists.forEach((m) => m.addEventListener("change", onChange));
  return () => lists.forEach((m) => m.removeEventListener("change", onChange));
};
const getColumns = () => breakpoints.find(([q]) => window.matchMedia(q).matches)?.[1] ?? 2;

/** Where each tile sits in the grid, and which jigsaw knobs it pushes into its neighbours. */
function puzzlePiece(i: number, count: number, cols: number) {
  const row = Math.floor(i / cols);
  const col = i % cols;
  const rows = Math.ceil(count / cols);
  const inRow = row === rows - 1 ? count - row * cols : cols; // a short last row stretches to full width
  const isDark = (row + col) % 2 === 0;
  return {
    colours: (isDark ? tiles.dark : tiles.light)[row % 2] as React.CSSProperties,
    // dark pieces lock sideways, light pieces lock downwards
    left: isDark && col > 0,
    right: isDark && col < inRow - 1,
    down: !isDark && row < rows - 1,
    // each piece must paint above the neighbours its knobs reach into
    z: (rows - row) * 2 + (isDark ? 1 : 0),
  };
}

/** A round jigsaw tab with a page-coloured outline; the half lying over its own tile is clipped away. */
const knob = "pointer-events-none absolute z-10 size-[22px] rounded-full bg-(--tile) shadow-[0_0_0_3px_var(--color-ivory)] sm:size-[26px]";
const knobSide = {
  right: "left-[calc(100%-8px)] top-1/2 -translate-y-1/2 [clip-path:inset(-3px_-3px_-3px_8px)] sm:left-[calc(100%-10px)] sm:[clip-path:inset(-3px_-3px_-3px_10px)]",
  left: "right-[calc(100%-8px)] top-1/2 -translate-y-1/2 [clip-path:inset(-3px_8px_-3px_-3px)] sm:right-[calc(100%-10px)] sm:[clip-path:inset(-3px_10px_-3px_-3px)]",
  down: "top-[calc(100%-8px)] left-1/2 -translate-x-1/2 [clip-path:inset(8px_-3px_-3px_-3px)] sm:top-[calc(100%-10px)] sm:[clip-path:inset(10px_-3px_-3px_-3px)]",
};

export function ConcernsExplorer({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [cat, setCat] = useState<string>("all");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const dark = tone === "dark";
  const cols = useSyncExternalStore(subscribeColumns, getColumns, () => 2);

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

      <motion.ul layout className="relative isolate mt-8 flex flex-wrap gap-1.5">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((c, i) => {
            const piece = puzzlePiece(i, list.length, cols);
            return (
              <motion.li
                layout
                key={c.slug}
                style={{ ...piece.colours, zIndex: piece.z }}
                // the whole piece (tile and knobs) lifts together; `translate` leaves framer-motion's transform alone
                className="relative min-w-0 grow basis-[calc(50%-3px)] transition-[translate,filter] duration-300 hover:brightness-110 sm:basis-[calc((100%-12px)/3)] md:basis-[calc((100%-18px)/4)] lg:basis-[calc((100%-24px)/5)] lg:hover:-translate-y-1"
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
                  className="group relative flex h-full min-h-[9.25rem] w-full flex-col items-center justify-center gap-2.5 rounded-[1.1rem] bg-(--tile) px-3.5 py-5 text-center active:brightness-95 sm:min-h-[10.5rem] sm:gap-3 sm:rounded-[1.35rem] sm:px-5 sm:py-6"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-(--chip) text-(--icon) transition-transform duration-300 group-hover:scale-110 sm:size-13">
                    <ConcernIcon name={c.icon} className="size-6" />
                  </span>
                  <span className="text-[0.84rem] font-medium leading-snug text-(--ink) sm:text-[0.93rem]">{c.label}</span>
                  <ArrowUpRight className="absolute right-3.5 top-3.5 size-4 text-(--icon) opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                </button>
                {piece.left && <span aria-hidden className={cn(knob, knobSide.left)} />}
                {piece.right && <span aria-hidden className={cn(knob, knobSide.right)} />}
                {piece.down && <span aria-hidden className={cn(knob, knobSide.down)} />}
              </motion.li>
            );
          })}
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
