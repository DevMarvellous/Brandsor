import { STUDIO_CONCEPTS } from "./agency-data";
import { BRANDSOR_SERVICES } from "./services-seo";
import { STUDIO_GUIDES } from "./guides-data";
import { BRANDSOR_FREE_GIFTS } from "./free-gifts-data";

export const BRANDSOR_SITE_URL = "https://brandsor.xyz";
export const BRANDSOR_HOST = "brandsor.xyz";
export const DEFAULT_INDEXNOW_KEY = "7f3c9a1e4b824d6f9e20c5a18b4e3d72";

export function getIndexNowKey(): string {
  return (process.env.INDEXNOW_KEY || DEFAULT_INDEXNOW_KEY).trim();
}

export function getBrandsorIndexUrls(): string[] {
  const staticUrls = [
    `${BRANDSOR_SITE_URL}/`,
    `${BRANDSOR_SITE_URL}/services`,
    `${BRANDSOR_SITE_URL}/work`,
    `${BRANDSOR_SITE_URL}/guides`,
    `${BRANDSOR_SITE_URL}/free-kit`,
    `${BRANDSOR_SITE_URL}/free`,
    `${BRANDSOR_SITE_URL}/about`,
    `${BRANDSOR_SITE_URL}/contact`,
    `${BRANDSOR_SITE_URL}/teardown`,
    `${BRANDSOR_SITE_URL}/privacy`,
    `${BRANDSOR_SITE_URL}/terms`,
    `${BRANDSOR_SITE_URL}/llms.txt`,
    `${BRANDSOR_SITE_URL}/llms-full.txt`,
  ];

  const serviceUrls = BRANDSOR_SERVICES.map(
    (service) => `${BRANDSOR_SITE_URL}/services/${service.slug}`
  );

  const guideUrls = STUDIO_GUIDES.map(
    (guide) => `${BRANDSOR_SITE_URL}/guides/${guide.slug}`
  );

  const giftUrls = BRANDSOR_FREE_GIFTS.map(
    (gift) => `${BRANDSOR_SITE_URL}/free/${gift.slug}`
  );

  const conceptUrls = STUDIO_CONCEPTS.map(
    (concept) => `${BRANDSOR_SITE_URL}/work/${concept.slug}`
  );

  return [...staticUrls, ...serviceUrls, ...guideUrls, ...giftUrls, ...conceptUrls];
}

export interface IndexNowResult {
  ok: boolean;
  status: number;
  submittedCount: number;
  error?: string;
}

/**
 * Notify Bing, Yandex, and AI search crawlers via IndexNow whenever Brandsor pages update.
 */
export async function pingIndexNow(urls?: string[]): Promise<IndexNowResult> {
  const key = getIndexNowKey();
  const urlList = urls && urls.length > 0 ? urls : getBrandsorIndexUrls();

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify({
        host: BRANDSOR_HOST,
        key,
        keyLocation: `${BRANDSOR_SITE_URL}/${key}.txt`,
        urlList,
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      return {
        ok: false,
        status: res.status,
        submittedCount: 0,
        error: detail || `IndexNow returned HTTP ${res.status}`,
      };
    }

    return {
      ok: true,
      status: res.status,
      submittedCount: urlList.length,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      submittedCount: 0,
      error: err instanceof Error ? err.message : "Unknown IndexNow network error",
    };
  }
}
