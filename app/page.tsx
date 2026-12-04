import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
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


export const metadata: Metadata = pageMetadata({
  title: "Ayurveda Clinic in Mangalore | OJAS Holistic Healing",
  description: "OJAS is an Ayurveda and holistic healing centre in Mangalore offering consultations, Panchakarma and traditional therapies with personalised care.",
  path: "/",
});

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
