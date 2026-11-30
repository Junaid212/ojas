/**
 * Therapy directory — content taken from Ojas Brochure.pdf (names, procedures, listed benefits,
 * durations and prices are preserved). Photographs are the brochure's own treatment photographs.
 *
 * Wording note: where the brochure says a therapy is "effective in treating" something, the site says
 * "traditionally indicated in" so that no cure or outcome is promised.
 */

export type TherapyCategoryId =
  | "head-senses"
  | "body-therapies"
  | "localised-basti"
  | "panchakarma"
  | "other-therapies"
  | "combinations";

export interface TherapyCategory {
  id: TherapyCategoryId;
  title: string;
  blurb: string;
  group: "Ayurvedic therapies" | "Other therapies" | "Treatment combinations";
}

export const therapyCategories: TherapyCategory[] = [
  {
    id: "head-senses",
    title: "Head, Eye & Sensory Therapies",
    blurb: "Therapies for the head, scalp, eyes and nasal passages.",
    group: "Ayurvedic therapies",
  },
  {
    id: "body-therapies",
    title: "Body & Musculoskeletal Therapies",
    blurb: "Oil, herbal-bag and medicated-liquid therapies for the body, back, limbs and joints.",
    group: "Ayurvedic therapies",
  },
  {
    id: "localised-basti",
    title: "Localised Basti Therapies",
    blurb: "Warm medicated oil retained over the spine, neck and knee.",
    group: "Ayurvedic therapies",
  },
  {
    id: "panchakarma",
    title: "Panchakarma & Internal Therapies",
    blurb: "Classical purification and internal oleation therapies, advised under medical guidance.",
    group: "Ayurvedic therapies",
  },
  {
    id: "other-therapies",
    title: "Cupping & Acupuncture",
    blurb: "Supportive therapies that complement Ayurvedic care.",
    group: "Other therapies",
  },
  {
    id: "combinations",
    title: "Treatment Combinations",
    blurb: "Therapies combined into structured sessions.",
    group: "Treatment combinations",
  },
];

export interface TherapyOption {
  duration: string; // e.g. "30 mins"
  price: number; // INR
}

export interface Therapy {
  slug: string;
  name: string; // exactly as printed in the brochure
  category: TherapyCategoryId;
  procedure: string;
  benefits: string;
  /** "Indicated in" list from the brochure, where given. */
  indications?: string[];
  /** Included therapies (combinations only). */
  includes?: string;
  options: TherapyOption[]; // empty = not listed in the brochure
  durationLabel: string; // as printed
  priceLabel: string; // as printed
  priceNote?: string;
  image: string;
  imageAlt: string;
}

const img = (slug: string) => `/images/therapies/${slug}.webp`;

