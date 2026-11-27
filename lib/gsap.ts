"use client";

import { useEffect, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/** Register GSAP plugins once, client-side only. */
export function registerGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    // phones: the address bar showing/hiding fires resize events — don't re-measure (it makes scrubbed motion jump)
    ScrollTrigger.config({ ignoreMobileResize: true });
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

/**
 * Set to true to honour the visitor's "reduce motion" device setting (leaf intro, reveals and card fly-ins
 * are then skipped). It is false so the animations play on phones that have that setting on by default
 * (e.g. Android battery saver / "Remove animations").
 */
export const RESPECT_REDUCED_MOTION = false;

export const prefersReducedMotion = () =>
  RESPECT_REDUCED_MOTION && typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** useLayoutEffect on the client, useEffect on the server — avoids SSR warnings. */
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
