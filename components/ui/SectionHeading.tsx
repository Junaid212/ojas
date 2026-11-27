import { cn } from "@/lib/utils";
import { SplitHeading } from "@/components/animations/SplitHeading";
import { Reveal } from "@/components/animations/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  tone = "light",
  id,
  className,
  as = "h2",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  tone?: "light" | "dark"; // light = on ivory background, dark = on forest
  id?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-5xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className={cn("eyebrow mb-2 flex items-center gap-3", align === "center" && "justify-center", tone === "dark" ? "text-gold" : "text-botanical")}>
          <span aria-hidden className={cn("h-px w-9", tone === "dark" ? "bg-gold/70" : "bg-botanical/60")} />
          {eyebrow}
        </p>
      )}
      <SplitHeading
        as={as}
        id={id}
        text={title}
        className={cn("text-[2.5rem] font-medium leading-[1.05] sm:text-5xl lg:text-[3.5rem]", tone === "dark" ? "text-ivory" : "text-forest")}
      />
      {text && (
        <Reveal delay={0.15}>
          <p className={cn("mt-6 text-lg leading-relaxed", tone === "dark" ? "text-ivory/75" : "text-earth/80")}>{text}</p>
        </Reveal>
      )}
    </div>
  );
}