export const therapies: Therapy[] = [
  // ───────────────────────── Ayurvedic therapies ─────────────────────────
  {
    slug: "shiro-abhyangam",
    name: "Shiro Abhyangam",
    category: "head-senses",
    procedure: "A traditional Indian head and neck massage with Ayurveda oils.",
    benefits: "Reduces stress & anxiety.",
    indications: ["Sleep disturbance", "Migraine headaches", "Hair problems", "Neurological conditions", "Scalp problems"],
    options: [{ duration: "20 mins", price: 400 }],
    durationLabel: "20 mins",
    priceLabel: "₹400",
    image: img("shiro-abhyangam"),
    imageAlt: "Shiro Abhyangam — head and scalp therapy with Ayurveda oils",
  },
  {
    slug: "shirodhara",
    name: "Shirodhara",
    category: "head-senses",
    procedure:
      "This unique therapy of Kerala, in which a steady stream of lukewarm medicated oil flows on the forehead in a specific pattern.",
    benefits:
      "The dripping process of Shirodhara has special effects on the nervous system & neuro-endocrinal physiology.",
    indications: ["Stress & anxiety", "Sleep disturbance", "Migraine", "Hair problems", "Neurological problems", "Skin diseases"],
    options: [
      { duration: "30 mins", price: 800 },
      { duration: "45 mins", price: 1000 },
    ],
    durationLabel: "30/45 mins",
    priceLabel: "₹800 / ₹1000",
    image: img("shirodhara"),
    imageAlt: "Shirodhara — a steady stream of lukewarm medicated oil on the forehead",
  },
  {
    slug: "netra-seka",
    name: "Netra Seka",
    category: "head-senses",
    procedure:
      "Gently pouring a continuous, thin stream of warm, medicated herbal liquid over the patient's closed eye region from a specific height for a set duration.",
    benefits:
      "Helps soothe eye fatigue, relieve irritation, reduce redness, and manage inflammatory discharge from minor conditions like allergic conjunctivitis.",
    options: [{ duration: "20 mins", price: 400 }],
    durationLabel: "20 mins",
    priceLabel: "₹400",
    image: img("netra"),
    imageAlt: "Netra Seka — warm medicated liquid poured over the closed eyes",
  },
  {
    slug: "akshi-tarpana",
    name: "Akshi Tarpana",
    category: "head-senses",
    procedure:
      "A circular wall of black gram dough is built around the eyes to create a well, which is then filled with warm, liquefied medicated ghee while the patient gently blinks.",
    benefits:
      "It relieves dry eye syndrome, reduces eye strain, and strengthens optic nerves to improve overall vision clarity.",
    options: [{ duration: "30 mins", price: 600 }],
    durationLabel: "30 mins",
    priceLabel: "₹600",
    image: img("akshi-tarpana"),
    imageAlt: "Akshi Tarpana — a dough well around the eyes filled with medicated ghee",
  },
  {
    slug: "nasya",
    name: "Nasya",
    category: "head-senses",
    procedure:
      "Applying warm herbal oil drops into each nostril, and gently sniffing the oil upward while massaging your face and neck to ensure absorption.",
    benefits:
      "Nasya clears the sinus passages, sharpens the senses, and relieves head and neck tension by delivering nourishing herbal oils directly through the nasal pathways.",
    options: [{ duration: "30 mins", price: 500 }],
    durationLabel: "30 mins",
    priceLabel: "₹500",
    image: img("nasya"),
    imageAlt: "Nasya — warm herbal oil drops applied to the nostrils",
  },
  {
    slug: "abhyangam-sweda",
    name: "Abhyangam + Sweda",
    category: "body-therapies",
    procedure: "Traditional Ayurveda massage therapy with oils according to the body type.",
    benefits:
      "Improves blood circulation, reduces fatigue, increases immunity, improves sensory functions, improves complexion, prevents early degeneration and relaxes mind.",
    indications: ["Pains & aches", "Headache", "Muscular problems", "Back pain", "Sleep disturbance"],
    options: [{ duration: "60 mins", price: 1000 }],
    durationLabel: "60 mins",
    priceLabel: "₹1000",
    image: img("abhyangam"),
    imageAlt: "Abhyangam + Sweda — Ayurveda oil therapy chosen according to body type",
  },
  {
    slug: "pada-abhyangam",
    name: "Pada Abhyangam",
    category: "body-therapies",
    procedure: "Traditional Indian foot massage with Ayurveda oils.",
    benefits: "Provides the means to ease aches, tensions & swelling on legs & feet.",
    indications: ["Plantar fasciitis", "Muscular pains", "Swelling on legs & feet", "Peripheral neuropathy"],
    options: [
      { duration: "20 mins", price: 400 },
      { duration: "30 mins", price: 500 },
    ],
    durationLabel: "20/30 mins",
    priceLabel: "₹400 / ₹500",
    image: img("pada-abhyangam"),
    imageAlt: "Pada Abhyangam — traditional foot therapy with Ayurveda oils",
  },
  {
    slug: "kizhi-pinda-sweda",
    name: "Kizhi (Pinda Sweda)",
    category: "body-therapies",
    procedure:
      "Massage therapy with warm herbal bags to a local area or for whole body. The effect of Kizhi varies according to the ingredients of the herbs.",
    benefits: "Good for relieving spasm and stiffness of muscles, strengthen muscles and relieves joint pain.",
    indications: [
      "Back pain", "Arthritis", "Spondylosis", "Frozen shoulder", "Plantar fasciitis", "Tennis elbow",
      "Neurological problems", "Muscular pains", "Fibromyalgia", "Paralysis", "Sciatica", "Parkinson's disease",
    ],
    options: [
      { duration: "30 mins", price: 500 },
      { duration: "45 mins", price: 1000 },
    ],
    durationLabel: "30/45 mins",
    priceLabel: "₹500 / ₹1000",
    image: img("kizhi"),
    imageAlt: "Kizhi (Pinda Sweda) — warm herbal bags applied to the body",
  },
  {
    slug: "udwarthanam",
    name: "Udwarthanam",
    category: "body-therapies",
    procedure:
      "Massage with a herbal powder preceded by an oil therapy. The therapy strokes are done upwards and against the hair follicles.",
    benefits:
      "This therapy exfoliates like a scrub, breaks cellulite, depletes fat, strengthens the muscles, removes impurities, dead skin cells and stimulates circulation.",
    indications: ["Overweight and obesity", "Musculoskeletal pains & aches", "Motor neuron disease", "Muscular dystrophy"],
    options: [{ duration: "60 mins", price: 1200 }],
    durationLabel: "60 mins",
    priceLabel: "₹1200",
    image: img("udwarthanam"),
    imageAlt: "Udwarthanam — herbal powder massage",
  },
  {
    slug: "dhanyamla-dhara",
    name: "Dhanyamla Dhara",
    category: "body-therapies",
    procedure:
      "Fermented medicated liquid having sharp & hot potency is poured over the body as a gentle stream using tailed brass vessels, along with gentle massage.",
    benefits: "Reduces pains and aches and reduces bloating and water retention.",
    indications: ["Obesity", "Pains & aches", "Arthritis", "Musculo-skeletal pains", "Neuro-muscular diseases"],
    options: [{ duration: "45 mins", price: 1000 }],
    durationLabel: "45 mins",
    priceLabel: "₹1000",
    image: img("dhanyamla-dhara"),
    imageAlt: "Dhanyamla Dhara — medicated liquid poured over the back from brass vessels",
  },
  {
    slug: "upanaha",
    name: "Upanaha",
    category: "body-therapies",
    procedure:
      "A warm, medicated herbal paste is applied thickly to the affected area, covered with medicinal leaves, and bandaged tightly overnight to induce sweating and deep tissue healing.",
    benefits:
      "Reduces inflammation, relieves joint stiffness, alleviates deep muscular pain, and pacifies localized Vata disorders.",
    options: [{ duration: "20 mins", price: 400 }],
    durationLabel: "20 mins",
    priceLabel: "₹400",
    image: img("upanaha"),
    imageAlt: "Upanaha — a medicated herbal paste bandaged onto the affected area",
  },
  {
    slug: "kati-basti",
    name: "Kati Basti",
    category: "localised-basti",
    procedure: "A dough dam is built on the lower back to hold warm medicated oil for a set period.",
    benefits:
      "This relieves chronic pain, ease muscle stiffness, improve local blood circulation, and nourish the spinal tissues.",
    options: [{ duration: "30 mins", price: 500 }],
    durationLabel: "30 mins",
    priceLabel: "₹500",
    image: img("kati"),
    imageAlt: "Kati Basti — warm medicated oil held in a dough dam on the lower back",
  },
  {
    slug: "greeva-basti",
    name: "Greeva Basti",
    category: "localised-basti",
    procedure:
      "The procedure involves placing a leak-proof dough ring over the back of the neck to form a well, into which warm medicated oil is poured and retained for 15 to 30 minutes.",
    benefits:
      "This relieves neck pain, stiffness, and muscle spasms while improving joint flexibility and local blood circulation.",
    options: [{ duration: "30 mins", price: 500 }],
    durationLabel: "30 mins",
    priceLabel: "₹500",
    image: img("greeva-basti"),
    imageAlt: "Greeva Basti — warm medicated oil held in a dough ring on the neck",
  },
  {
    slug: "janu-basti",
    name: "Janu Basti",
    category: "localised-basti",
    procedure:
      "A circular dough wall is sealed onto the knee, filled with warm herbal oil for 20 to 45 minutes, and followed by a gentle massage.",
    benefits:
      "This relieves knee pain, reduces inflammation, improves joint flexibility, and nourishes surrounding tissues by pooling warm medicated oil inside a dough dam built around the knee joint.",
    options: [{ duration: "30 mins", price: 600 }],
    durationLabel: "30 mins",
    priceLabel: "₹600",
    image: img("janu-basti"),
    imageAlt: "Janu Basti — warm herbal oil held in a dough dam around the knee",
  },
  {
    slug: "matra-basti",
    name: "Matra Basti",
    category: "panchakarma",
    procedure:
      "After a light oil massage and heat therapy, a small dose of warm medicated oil or ghee is gently introduced into the rectum using a lubricated enema nozzle while the patient lies on their left side.",
    benefits:
      "This relieves chronic joint pain and stiffness, lubricates the colon, and strengthens bodily tissues without requiring strict dietary or lifestyle restrictions.",
    options: [{ duration: "15 mins", price: 500 }],
    durationLabel: "15 mins",
    priceLabel: "₹500",
    image: img("matra-basti"),
    imageAlt: "Matra Basti — medicated oil and ghee prepared for the therapy",
  },
  {
    slug: "virechana",
    name: "Virechana",
    category: "panchakarma",
    procedure:
      "A preparatory phase of consuming medicated ghee and undergoing massage, followed by the administration of an herbal purgative to induce controlled elimination.",
    benefits:
      "Eliminates excess Pitta dosha from the body to purify the blood, detoxify the liver, and clear up chronic skin disorders.",
    options: [
      { duration: "5 days", price: 2500 },
      { duration: "8 days", price: 3500 },
      { duration: "11 days", price: 4500 },
    ],
    durationLabel: "5/8/11 days",
    priceLabel: "₹2500 / ₹3500 / ₹4500",
    priceNote: "+ Medical charges",
    image: img("virechana"),
    imageAlt: "Virechana — a medicated preparation taken as part of the purification programme",
  },

  // ───────────────────────── Other therapies ─────────────────────────
  {
    slug: "cupping",
    name: "Cupping",
    category: "other-therapies",
    procedure:
      "Cupping therapy is an ancient alternative medicine technique that uses specialized cups placed on the skin to create a vacuum or suction force.",
    benefits: "See Fire Cupping and Full Body Hijama for listed procedures, durations and fees.",
    options: [],
    durationLabel: "See below",
    priceLabel: "See below",
    image: img("cupping"),
    imageAlt: "Glass cups used in cupping therapy",
  },
  {
    slug: "fire-cupping",
    name: "Fire Cupping",
    category: "other-therapies",
    procedure:
      "The procedure involves briefly inserting a flame into a glass cup to create a vacuum, then quickly placing the cup onto the skin to draw the tissue upward.",
    benefits: "Traditionally used to ease muscle tightness, improves blood circulation, stiffness, and localized discomfort.",
    options: [{ duration: "15 mins", price: 300 }],
    durationLabel: "15 mins",
    priceLabel: "₹300",
    image: img("fire-cupping"),
    imageAlt: "Fire Cupping — glass cups placed on the back",
  },
  {
    slug: "full-body-hijama",
    name: "Full Body Hijama",
    category: "other-therapies",
    procedure:
      "Applying heated cups to create suction on specific skin points, making small superficial incisions, and re-applying the cups to gently extract a small amount of blood.",
    benefits: "Helps detoxify the body, boost blood circulation, and alleviate pain by drawing out stagnant fluids.",
    options: [{ duration: "30 mins", price: 1200 }],
    durationLabel: "30 mins",
    priceLabel: "₹1200",
    image: img("full-body-hijama"),
    imageAlt: "Full Body Hijama — cups applied across the back",
  },
  {
    slug: "acupuncture",
    name: "Acupuncture",
    category: "other-therapies",
    procedure:
      "Inserting sterile, hair-thin needles through the skin at precise locations to stimulate bodily nerves and tissues, typically causing minimal discomfort.",
    benefits:
      "Benefits your health by stimulating specific anatomical points to relieve chronic pain, reduce stress, and improve overall systemic balance.",
    options: [{ duration: "20 mins", price: 200 }],
    durationLabel: "20 mins",
    priceLabel: "₹200",
    image: img("Acupuncture"),
    imageAlt: "Acupuncture — fine sterile needles placed along the back",
  },

  // ───────────────────────── Treatment combinations ─────────────────────────
  {
    slug: "hijama-wellness-experience",
    name: "Hijama Wellness Experience",
    category: "combinations",
    includes: "Full Body Massage + Full Body Hijama",
    procedure:
      "Begins with a relaxing full-body massage to loosen tight muscles and calm the nervous system, followed by Hijama (wet cupping) at selected points across the body.",
    benefits: "Support deep relaxation, improved circulation, muscle relief, and overall wellness.",
    options: [{ duration: "75 mins", price: 2000 }],
    durationLabel: "75 mins",
    priceLabel: "₹2000",
    image: img("hijama-wellness-experience"),
    imageAlt: "Hijama Wellness Experience — full-body massage before Hijama",
  },
  {
    slug: "deep-relaxation-ritual",
    name: "Deep Relaxation Ritual",
    category: "combinations",
    includes: "Full Body Abhyangam + Shirodhara + Steam Bath",
    procedure:
      "This ritual combines a warm oil full-body massage, gentle pouring of oil on the forehead (Shirodhara), and a soothing steam bath.",
    benefits: "Reduces stress, calms the mind, supports better sleep, and leaves the body deeply relaxed.",
    options: [{ duration: "90 mins", price: 1700 }],
    durationLabel: "90 mins",
    priceLabel: "₹1700",
    image: img("deep-relaxation-ritual"),
    imageAlt: "Deep Relaxation Ritual — warm medicated oil poured over the back",
  },
  {
    slug: "quick-relax",
    name: "Quick Relax",
    category: "combinations",
    includes: "Shiro Abhyangam + Padabhyangam",
    procedure: "This quick combo pairs a soothing head-and-scalp massage with a relaxing foot massage.",
    benefits: "Reduces stress, eases mental fatigue, supports better sleep, and refreshes the body in a short time.",
    options: [{ duration: "40 mins", price: 700 }],
    durationLabel: "40 mins",
    priceLabel: "₹700",
    image: img("quick-relax"),
    imageAlt: "Quick Relax — head and scalp therapy",
  },
  {
    slug: "pain-and-stiffness-care",
    name: "Pain & Stiffness Care",
    category: "combinations",
    includes: "Abhyangam + Kizhi / Pinda Sweda",
    procedure:
      "This combo starts with a warm oil full-body massage, followed by Kizhi or Pinda Sweda over painful or stiff areas.",
    benefits: "Eases pain, reduces stiffness, improves mobility, and relaxes tight muscles.",
    options: [{ duration: "90 mins", price: 1700 }],
    durationLabel: "90 mins",
    priceLabel: "₹1700",
    image: img("pain-and-stiffness-care"),
    imageAlt: "Pain & Stiffness Care — warm oil therapy along the back",
  },
];

export const getTherapy = (slug: string) => therapies.find((t) => t.slug === slug);
export const therapiesIn = (category: TherapyCategoryId) => therapies.filter((t) => t.category === category);
export const featuredTherapySlugs = ["shirodhara", "kizhi-pinda-sweda", "kati-basti", "abhyangam-sweda", "netra-seka", "acupuncture"];
