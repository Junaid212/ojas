export interface ClinicalService {
  slug: string;
  title: string; // as printed in the flyer
  summary: string;
  covers: string[];
  icon: "stethoscope" | "leaf" | "compass" | "shield" | "droplets" | "scale";
}

/**
 * Service names are from Ojas Flyer.pdf. Descriptions are general explanations of each service —
 * no credentials, doctor names or outcomes are claimed. Replace with client copy when supplied.
 */
export const clinicalServices: ClinicalService[] = [
  {
    slug: "doctor-consultation",
    title: "Doctor Consultation",
    icon: "stethoscope",
    summary:
      "The starting point of care at Ojas: an unhurried consultation to understand your health history, body constitution, lifestyle, diet and individual concerns.",
    covers: ["Health history", "Body constitution", "Lifestyle & diet", "Your individual concerns"],
  },
  {
    slug: "personalised-diet-program",
    title: "Personalised Diet Program",
    icon: "leaf",
    summary:
      "Dietary guidance shaped around the individual, not a generic chart — supporting the care plan with everyday food choices.",
    covers: ["Guidance based on your constitution", "Aligned with your health concerns", "Practical for daily life"],
  },
  {
    slug: "lifestyle-recommendations",
    title: "Lifestyle Recommendations",
    icon: "compass",
    summary:
      "Supportive lifestyle practices that help sustain well-being beyond the clinic — because health is shaped in the everyday.",
    covers: ["Daily routine guidance", "Supportive practices", "Sustainable habits"],
  },
  {
    slug: "immunity-boost-program",
    title: "Immunity Boost Program",
    icon: "shield",
    summary:
      "A programme built around the Ayurvedic idea of Ojas — the vitality, strength and resilience associated with immunity.",
    covers: ["Individually planned", "Combines therapies with diet & lifestyle", "Supports resilience"],
  },
  {
    slug: "detox-program",
    title: "Detox Program",
    icon: "droplets",
    summary:
      "A structured programme drawing on Ayurvedic purification principles, advised after consultation and assessment.",
    covers: ["Advised after assessment", "Traditional purification principles", "Guided from start to finish"],
  },
  {
    slug: "weight-loss-management",
    title: "Weight Loss Management",
    icon: "scale",
    summary:
      "Individual weight management that looks at constitution, diet and lifestyle together rather than quick fixes.",
    covers: ["Constitution-aware plan", "Diet & lifestyle support", "Long-term focus"],
  },
];

export const assessmentFactors = [
  { title: "Health history", text: "Past and present health, in context." },
  { title: "Body constitution", text: "The individual nature that shapes how you respond." },
  { title: "Lifestyle", text: "Sleep, work, movement and routine." },
  { title: "Diet", text: "What, when and how you eat." },
  { title: "Individual concerns", text: "The reasons you came — heard in full." },
];
