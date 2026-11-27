"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { registerGsap } from "@/lib/gsap";

// Becomes true after the first client mount. The server never runs effects, so SSR + first hydration
// both render without an inline "hidden" style (content is visible without JS, no hydration mismatch);
// every later client-side navigation then gets the entrance transition.
let hydrated = false;

/** Route transition — this file re-mounts on every navigation. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [skip] = useState(() => !hydrated);
  useEffect(() => {
    hydrated = true;
    // after the entrance transition settles, re-measure every scroll animation on the new page
    const t = window.setTimeout(() => registerGsap().ScrollTrigger.refresh(), 700);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <motion.div
      initial={skip ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
