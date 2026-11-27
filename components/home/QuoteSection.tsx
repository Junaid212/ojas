import Image from "next/image";
import { quote } from "@/data/siteContent";
import { Container } from "@/components/ui/Section";

/**
 * Quote banner. From `sm` up it is laid out on a fixed 703 × 214 canvas measured in container-width units
 * (1cqw = 1% of the card width), so every element keeps the exact proportions of the design reference.
 * On phones it stacks: text first, image below.
 */
export function QuoteSection() {
  return (
    <section aria-label="Philosophy" className="relative overflow-x-clip bg-cream px-2 py-10 sm:px-6 sm:pb-24 sm:pt-10">
      <Container className="relative max-w-[1280px] px-0 sm:px-0 lg:px-0">
        <figure className="relative min-h-[320px] rounded-[1.5rem] bg-[linear-gradient(90deg,#3f4a26_0%,#5d6a3d_30%,#97a574_62%,#d6e2b2_100%)] px-6 pb-44 pt-9 text-ivory shadow-[0_24px_50px_-30px_rgba(24,61,43,0.55)] sm:aspect-[703/214] sm:min-h-0 sm:rounded-[2.2rem] sm:p-0 sm:[container-type:inline-size]">
          <span aria-hidden className="font-display block text-6xl leading-[0.6] text-[#b79c66] sm:absolute sm:left-[6.8cqw] sm:top-[4.4cqw] sm:text-[7.4cqw] sm:leading-[1]">
            “
          </span>
          <blockquote className="font-display mt-4 text-[1.55rem] font-medium italic leading-[1.35] sm:absolute sm:left-[6.8cqw] sm:top-[9cqw] sm:mt-0 sm:w-[51cqw] sm:text-[3.65cqw] sm:leading-[4cqw]">
            {quote.text}
          </blockquote>
          <figcaption className="eyebrow mt-5 text-[0.65rem] font-normal tracking-[0.04em] text-[#b79c66] sm:absolute sm:left-[6.8cqw] sm:top-[23.4cqw] sm:mt-0 sm:text-[1.7cqw]">
            {quote.attribution}
          </figcaption>

          <Image
            aria-hidden
            src="/images/cover/quote.webp"
            alt=""
            width={931}
            height={839}
            sizes="(min-width:960px) 510px, 55vw"
            className="pointer-events-none absolute -bottom-5 -right-3 z-[2] w-[78%] max-w-[300px] sm:-bottom-[9.4cqw] sm:left-[49.6cqw] sm:right-auto sm:w-[53cqw] sm:max-w-none"
          />
        </figure>
      </Container>
    </section>
  );
}
