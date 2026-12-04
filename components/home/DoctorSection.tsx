import Image from "next/image";
import { doctor } from "@/data/doctor";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/animations/Reveal";

export function DoctorSection() {
  // placeholder details show while developing, but are never published
  if (!doctor.verified && process.env.NODE_ENV === "production") return null;
  return (
    <section aria-labelledby="our-doctor" className="relative isolate overflow-hidden bg-forest-grad py-14 text-ivory sm:py-16 lg:flex lg:min-h-[550px] lg:items-center">
      {/* botanical backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_60%_at_15%_20%,rgba(135,150,106,0.25),transparent_70%),radial-gradient(ellipse_40%_50%_at_90%_90%,rgba(135,150,106,0.2),transparent_70%)]" />
      <Image aria-hidden src="/leaves/leaf-neem.svg" alt="" width={100} height={214} unoptimized className="pointer-events-none absolute -left-6 top-6 -z-10 h-32 w-auto -rotate-[35deg] opacity-40 sm:h-44" />
      <Image aria-hidden src="/leaves/leaf-moringa.svg" alt="" width={100} height={214} unoptimized className="pointer-events-none absolute -bottom-6 -right-4 -z-10 h-32 w-auto rotate-[140deg] opacity-40 sm:h-44" />

      <Container className="relative pt-20 lg:pt-8">
        {/* two separate cards, small gap between them; the doctor rises out of the top of the right card */}
        <div className="grid gap-3 lg:min-h-[420px] lg:grid-cols-[1.6fr_1fr] lg:gap-4">
          <Reveal className="glass-dark flex flex-col justify-center rounded-3xl p-6 sm:p-10 lg:p-14">
            <p className="eyebrow mb-3 flex items-center gap-3 text-gold">
              <span aria-hidden className="h-px w-9 bg-gold/70" />
              {doctor.eyebrow}
            </p>
            <h2 id="our-doctor" className="font-display text-3xl leading-tight sm:text-5xl">
              {doctor.name}
            </h2>
            <p className="mt-2 text-lg text-gold">{doctor.degree}</p>
            <p className="mt-1 text-sm tracking-wide text-ivory/75">{doctor.experience}</p>
            <blockquote className="font-display mt-6 border-l-2 border-gold pl-5 text-xl leading-snug text-ivory/95 sm:text-2xl">
              “{doctor.quote}”
            </blockquote>
          </Reveal>

          <Reveal delay={0.1} className="relative min-h-[360px] rounded-3xl bg-[#545A39]/60 ring-1 ring-gold/40">
            {doctor.photo ? (
              <Image
                src={doctor.photo}
                alt={`${doctor.name}, ${doctor.degree}`}
                width={600}
                height={800}
                sizes="(min-width:1024px) 34vw, 80vw"
                className="absolute bottom-0 left-1/2 h-[125%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center text-sm text-ivory/60">Doctor photo</div>
            )}
          </Reveal>
        </div>

        {/* leaf sitting in the gap between the cards (desktop) */}
        <Image
          aria-hidden
          src="/leaves/leaf-tulsi.svg"
          alt=""
          width={100}
          height={214}
          unoptimized
          className="pointer-events-none absolute left-[61.5%] top-[62%] z-[2] hidden h-20 w-auto -translate-x-1/2 -translate-y-1/2 -rotate-12 lg:block"
        />
      </Container>
    </section>
  );
}
