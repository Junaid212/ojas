import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="This page could not be found" text="The page you are looking for may have moved. Let us take you back.">
      <div className="flex flex-wrap gap-3">
        <Button href="/" variant="gold">Back to home</Button>
        <Button href="/contact" variant="ghost-light" arrow={false}>Book a Consultation</Button>
      </div>
    </PageHero>
  );
}
