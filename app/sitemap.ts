import type { MetadataRoute } from "next";
import { therapies } from "@/data/therapies";
import { landingPages } from "@/data/landingPages";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const main = ["/", "/about", "/services", "/clinical-care", "/contact"];
  return [
    ...main.map((path) => ({ url: absoluteUrl(path), priority: path === "/" ? 1 : 0.8 })),
    // pages awaiting medical review are noindex, so they stay out until `reviewed` is true
    ...landingPages.filter((p) => p.reviewed).map((p) => ({ url: absoluteUrl(p.path), priority: 0.8 })),
    ...therapies.map((t) => ({ url: absoluteUrl(`/services/${t.slug}`), priority: 0.6 })),
  ];
}
