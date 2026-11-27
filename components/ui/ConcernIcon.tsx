import {
  Bone, Disc3, Activity, Accessibility, Droplet, TestTube, ScanFace, Wind, Zap, Eye,
  Utensils, Brain, Moon, Flower2, Waves, Hand, type LucideIcon,
} from "lucide-react";
import type { ConcernIcon as Icon } from "@/data/healthConcerns";

const map: Record<Icon, LucideIcon> = {
  spine: Bone,
  disc: Disc3,
  joint: Activity,
  shoulder: Accessibility,
  vein: Droplet,
  glucose: TestTube,
  skin: ScanFace,
  sinus: Wind,
  head: Zap,
  eye: Eye,
  digest: Utensils,
  mind: Brain,
  moon: Moon,
  hormone: Flower2,
  hair: Waves,
  muscle: Hand,
};

export function ConcernIcon({ name, className }: { name: Icon; className?: string }) {
  const C = map[name];
  return <C className={className} aria-hidden strokeWidth={1.5} />;
}
