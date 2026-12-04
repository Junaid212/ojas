"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "gold" | "ivory" | "forest" | "ghost-light" | "ghost-dark" | "brand-green";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-forest-deep hover:bg-[#c4aa75] shadow-[0_10px_30px_-12px_rgba(181,154,100,0.8)]",
  ivory: "bg-ivory text-forest hover:bg-white",
  forest: "bg-forest text-ivory hover:bg-botanical shadow-[0_10px_30px_-14px_rgba(24,61,43,0.8)]",
  "brand-green": "bg-brand-green text-white hover:bg-brand-green/80",
  "ghost-light": "border border-ivory/40 text-ivory hover:bg-ivory/10 hover:border-ivory/70",
  "ghost-dark": "border border-forest/30 text-forest hover:bg-forest hover:text-ivory",
};

interface Props {
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  type?: "button" | "submit";
  variant?: Variant;
  arrow?: boolean;
  external?: boolean;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}

export function Button({
  href,
  onClick,
  type = "button",
  variant = "brand-green",
  arrow = true,
  external,
  disabled,
  className,
  children,
  ariaLabel,
}: Props) {
  const cls = cn(
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-[0.95rem] font-medium tracking-wide transition-colors duration-300 disabled:opacity-60",
    variants[variant],
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />}
    </>
  );

  const motionProps = { whileHover: { y: -2 }, whileTap: { scale: 0.97 }, transition: { type: "spring", stiffness: 380, damping: 22 } } as const;

  if (href) {
    const isExternal = external || /^(https?:|tel:|mailto:)/.test(href);
    return (
      <motion.span className="inline-block" {...motionProps}>
        {isExternal ? (
          <a href={href} onClick={onClick} className={cls} aria-label={ariaLabel} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {inner}
          </a>
        ) : (
          <Link href={href} onClick={onClick} className={cls} aria-label={ariaLabel}>
            {inner}
          </Link>
        )}
      </motion.span>
    );
  }
  return (
    <motion.button type={type} onClick={onClick} disabled={disabled} className={cls} aria-label={ariaLabel} {...motionProps}>
      {inner}
    </motion.button>
  );
}
