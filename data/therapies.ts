/**
 * Therapy directory — content taken from Ojas Brochure.pdf (names, procedures, listed benefits,
 * durations and prices are preserved). Photographs are the brochure's own treatment photographs.
 *
 * Wording note: benefits are reworded from the brochure ("traditionally used to support…") so that no cure or
 * outcome is promised. TODO (doctor review): check every `benefits` and `indications` entry.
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
    benefits: "Traditionally used to support relaxation and ease stress.",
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
      "The steady flow of oil in Shirodhara is traditionally used to support relaxation and a calm mind.",
    indications: ["Stress & anxiety", "Sleep disturbance", "Migraine", "Hair problems", "Neurological problems", "Skin diseases"],
    options: [
      { duration: "30 mins", price: 800 },
      { duration: "45 mins", price: 1000 },
    ],
    durationLabel: "30/45 mins",
    priceLabel: "₹800 / ₹1000",
    image: img("shirodahara-2"),
    imageAlt: "Shirodhara — a steady stream of lukewarm medicated oil on the forehead",
  },
  {
    slug: "netra-seka",
    name: "Netra Seka",
    category: "head-senses",
    procedure:
      "Gently pouring a continuous, thin stream of warm, medicated herbal liquid over the patient's closed eye region from a specific height for a set duration.",
    benefits:
      "Traditionally used to help soothe tired, irritated eyes.",
    options: [{ duration: "20 mins", price: 400 }],
    durationLabel: "20 mins",
    priceLabel: "₹400",
    image: img("netra-seka"),
    imageAlt: "Netra Seka — warm medicated liquid poured over the closed eyes",
  },
  {
    slug: "akshi-tarpana",
    name: "Akshi Tarpana",
    category: "head-senses",
    procedure:
      "A circular wall of black gram dough is built around the eyes to create a well, which is then filled with warm, liquefied medicated ghee while the patient gently blinks.",
    benefits:
      "Traditionally used as support for dry eyes and eye strain.",
    options: [{ duration: "30 mins", price: 600 }],
    durationLabel: "30 mins",
    priceLabel: "₹600",
    image: img("akshi"),
    imageAlt: "Akshi Tarpana — a dough well around the eyes filled with medicated ghee",
  },
  {
    slug: "nasya",
    name: "Nasya",
    category: "head-senses",
    procedure:
      "Applying warm herbal oil drops into each nostril, and gently sniffing the oil upward while massaging your face and neck to ensure absorption.",
    benefits:
      "Traditionally used to support clear nasal passages and to ease head and neck tension, using nourishing herbal oils.",
    options: [{ duration: "30 mins", price: 500 }],
    durationLabel: "30 mins",
    priceLabel: "₹500",
    image: img("nasya-2"),
    imageAlt: "Nasya — warm herbal oil drops applied to the nostrils",
  },
  {
    slug: "abhyangam-sweda",
    name: "Abhyangam + Sweda",
    category: "body-therapies",
    procedure: "Traditional Ayurveda massage therapy with oils according to the body type.",
    benefits:
      "Traditionally used to support circulation, ease fatigue and help the body and mind relax.",
    indications: ["Pains & aches", "Headache", "Muscular problems", "Back pain", "Sleep disturbance"],
    options: [{ duration: "60 mins", price: 1000 }],
    durationLabel: "60 mins",
    priceLabel: "₹1000",
    image: img("a-sweda"),
    imageAlt: "Abhyangam + Sweda — Ayurveda oil therapy chosen according to body type",
  },
  {
    slug: "pada-abhyangam",
    name: "Pada Abhyangam",
    category: "body-therapies",
    procedure: "Traditional Indian foot massage with Ayurveda oils.",
    benefits: "Traditionally used to help ease aches, tension and tiredness in the legs and feet.",
    indications: ["Plantar fasciitis", "Muscular pains", "Swelling on legs & feet", "Peripheral neuropathy"],
    options: [
      { duration: "20 mins", price: 400 },
      { duration: "30 mins", price: 500 },
    ],
    durationLabel: "20/30 mins",
    priceLabel: "₹400 / ₹500",
    image: img("pada-a"),
    imageAlt: "Pada Abhyangam — traditional foot therapy with Ayurveda oils",
  },
  {
    slug: "kizhi-pinda-sweda",
    name: "Kizhi (Pinda Sweda)",
    category: "body-therapies",
    procedure:
      "Massage therapy with warm herbal bags to a local area or for whole body. The effect of Kizhi varies according to the ingredients of the herbs.",
    benefits: "Traditionally used to help ease muscle spasm, stiffness and joint discomfort.",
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
    image: img("kizi"),
    imageAlt: "Kizhi (Pinda Sweda) — warm herbal bags applied to the body",
  },
  {
    slug: "udwarthanam",
    name: "Udwarthanam",
    category: "body-therapies",
    procedure:
      "Massage with a herbal powder preceded by an oil therapy. The therapy strokes are done upwards and against the hair follicles.",
    benefits:
      "An exfoliating therapy, traditionally used to support circulation and as part of weight management care.",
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
    benefits: "Traditionally used to help ease aches and a feeling of heaviness or bloating.",
    indications: ["Obesity", "Pains & aches", "Arthritis", "Musculo-skeletal pains", "Neuro-muscular diseases"],
    options: [{ duration: "45 mins", price: 1000 }],
    durationLabel: "45 mins",
    priceLabel: "₹1000",
    image: img("dhanyamla-dhara-2"),
    imageAlt: "Dhanyamla Dhara — medicated liquid poured over the back from brass vessels",
  },
  {
    slug: "upanaha",
    name: "Upanaha",
    category: "body-therapies",
    procedure:
      "A warm, medicated herbal paste is applied thickly to the affected area, covered with medicinal leaves, and bandaged tightly overnight to induce sweating.",
    benefits:
      "Traditionally used to help ease local stiffness and muscular discomfort, particularly in Vata-related complaints.",
    options: [{ duration: "20 mins", price: 400 }],
    durationLabel: "20 mins",
    priceLabel: "₹400",
    image: img("upanaha-2"),
    imageAlt: "Upanaha — a medicated herbal paste bandaged onto the affected area",
  },
  {
    slug: "kati-basti",
    name: "Kati Basti",
    category: "localised-basti",
    procedure: "A dough dam is built on the lower back to hold warm medicated oil for a set period.",
    benefits:
      "Traditionally used to support the management of lower back pain and muscle stiffness.",
    options: [{ duration: "30 mins", price: 500 }],
    durationLabel: "30 mins",
    priceLabel: "₹500",
    image: img("kati-basti"),
    imageAlt: "Kati Basti — warm medicated oil held in a dough dam on the lower back",
  },
  {
    slug: "greeva-basti",
    name: "Greeva Basti",
    category: "localised-basti",
    procedure:
      "The procedure involves placing a leak-proof dough ring over the back of the neck to form a well, into which warm medicated oil is poured and retained for 15 to 30 minutes.",
    benefits:
      "Traditionally used to support the management of neck pain, stiffness and muscle tightness.",
    options: [{ duration: "30 mins", price: 500 }],
    durationLabel: "30 mins",
    priceLabel: "₹500",
    image: img("Greeva Basti"),
    imageAlt: "Greeva Basti — warm medicated oil held in a dough ring on the neck",
  },
  {
    slug: "janu-basti",
    name: "Janu Basti",
    category: "localised-basti",
    procedure:
      "A circular dough wall is sealed onto the knee, filled with warm herbal oil for 20 to 45 minutes, and followed by a gentle massage.",
    benefits:
      "Traditionally used to support the management of knee discomfort and stiffness, by holding warm medicated oil around the knee joint.",
    options: [{ duration: "30 mins", price: 600 }],
    durationLabel: "30 mins",
    priceLabel: "₹600",
    image: img("janu basti"),
    imageAlt: "Janu Basti — warm herbal oil held in a dough dam around the knee",
  },
  {
    slug: "matra-basti",
    name: "Matra Basti",
    category: "panchakarma",
    procedure:
      "After a light oil massage and heat therapy, a small dose of warm medicated oil or ghee is gently introduced into the rectum using a lubricated enema nozzle while the patient lies on their left side.",
    benefits:
      "Traditionally used in Ayurveda as support for joint discomfort and stiffness and for bowel comfort. Suitability is decided by the doctor.",
    options: [{ duration: "15 mins", price: 500 }],
    durationLabel: "15 mins",
    priceLabel: "₹500",
    image: img("matr basti"),
    imageAlt: "Matra Basti — medicated oil and ghee prepared for the therapy",
  },
  {
    slug: "virechana",
    name: "Virechana",
    category: "panchakarma",
    procedure:
      "A preparatory phase of consuming medicated ghee and undergoing massage, followed by the administration of an herbal purgative to induce controlled elimination.",
    benefits:
      "A classical Ayurvedic purification procedure, traditionally used in Pitta-related complaints, including some skin concerns. Done only under medical guidance.",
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
    benefits: "Traditionally used to help ease muscle tightness, stiffness and local discomfort.",
    options: [{ duration: "15 mins", price: 300 }],
    durationLabel: "15 mins",
    priceLabel: "₹300",
    image: img("Fire Cupping"),
    imageAlt: "Fire Cupping — glass cups placed on the back",
  },
  {
    slug: "full-body-hijama",
    name: "Full Body Hijama",
    category: "other-therapies",
    procedure:
      "Applying heated cups to create suction on specific skin points, making small superficial incisions, and re-applying the cups to gently extract a small amount of blood.",
    benefits: "Traditionally used to support circulation and the management of pain and muscle discomfort.",
    options: [{ duration: "30 mins", price: 1200 }],
    durationLabel: "30 mins",
    priceLabel: "₹1200",
    image: img("fb-hijama"),
    imageAlt: "Full Body Hijama — cups applied across the back",
  },
  {
    slug: "acupuncture",
    name: "Acupuncture",
    category: "other-therapies",
    procedure:
      "Inserting sterile, hair-thin needles through the skin at precise locations to stimulate bodily nerves and tissues, typically causing minimal discomfort.",
    benefits:
      "Used as supportive care in the management of pain and stress.",
    options: [{ duration: "20 mins", price: 200 }],
    durationLabel: "20 mins",
    priceLabel: "₹200",
    image: img("acupuntures"),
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
    benefits: "Intended to support relaxation, muscle comfort and general well-being.",
    options: [{ duration: "75 mins", price: 2000 }],
    durationLabel: "75 mins",
    priceLabel: "₹2000",
    image: img("hw-exp"),
    imageAlt: "Hijama Wellness Experience — full-body massage before Hijama",
  },
  {
    slug: "deep-relaxation-ritual",
    name: "Deep Relaxation Ritual",
    category: "combinations",
    includes: "Full Body Abhyangam + Shirodhara + Steam Bath",
    procedure:
      "This ritual combines a warm oil full-body massage, gentle pouring of oil on the forehead (Shirodhara), and a soothing steam bath.",
    benefits: "Intended to help you unwind, supporting relaxation and restful sleep.",
    options: [{ duration: "90 mins", price: 1700 }],
    durationLabel: "90 mins",
    priceLabel: "₹1700",
    image: img("deep-relaxation"),
    imageAlt: "Deep Relaxation Ritual — warm medicated oil poured over the back",
  },
  {
    slug: "quick-relax",
    name: "Quick Relax",
    category: "combinations",
    includes: "Shiro Abhyangam + Padabhyangam",
    procedure: "This quick combo pairs a soothing head-and-scalp massage with a relaxing foot massage.",
    benefits: "A short session intended to help ease tiredness and support relaxation.",
    options: [{ duration: "40 mins", price: 700 }],
    durationLabel: "40 mins",
    priceLabel: "₹700",
    image: img("quick relax"),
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
    image: img("pain-care"),
    imageAlt: "Pain & Stiffness Care — warm oil therapy along the back",
  },
];

export const getTherapy = (slug: string) => therapies.find((t) => t.slug === slug);
export const therapiesIn = (category: TherapyCategoryId) => therapies.filter((t) => t.category === category);
export const featuredTherapySlugs = ["shirodhara", "kizhi-pinda-sweda", "kati-basti", "abhyangam-sweda", "netra-seka", "acupuncture"];
