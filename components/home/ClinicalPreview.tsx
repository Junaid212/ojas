import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clinicalServices } from "@/data/clinicalCare";
import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Button } from "@/components/ui/Button";
import { ClinicalIcon } from "@/components/clinical-care/ClinicalIcon";

export function ClinicalPreview() {
  return (
    <Section tone="cream" aria-labelledby="clinical-preview-title">
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Clinical care"
            title="Care that starts with understanding you"
            id="clinical-preview-title"
            // text="Consultation, diet and lifestyle guidance and structured programmes — shaped around your health history, body constitution and lifestyle."
          />
          <ImageReveal
            src="/images/clinical-apothecary.jpg"
            alt="Brass mortar and pestle with medicinal leaves, herbs, oils and cupping glasses"
            className="mt-10 aspect-[4/3] w-full"
          />
          <div className="mt-8">
            <Button href="/clinical-care" variant="brand-green">Explore Clinical Care</Button>
          </div>
        </div>

        <Reveal as="ul" stagger={0.09} className="grid grid-cols-2 gap-3 sm:gap-4">
          {clinicalServices.map((s, i) => (
            <li key={s.slug} className={i === 0 || i === clinicalServices.length - 1 ? "col-span-2" : ""}>
              <Link
                href={`/clinical-care#${s.slug}`}
                className="glass-light group flex h-full flex-col rounded-3xl p-4 transition-all sm:p-7 duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(24,61,43,0.6)]"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-brand-green text-gold sm:size-12 sm:rounded-2xl">
                  <ClinicalIcon name={s.icon} className="size-5 sm:size-6" />
                </span>
                <h3 className="font-display mt-3 min-h-[2.5em] text-[1.15rem] leading-tight text-forest sm:mt-5 sm:min-h-0 sm:text-[1.7rem]">{s.title}</h3>
                {i === 0 && <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-earth/80">{s.summary}</p>}
                <span className="mt-auto flex items-center gap-2 pt-3 text-xs font-medium text-botanical sm:pt-5 sm:text-sm">
                  <span>Learn more<span className="sr-only"> about {s.title}</span></span> <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
