import { LandingPageView } from "@/components/seo/LandingPageView";
import { getLandingPage } from "@/data/landingPages";
import { pageMetadata } from "@/lib/seo";

const page = getLandingPage("ayurvedic-consultation");

export const metadata = pageMetadata({ title: page.title, description: page.description, path: page.path, index: page.reviewed });

export default function ConsultationPage() {
  return <LandingPageView page={page} />;
}
