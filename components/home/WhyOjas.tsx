import { Cloud, Flower2, Sun, CloudRain, Leaf, Snowflake, type LucideIcon } from "lucide-react";
import { whyOjas } from "@/data/siteContent";
import { Container, Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

interface Ritu {
  name: string;
  season: string;
  months: string;
  Icon: LucideIcon;
}

/** The six Ritus of the Ayurvedic year (as in the Ojas flyer). */
const ritus: Ritu[] = [
  { name: "Shishira", season: "Late Winter", months: "Jan – Mar", Icon: Cloud },
  { name: "Vasanta", season: "Spring", months: "Mar – May", Icon: Flower2 },
  { name: "Grishma", season: "Summer", months: "May – Jul", Icon: Sun },
  { name: "Varsha", season: "Monsoon", months: "Jul – Sep", Icon: CloudRain },
  { name: "Sharad", season: "Autumn", months: "Sep – Nov", Icon: Leaf },
  { name: "Hemanta", season: "Early Winter", months: "Nov – Jan", Icon: Snowflake },
];

export function WhyOjas() {
  return (
    <Section tone="cream" aria-labelledby="why-ojas-title" className="overflow-hidden !py-14 sm:!py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(135,150,106,0.25),transparent_70%)]" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Why Ojas"
          title="Why people choose Ojas"
          id="why-ojas-title"
          align="center"
          text="Our body, too, needs to adapt with the changing seasons. Ojas cares for you through every one of them."
        />

        {/* the six seasons — a year path with one coloured medallion per Ritu */}
        <div className="relative mt-14 lg:mt-20">
          <span aria-hidden className="absolute inset-x-[8%] top-0 hidden border-t-2 border-dashed border-forest/20 lg:block" />
          <Reveal as="ul" stagger={0.07} className="grid grid-cols-3 gap-x-2 gap-y-10 sm:gap-x-4 lg:grid-cols-6">
            {ritus.map(({ name, season, months, Icon }) => (
              <li
                key={name}
                className="group relative flex h-full flex-col items-center rounded-[1.25rem] border border-[#545A39]/20 bg-[#fbf8f1] px-2 pb-4 pt-9 text-center transition-[translate] duration-500 hover:-translate-y-1.5 sm:rounded-[1.75rem] sm:px-4 sm:pb-6 sm:pt-12"
              >
                <span className="absolute left-1/2 top-0 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#545A39] text-gold ring-[5px] ring-cream transition-transform duration-500 group-hover:rotate-[12deg] sm:size-[4.25rem] sm:ring-[6px]">
                  <Icon className="size-6 sm:size-8" strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="font-display text-[1.05rem] leading-tight text-forest sm:text-[1.5rem]">{name}</h3>
                <p className="mb-2.5 mt-0.5 whitespace-nowrap text-[0.68rem] text-earth/70 sm:mb-3.5 sm:text-sm">{season}</p>
                <span className="mt-auto inline-block rounded-full bg-gold/20 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-forest sm:px-3.5 sm:text-[0.68rem]">
                  {months}
                </span>
              </li>
            ))}
          </Reveal>
        </div>

        {/* the reasons — a vertical timeline on phones, two columns on desktop */}
        {/* <div className="mx-auto mt-14 max-w-5xl lg:mt-20">
          <p className="eyebrow mb-6 flex items-center justify-center gap-3 text-botanical">
            <span aria-hidden className="h-px w-8 bg-botanical/50" />
            Our reasons
            <span aria-hidden className="h-px w-8 bg-botanical/50" />
          </p>
          <Reveal as="ol" stagger={0.1} className="relative grid gap-x-12 gap-y-1 md:grid-cols-2">
            <span aria-hidden className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-gradient-to-b from-gold/60 via-gold/30 to-transparent md:hidden" />
            {whyOjas.items.map((it, i) => (
              <li key={it.title} className="relative flex gap-4 py-4 md:border-t md:border-forest/15 md:py-7">
                <span className="relative z-[1] grid size-11 shrink-0 place-items-center rounded-full bg-[#545A39] font-display text-lg italic text-gold ring-4 ring-cream">
                  {i + 1}
                </span>
                <div className="pt-0.5">
                  <h3 className="font-display text-[1.3rem] leading-tight text-forest sm:text-[1.6rem]">{it.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-earth/80">{it.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div> */}
      </Container>
    </Section>
  );
}
