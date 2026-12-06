import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "*",
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "anthropic-ai",
          "Applebot",
        ],
        allow: "/",
        disallow: ["/api/", "/dashboard", "/auth", "/brands/"],
      },
    ],
    sitemap: "https://brandsor.xyz/sitemap.xml",
    host: "https://brandsor.xyz",
  };
}
