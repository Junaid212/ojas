export type ConcernIcon =
  | "spine" | "disc" | "joint" | "shoulder" | "vein" | "glucose" | "skin" | "sinus"
  | "head" | "eye" | "digest" | "mind" | "moon" | "hormone" | "hair" | "muscle";

export interface HealthConcern {
  slug: string;
  label: string; // exactly as printed in the Ojas flyer
  icon: ConcernIcon;
  category: string; // ConcernCategory.id
}

export interface ConcernCategory {
  id: string;
  title: string;
  blurb: string;
}

export const concernCategories: ConcernCategory[] = [
  { id: "musculoskeletal", title: "Spine, Joints & Muscles", blurb: "Pain, stiffness and mobility concerns." },
  { id: "circulation", title: "Circulation & Metabolism", blurb: "Vascular and metabolic care." },
  { id: "skin-hair", title: "Skin & Hair", blurb: "Concerns of the skin, scalp and hair." },
  { id: "head-senses", title: "Head, Eyes & Sinuses", blurb: "Head, eye and sinus concerns." },
  { id: "digestive", title: "Digestive Health", blurb: "Gut and digestion." },
  { id: "mind-sleep", title: "Mind & Sleep", blurb: "Stress, mood and rest." },
  { id: "hormonal", title: "Hormonal Health", blurb: "Hormonal and reproductive concerns." },
];

export const healthConcerns: HealthConcern[] = [
  { slug: "cervical-spondylosis-neck-pain", label: "Cervical spondylosis & neck pain", icon: "spine", category: "musculoskeletal" },
  { slug: "low-back-pain-sciatica", label: "Low back pain & sciatica", icon: "spine", category: "musculoskeletal" },
  { slug: "disc-prolapse", label: "Disc prolapse", icon: "disc", category: "musculoskeletal" },
  { slug: "fibromyalgia", label: "Fibromyalgia", icon: "muscle", category: "musculoskeletal" },
  { slug: "joint-pain-arthritis", label: "Joint pain & arthritis (Rheumatoid & Osteoarthritis)", icon: "joint", category: "musculoskeletal" },
  { slug: "frozen-shoulder", label: "Frozen shoulder", icon: "shoulder", category: "musculoskeletal" },
  { slug: "varicose-veins", label: "Varicose veins", icon: "vein", category: "circulation" },
  { slug: "diabetic-care", label: "Diabetic care", icon: "glucose", category: "circulation" },
  { slug: "acne-pimples", label: "Acne & pimples", icon: "skin", category: "skin-hair" },
  { slug: "psoriasis-eczema", label: "Psoriasis & Eczema", icon: "skin", category: "skin-hair" },
  { slug: "hair-fall-dandruff", label: "Hair fall & dandruff", icon: "hair", category: "skin-hair" },
  { slug: "sinusitis-allergy", label: "Sinusitis & Allergy", icon: "sinus", category: "head-senses" },
  { slug: "migraine", label: "Migraine", icon: "head", category: "head-senses" },
  { slug: "dry-eye-eye-strain", label: "Dry eye syndrome & Eye strain", icon: "eye", category: "head-senses" },
  { slug: "digestive-disorder", label: "Digestive disorder (hyper acidity, constipation, IBS)", icon: "digest", category: "digestive" },
  { slug: "stress-management", label: "Stress management (depression, anxiety)", icon: "mind", category: "mind-sleep" },
  { slug: "insomnia", label: "Insomnia", icon: "moon", category: "mind-sleep" },
  { slug: "pcos-pmos", label: "PCOS / PMOS", icon: "hormone", category: "hormonal" },
];
