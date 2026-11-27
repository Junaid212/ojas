import Image from "next/image";
import Link from "next/link";
import { brand } from "@/data/brand";
import { cn } from "@/lib/utils";

/** The actual Ojas logo (extracted from the brochure), proportions preserved. */
export function Logo({
  variant = "default",
  className,
  priority,
  asLink = true,
}: {
  variant?: "default" | "light";
  className?: string; // controls height, e.g. "h-12"
  priority?: boolean;
  asLink?: boolean;
}) {
  const img = (
    <Image
      src={variant === "light" ? brand.logo.light : brand.logo.default}
      alt="OJAS — Ayurveda & Holistic Healing"
      width={brand.logo.width}
      height={brand.logo.height}
      priority={priority}
      className={cn("h-12 w-auto", className)}
    />
  );
  if (!asLink) return img;
  return (
    <Link href="/" aria-label="OJAS — home" className="inline-block">
      {img}
    </Link>
  );
}
