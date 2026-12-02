import type { Metadata } from "next";
import { LeafStage } from "@/components/animations/LeafStage";
import { Hero } from "@/components/home/Hero";
import { WhatIsOjas } from "@/components/home/WhatIsOjas";
import { DoctorSection } from "@/components/home/DoctorSection";
import { Philosophy } from "@/components/home/Philosophy";
import { ApproachSteps } from "@/components/home/ApproachSteps";
import { HealthConcernsSection } from "@/components/home/HealthConcernsSection";
import { ClinicalPreview } from "@/components/home/ClinicalPreview";
import { TherapiesPreview } from "@/components/home/TherapiesPreview";
import { WhyOjas } from "@/components/home/WhyOjas";
import { QuoteSection } from "@/components/home/QuoteSection";


export const metadata = {
  title: "OJAS - Ayurveda & Holistic Healing | Essence of Life.",
  description:
    "Ojas is a centre for Ayurvedic healthcare and holistic healing in Mangalore. Healthcare that looks beyond symptoms — traditional Ayurvedic wisdom meets thoughtful, personalised healthcare.",
  keywords: [
    "Ayurvedic healthcare",
    "Ayurvedic treatments",
    "holistic healing",
  ],
  openGraph: {
    title: "OJAS - Ayurveda & Holistic Healing | Essence of Life.",
    description:
      "Ojas is a centre for Ayurvedic healthcare and holistic healing in Mangalore. Healthcare that looks beyond symptoms — traditional Ayurvedic wisdom meets thoughtful, personalised healthcare.",
    url: "https://ojasayurveda.com/",
    siteName: "OJAS - Ayurveda & Holistic Healing | Essence of Life.",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <LeafStage>
        <Hero />
        <WhatIsOjas />
      </LeafStage>
      <DoctorSection />
      <Philosophy />
      {/* <ApproachSteps /> */}
      {/* <HealthConcernsSection /> */}
      <TherapiesPreview />
      <ClinicalPreview />
      
      <WhyOjas />
      <QuoteSection />
    </>
  );
}
