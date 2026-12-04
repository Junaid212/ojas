"use client";

import { useRef } from "react";
import { registerGsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Staggered masked line/word reveal for headings. Words stay in the DOM as plain text for screen readers.
 */
export function SplitHeading({
  text,
  as: Tag = "h2",
  className,
  id,
  immediate = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "span";
  className?: string;
  id?: string;
  immediate?: boolean; // animate on mount rather than on scroll
}) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || immediate) return;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-w]"), {
        yPercent: 110,
        rotate: 2,
        duration: 1,
        ease: "power4.out",
        stagger: 0.06,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [immediate]);

  const Comp = Tag as React.ElementType;
  return (
    <Comp ref={ref} id={id} className={cn("font-display", className)}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-top">
          <span data-w className="inline-block will-change-transform">
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Comp>
  );
}
