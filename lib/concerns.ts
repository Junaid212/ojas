import { therapies, type Therapy } from "@/data/therapies";

/** Keywords used to find therapies whose brochure text mentions a concern. Purely a lookup — no claims are added. */
const keywords: Record<string, string[]> = {
  "cervical-spondylosis-neck-pain": ["spondylosis", "neck pain"],
  "low-back-pain-sciatica": ["back pain", "sciatica"],
  "fibromyalgia": ["fibromyalgia"],
  "joint-pain-arthritis": ["arthritis", "joint pain"],
  "frozen-shoulder": ["frozen shoulder"],
  "psoriasis-eczema": ["skin"],
  "hair-fall-dandruff": ["hair"],
  "sinusitis-allergy": ["sinus"],
  "migraine": ["migraine"],
  "dry-eye-eye-strain": ["dry eye", "eye strain"],
  "stress-management": ["stress", "anxiety"],
  "insomnia": ["sleep"],
};

export function relatedTherapies(concernSlug: string, limit = 4): Therapy[] {
  const keys = keywords[concernSlug];
  if (!keys) return [];
  return therapies
    .filter((t) => t.category !== "combinations" && t.slug !== "cupping")
    .filter((t) => {
      const hay = `${t.benefits} ${(t.indications ?? []).join(" ")}`.toLowerCase();
      return keys.some((k) => hay.includes(k));
    })
    .slice(0, limit);
}
