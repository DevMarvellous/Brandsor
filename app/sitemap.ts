import type { MetadataRoute } from "next";
import { STUDIO_CONCEPTS } from "@/lib/agency-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://brandsor.xyz";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/work`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/teardown`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const conceptRoutes: MetadataRoute.Sitemap = STUDIO_CONCEPTS.map((concept) => ({
    url: `${baseUrl}/work/${concept.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...conceptRoutes];
}
