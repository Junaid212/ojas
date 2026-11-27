"use client";

import { useRef } from "react";
import Image from "next/image";
import { registerGsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Image with a masked clip-path reveal and gentle scroll parallax (GSAP ScrollTrigger). */
export function ImageReveal({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 40vw, 90vw",
  priority,
  parallax = true,
  rounded = "rounded-2xl",
}: {
  src: string;
  alt: string;
  className?: string; // sizing/aspect of the frame
  sizes?: string;
  priority?: boolean;
  parallax?: boolean;
  rounded?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const f = frame.current;
    const i = inner.current;
    if (!f || !i || prefersReducedMotion()) return;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.from(f, {
        clipPath: "inset(0 0 100% 0 round 18px)",
        duration: 1.3,
        ease: "power4.inOut",
        scrollTrigger: { trigger: f, start: "top 88%", once: true },
      });
      gsap.from(i, {
        scale: 1.25,
        duration: 1.6,
        ease: "power3.out",
        scrollTrigger: { trigger: f, start: "top 88%", once: true },
      });
      if (parallax) {
        gsap.fromTo(
          i,
          { yPercent: -5 },
          { yPercent: 5, ease: "none", scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true } },
        );
      }
    }, f);
    return () => ctx.revert();
  }, [parallax]);

  return (
    <div ref={frame} className={cn("relative overflow-hidden", rounded, className)}>
      <div ref={inner} className="absolute -inset-[6%]">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    </div>
  );
}
