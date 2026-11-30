"use client";

import { useRef } from "react";
import { registerGsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";

/**
 * Gentle ScrollTrigger entrance for a block and (optionally) its direct children — staggered.
 * Content is fully visible with no JS / reduced motion.
 */
export function Reveal({
  children,
  className,
  stagger = 0,
  y = 36,
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number; // >0 animates direct children one after another
  y?: number;
  delay?: number;
  as?: "div" | "section" | "ul" | "ol" | "header" | "article";
}) {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      const targets = stagger > 0 ? Array.from(el.children) : el;
      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 1,
        delay,
        ease: "power3.out",
        stagger: stagger > 0 ? stagger : 0,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 86%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [stagger, y, delay]);

  const Comp = Tag as React.ElementType;
  return (
    <Comp ref={ref} className={className}>
      {children}
    </Comp>
  );
}
