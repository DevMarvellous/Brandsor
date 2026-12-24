import Script from "next/script";

const DEFAULT_GA_ID = "G-WZWE5KGXGL";

/**
 * Google Analytics 4 loader. The measurement ID is public by design.
 * Override anytime with NEXT_PUBLIC_GA_ID in Vercel.
 */
export default function GoogleAnalytics() {
  const gaId = (process.env.NEXT_PUBLIC_GA_ID || DEFAULT_GA_ID).trim();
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
