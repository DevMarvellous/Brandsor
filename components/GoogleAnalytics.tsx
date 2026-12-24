import Script from "next/script";

/**
 * Zero-overhead Google Analytics 4 loader.
 * Renders 0 KB until NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXXXXX) is added in Vercel Environment Variables.
 */
export default function GoogleAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  if (!gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
        strategy="afterInteractive"
      />
      <Script id="brandsor-ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId.replace(/[^A-Za-z0-9_-]/g, "")}', {
            page_path: window.location.pathname,
          });
        `}
      </Script>
    </>
  );
}
