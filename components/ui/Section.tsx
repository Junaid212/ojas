import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}

type Tone = "ivory" | "cream" | "forest";

const tones: Record<Tone, string> = {
  ivory: "bg-ivory text-earth",
  cream: "bg-cream text-earth",
  forest: "bg-forest-grad text-ivory",
};

export function Section({
  tone = "ivory",
  className,
  id,
  children,
  "aria-labelledby": labelledBy,
}: {
  tone?: Tone;
  className?: string;
  id?: string;
  children: React.ReactNode;
  "aria-labelledby"?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative py-14 sm:py-20", tones[tone], className)}>
      {children}
    </section>
  );
}
