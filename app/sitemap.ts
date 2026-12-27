import type { MetadataRoute } from "next";
import { STUDIO_CONCEPTS } from "@/lib/agency-data";
import { BRANDSOR_SERVICES } from "@/lib/services-seo";
import { STUDIO_GUIDES } from "@/lib/guides-data";
import { BRANDSOR_FREE_GIFTS } from "@/lib/free-gifts-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://brandsor.xyz";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/work`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/guides`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/free-kit`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/free`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/teardown`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = BRANDSOR_SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const guideRoutes: MetadataRoute.Sitemap = STUDIO_GUIDES.map((guide) => ({
    url: `${baseUrl}/guides/${guide.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const giftRoutes: MetadataRoute.Sitemap = BRANDSOR_FREE_GIFTS.map((gift) => ({
    url: `${baseUrl}/free/${gift.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const conceptRoutes: MetadataRoute.Sitemap = STUDIO_CONCEPTS.map((concept) => ({
    url: `${baseUrl}/work/${concept.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...guideRoutes, ...giftRoutes, ...conceptRoutes];
}
