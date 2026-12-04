import Image from "next/image";
import { Container } from "@/components/ui/Section";
import { SplitHeading } from "@/components/animations/SplitHeading";
import { Reveal } from "@/components/animations/Reveal";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import type { Crumb } from "@/lib/seo";

/** Inner-page hero: a rounded olive → sage gradient banner with the herbal bowl image breaking out of its right edge. */
export function PageHero({
  eyebrow,
  title,
  text,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-x-clip bg-ivory px-0 pb-8 pt-[calc(var(--header-h)+0.75rem)] sm:px-6 sm:pb-12 sm:pt-[calc(var(--header-h)+1.25rem)]">
      <Container className="relative px-0 sm:px-0 lg:px-0">
        <div className="relative flex min-h-[230px] items-center rounded-[1.5rem] bg-[linear-gradient(90deg,#3f4a26_0%,#5d6a3d_30%,#97a574_62%,#d6e2b2_100%)] px-4 py-9 text-ivory  sm:min-h-[260px] sm:rounded-[2rem] sm:px-12 sm:py-12 lg:min-h-[300px] lg:px-16">
          <div className="relative z-[1] max-w-[92%] sm:max-w-[58%] lg:max-w-[50%]">
            {crumbs && <Breadcrumbs crumbs={crumbs} />}
            {/* the small line and the headline together form the page's H1 */}
            <h1>
              <span className="eyebrow mb-3 flex items-center gap-3 text-[0.62rem] leading-relaxed text-gold max-sm:tracking-[0.14em] max-sm:text-[#f3e3ba] max-sm:[text-shadow:0_1px_5px_rgba(24,32,10,0.85)] sm:mb-5 sm:text-[0.7rem]">
                <span aria-hidden className="h-px w-6 shrink-0 bg-gold/70 sm:w-10" />
                {eyebrow}
              </span>{" "}
              <SplitHeading as="span" text={title} className="block text-[1.9rem] font-medium leading-[1.08] sm:text-5xl lg:text-[3.4rem]" />
            </h1>
            {text && (
              <Reveal delay={0.2}>
                <p className="mt-3 text-sm leading-relaxed text-ivory/85 sm:mt-6 sm:text-lg">{text}</p>
              </Reveal>
            )}
            {children && <div className="mt-5 sm:mt-8">{children}</div>}
          </div>

          <Image
            aria-hidden
            preload
            src="/images/cover/inner-img1.webp"
            alt=""
            width={1455}
            height={1311}
            sizes="(min-width:1024px) 480px, (min-width:640px) 400px, 260px"
            className="pointer-events-none absolute -bottom-5 -right-3 z-[2] w-[54%] max-w-[260px] sm:-bottom-6 sm:-right-4 sm:max-w-[400px] lg:-right-6 lg:max-w-[480px]"
          />
        </div>
      </Container>
    </section>
  );
}
