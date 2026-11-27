"use client";

import { MotionConfig } from "framer-motion";
import { RESPECT_REDUCED_MOTION } from "@/lib/gsap";

/** Respects the user's reduced-motion setting for every Framer Motion animation (transforms/layout are skipped). */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion={RESPECT_REDUCED_MOTION ? "user" : "never"}>{children}</MotionConfig>;
}
