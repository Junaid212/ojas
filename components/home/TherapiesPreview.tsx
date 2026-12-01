import Image from "next/image";
import { featuredTherapySlugs, getTherapy, type Therapy } from "@/data/therapies";
import { disclaimers } from "@/data/siteContent";
import { Container } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { TherapyGlassCards } from "./TherapyGlassCards";

export function TherapiesPreview() {
  const featured = featuredTherapySlugs.map(getTherapy).filter((t): t is Therapy => Boolean(t));
  return (
    <section aria-labelledby="therapies-preview-title" className="relative isolate overflow-x-clip [overflow-anchor:none] bg-[#545A39] py-16 text-ivory sm:py-24">
      {/* background photo. Phones: two static copies (top and bottom) — no pinned layer, so nothing can shake while the cards stack.
          Tablet/desktop: pinned to the viewport while the section scrolls. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
        <div className="absolute inset-x-0 top-0 aspect-[1400/1318] bg-[url('/images/cover/thrp-bg-m.webp')] bg-cover bg-top [mask-image:linear-gradient(to_bottom,black_65%,transparent)] md:hidden" />
        <div className="absolute inset-x-0 bottom-0 aspect-[1400/1318] bg-[url('/images/cover/thrp-bg-m.webp')] bg-cover bg-bottom [mask-image:linear-gradient(to_top,black_65%,transparent)] md:hidden" />
        <div className="sticky top-0 hidden h-[100svh] bg-[url('/images/cover/thrp-bg.webp')] bg-cover bg-center bg-no-repeat md:block" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_50%_at_15%_10%,rgba(135,150,106,0.35),transparent_70%),radial-gradient(ellipse_45%_55%_at_90%_95%,rgba(24,61,43,0.55),transparent_70%)]" />
      <Image aria-hidden src="/leaves/leaf-neem.svg" alt="" width={100} height={214} unoptimized className="pointer-events-none absolute -left-8 bottom-10 -z-10 h-44 w-auto rotate-[40deg] opacity-25" />
      <Image aria-hidden src="/leaves/leaf-betel.svg" alt="" width={100} height={214} unoptimized className="pointer-events-none absolute -right-8 top-10 -z-10 h-48 w-auto -rotate-[30deg] opacity-25" />
      <Container>
        <div className="text-center">
          <SectionHeading
            eyebrow="Ayurvedic therapies"
            title="Traditional therapies, recommended with care"
            id="therapies-preview-title"
            tone="dark"
            align="center"
            // text="Panchakarma, Ayurvedic therapies and supportive treatments — advised after consultation, as part of your individual plan."
          />
        </div>
        <div className="mt-14">
          <TherapyGlassCards therapies={featured} />
        </div>
        <div className="mt-12 flex justify-center">
          <Button href="/services" variant="ghost-light">View all therapies</Button>
        </div>
        {/* <p className="mt-10 max-w-3xl text-sm text-ivory/65">{disclaimers.therapies}</p> */}
      </Container>
    </section>
  );
}
