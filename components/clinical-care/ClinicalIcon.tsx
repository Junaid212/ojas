import { Stethoscope, Leaf, Compass, ShieldCheck, Droplets, Scale, type LucideIcon } from "lucide-react";
import type { ClinicalService } from "@/data/clinicalCare";

const map: Record<ClinicalService["icon"], LucideIcon> = {
  stethoscope: Stethoscope,
  leaf: Leaf,
  compass: Compass,
  shield: ShieldCheck,
  droplets: Droplets,
  scale: Scale,
};

export function ClinicalIcon({ name, className }: { name: ClinicalService["icon"]; className?: string }) {
  const C = map[name];
  return <C className={className} aria-hidden strokeWidth={1.5} />;
}
