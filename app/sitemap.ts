
import type { MetadataRoute } from "next";

const siteUrl = "https://ojas-nu.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      priority: 0.8,
    },
    {
      url: `${siteUrl}/services`,
      priority: 0.8,
    },
    {
      url: `${siteUrl}/clinical-care`,
      priority: 0.8,
    },
    {
      url: `${siteUrl}/contact`,
      priority: 0.7,
    },
  ];
}


