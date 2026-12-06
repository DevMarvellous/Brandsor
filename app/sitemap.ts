import type { MetadataRoute } from "next";
import { AGENCY_CASE_STUDIES } from "@/lib/agency-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://brandsor.xyz";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/work`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/audit`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/estimate`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const blueprintRoutes: MetadataRoute.Sitemap = AGENCY_CASE_STUDIES.map((study) => ({
    url: `${baseUrl}/work/${study.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...blueprintRoutes];
}
