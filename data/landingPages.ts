import type { Faq } from "@/lib/seo";

/**
 * Service and condition pages.
 *
 * Every page starts with `reviewed: false`: it is live and linked, but marked "noindex" and left out of the
 * sitemap, so unreviewed medical copy is not offered to search engines. Once the doctor has checked a page's
 * text (see the TODOs), set `reviewed: true`.
 */
export interface LandingPage {
  slug: string;
  path: string;
  reviewed: boolean;
  crumb: string;
  parent: { name: string; path: string };
  /** The H1 is `eyebrow` + `heading`. */
  eyebrow: string;
  heading: string;
  title: string;
  description: string;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
  therapySlugs: string[];
  faqs: Faq[];
  related: { href: string; label: string }[];
}

const services = { name: "Services", path: "/services" };
const care = { name: "Clinical Care", path: "/clinical-care" };

const consultFirst: Faq = {
  q: "How do I book a consultation in Mangalore?",
  a: "Call or message +91 9740656699 on WhatsApp, or use the enquiry form on the contact page.",
};
const notReplacement: Faq = {
  q: "Should I stop my current medicines or treatment?",
  a: "No. Do not stop or change prescribed medicines without speaking to the doctor who prescribed them. Tell us about everything you are taking during your consultation.",
};

export const landingPages: LandingPage[] = [
  {
    slug: "panchakarma",
    path: "/services/panchakarma",
    reviewed: false,
    crumb: "Panchakarma",
    parent: services,
    eyebrow: "Panchakarma treatment in Mangalore",
    heading: "Panchakarma, advised after consultation",
    title: "Panchakarma Treatment in Mangalore | OJAS Ayurveda",
    description: "Panchakarma treatment at OJAS, Mangalore: classical Ayurvedic therapies advised after a consultation and planned around your individual needs.",
    sections: [
      // TODO (doctor review): all body copy in this page.
      {
        heading: "What is Panchakarma?",
        paragraphs: ["Panchakarma is the name for a group of classical Ayurvedic purification procedures. It is not a single treatment, and not every procedure is suitable for every person."],
      },
      {
        heading: "How a programme is planned",
        paragraphs: ["Care begins with an individual assessment. Whether any procedure is appropriate, and which one, is decided after consultation."],
        list: ["Health history and current concerns", "Body constitution", "Diet and daily routine", "Preparation and follow-up guidance"],
      },
    ],
    therapySlugs: ["virechana", "matra-basti", "nasya"],
    faqs: [
      { q: "Is Panchakarma suitable for everyone?", a: "No. Suitability depends on your age, health history and current condition, and is assessed during a consultation." },
      { q: "How long does a programme take?", a: "It depends on the procedure. For example, Virechana is listed at 5, 8 or 11 days. Your plan is discussed after assessment." },
      notReplacement,
      consultFirst,
    ],
    related: [
      { href: "/services/ayurvedic-consultation", label: "Ayurvedic doctor consultation in Mangalore" },
      { href: "/services/shirodhara", label: "Shirodhara therapy in Mangalore" },
      { href: "/services/abhyangam-sweda", label: "Abhyangam with Sweda in Mangalore" },
    ],
  },
  {
    slug: "ayurvedic-consultation",
    path: "/services/ayurvedic-consultation",
    reviewed: false,
    crumb: "Ayurvedic Consultation",
    parent: services,
    eyebrow: "Ayurvedic doctor in Mangalore",
    heading: "An unhurried consultation, where care begins",
    title: "Ayurvedic Doctor Consultation in Mangalore | OJAS",
    description: "Consult an Ayurvedic doctor at OJAS, Mangalore. Your health history, constitution, lifestyle, diet and concerns are understood before care is advised.",
    sections: [
      // TODO (doctor review): body copy. Add the doctor's name, qualification, consultation fee and duration.
      {
        heading: "What the consultation looks at",
        paragraphs: ["Every individual is different, so the consultation looks at the person as a whole."],
        list: ["Health history", "Body constitution", "Lifestyle", "Diet", "Individual concerns"],
      },
      {
        heading: "What happens next",
        paragraphs: ["Where appropriate, you may be advised diet and lifestyle guidance, a care programme or traditional therapies. Nothing is recommended before your needs are understood."],
      },
    ],
    therapySlugs: [],
    faqs: [
      { q: "What should I bring to my first consultation?", a: "Bring any recent medical reports and a list of the medicines and supplements you are taking." },
      notReplacement,
      consultFirst,
    ],
    related: [
      { href: "/clinical-care", label: "Ayurvedic clinical care programmes" },
      { href: "/services/panchakarma", label: "Panchakarma treatment in Mangalore" },
      { href: "/contact", label: "Contact the OJAS clinic in Mangalore" },
    ],
  },
  {
    slug: "back-pain",
    path: "/conditions/back-pain",
    reviewed: false,
    crumb: "Back Pain",
    parent: care,
    eyebrow: "Ayurvedic care for back pain in Mangalore",
    heading: "Support for back pain and stiffness",
    title: "Ayurvedic Care for Back Pain in Mangalore | OJAS",
    description: "Ayurvedic support for back pain and stiffness at OJAS, Mangalore: consultation, traditional therapies and lifestyle guidance suited to you.",
    sections: [
      // TODO (doctor review): body copy, warning signs and the choice of therapies.
      {
        heading: "Understanding your back pain",
        paragraphs: ["Back pain has many possible causes. A consultation looks at when it started, what affects it, your work and movement habits, and any reports you already have."],
      },
      {
        heading: "When to seek medical care urgently",
        paragraphs: ["Get urgent medical attention if back pain follows a fall or accident, or comes with fever, numbness, weakness in the legs, or loss of bladder or bowel control."],
      },
    ],
    therapySlugs: ["kati-basti", "abhyangam-sweda", "kizhi-pinda-sweda"],
    faqs: [
      { q: "Which therapy is used for back pain?", a: "That depends on your assessment. Therapies such as Kati Basti, Abhyangam or Kizhi may be considered where appropriate." },
      { q: "Can Ayurveda guarantee relief from back pain?", a: "No treatment can guarantee a result. Care is planned individually and your response is reviewed." },
      notReplacement,
      consultFirst,
    ],
    related: [
      { href: "/services/kati-basti", label: "Kati Basti therapy for the lower back" },
      { href: "/services/ayurvedic-consultation", label: "Ayurvedic doctor consultation in Mangalore" },
    ],
  },
  {
    slug: "pcos",
    path: "/conditions/pcos",
    reviewed: false,
    crumb: "PCOS",
    parent: care,
    eyebrow: "Ayurvedic support for PCOS in Mangalore",
    heading: "Support in the management of PCOS",
    title: "Ayurvedic Support for PCOS in Mangalore | OJAS",
    description: "Ayurvedic support for managing PCOS at OJAS, Mangalore: individual consultation, diet and lifestyle guidance, alongside your medical care.",
    sections: [
      // TODO (doctor review): body copy.
      {
        heading: "A whole-person approach",
        paragraphs: ["PCOS affects people differently. The consultation considers your cycle history, diet, sleep, activity, stress and any test results."],
      },
      {
        heading: "What support may include",
        paragraphs: ["Your plan is individual and is intended to sit alongside regular medical follow-up."],
        list: ["Personalised diet guidance", "Lifestyle and daily routine recommendations", "Therapies where appropriate"],
      },
    ],
    therapySlugs: [],
    faqs: [
      { q: "Can Ayurveda cure PCOS?", a: "We do not claim a cure. Ayurvedic care may be used as support in managing PCOS, alongside medical follow-up." },
      { q: "Should I bring my reports?", a: "Yes. Bring recent blood tests and scan reports if you have them." },
      notReplacement,
      consultFirst,
    ],
    related: [
      { href: "/clinical-care#personalised-diet-program", label: "Personalised diet program" },
      { href: "/services/ayurvedic-consultation", label: "Ayurvedic doctor consultation in Mangalore" },
    ],
  },
  {
    slug: "stress-insomnia",
    path: "/conditions/stress-insomnia",
    reviewed: false,
    crumb: "Stress & Insomnia",
    parent: care,
    eyebrow: "Ayurveda for stress and sleep in Mangalore",
    heading: "Support for stress and sleeplessness",
    title: "Ayurveda for Stress & Sleep in Mangalore | OJAS",
    description: "Ayurvedic support for stress and sleep concerns at OJAS, Mangalore: consultation, daily routine guidance and relaxing therapies where suitable.",
    sections: [
      // TODO (doctor review): body copy and the mental-health guidance.
      {
        heading: "Looking at the whole picture",
        paragraphs: ["Stress and poor sleep are often tied to routine, work, diet and health. The consultation looks at these together."],
      },
      {
        heading: "When to seek other help",
        paragraphs: ["If you feel unable to cope or have thoughts of harming yourself, contact a doctor, a mental health professional or emergency services straight away."],
      },
    ],
    therapySlugs: ["shirodhara", "shiro-abhyangam", "pada-abhyangam"],
    faqs: [
      { q: "Is Shirodhara used for stress?", a: "Shirodhara is traditionally used to support relaxation. Whether it suits you is decided after a consultation." },
      notReplacement,
      consultFirst,
    ],
    related: [
      { href: "/services/shirodhara", label: "Shirodhara therapy in Mangalore" },
      { href: "/clinical-care#lifestyle-recommendations", label: "Lifestyle recommendations" },
    ],
  },
];

export const getLandingPage = (slug: string) => landingPages.find((p) => p.slug === slug)!;
