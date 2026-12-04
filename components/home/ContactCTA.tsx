"use client";

import { usePathname } from "next/navigation";
import { contactCta } from "@/data/siteContent";
import { Button } from "@/components/ui/Button";

/** Per-page wording. Rendered by the footer (it sits on the same photo), so it is chosen by route. */
const overrides: Record<string, { title: string; text: string }> = {
  "/about": { title: "Begin with a consultation.", text: "Talk through your health, your concerns and the care that is right for you." },
  "/services": { title: "Not sure where to begin?", text: "A consultation helps you understand your health and which therapies, if any, are appropriate for you." },
};

const glass = "backdrop-blur-md bg-[linear-gradient(90deg,rgba(63,74,38,0.88)_0%,rgba(93,106,61,0.8)_30%,rgba(151,165,116,0.72)_62%,rgba(214,226,178,0.78)_100%)] border border-ivory/20 shadow-[0_20px_50px_-28px_rgba(8,24,16,0.6)]";

export function ContactCTA() {
  const pathname = usePathname();
  if (pathname.startsWith("/contact")) return null;
  const { title, text } = overrides[pathname] ?? contactCta;
  return (
    <>
      {/* phones & tablets: stacked */}
      <section aria-labelledby="cta-title" className={`flex flex-col items-center gap-5 rounded-[1.5rem] px-6 py-7 text-center sm:px-10 lg:hidden ${glass}`}>
        <div className="max-w-xl">
          <p className="text-sm text-[#f3e3ba]">Book a consultation</p>
          <h2 id="cta-title" className="font-display mt-1 text-3xl leading-tight text-ivory sm:text-4xl">{title}</h2>
          <p className="mt-2 text-[0.95rem] font-light leading-relaxed text-ivory/90">{text}</p>
        </div>
        <div>
          <Button href="/contact" variant="brand-green" arrow={false}>Book a Consultation</Button>
        </div>
      </section>

      {/* desktop: exact 864 × 123 canvas, measured in container-width units (1cqw = 1% of the bar) */}
      <section aria-labelledby="cta-title-lg" className="relative hidden aspect-[864/123] [container-type:inline-size] lg:block">
        <div aria-hidden className={`absolute inset-0 rounded-[3.2cqw] ${glass}`} />
        <p className="absolute text-gold/80" style={{ left: "6.9cqw", top: "1.7cqw", fontSize: "1.5cqw", lineHeight: "1.8cqw" }}>Book a consultation</p>
        <p role="heading" aria-level={2} id="cta-title-lg" className="font-display absolute whitespace-nowrap text-ivory" style={{ left: "6.9cqw", top: "3.9cqw", fontSize: "3cqw", lineHeight: "3.6cqw" }}>{title}</p>
        <p className="absolute font-light text-ivory/90" style={{ left: "6.9cqw", top: "8.2cqw", width: "41cqw", fontSize: "1.0cqw", lineHeight: "1.74cqw" }}>{text}</p>
        <a
          href="/contact"
          className="absolute grid place-items-center rounded-full bg-[#4d5533] font-medium text-ivory transition-colors hover:bg-[#3f4a26]"
          style={{ left: "70.5cqw", top: "4.7cqw", width: "19cqw", height: "4.75cqw", fontSize: "1.5cqw" }}
        >
          Book a Consultation
        </a>
      </section>
    </>
  );
}
