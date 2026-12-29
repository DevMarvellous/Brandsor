import type { Metadata } from "next";
import CursorAmbientGlow from "@/components/CursorAmbientGlow";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import BrandsorChatWidget from "@/components/BrandsorChatWidget";
import "./globals.css";

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  title: {
    default: "Brandsor — Brand Design, Custom Websites, AI Promo Videos & Paid Ads",
    template: "%s | Brandsor",
  },
  description:
    "Brandsor is a digital studio for brand design, fast custom websites, AI promo videos, and Meta and Google ads. One team, one plan, clear results.",
  keywords: [
    "Brandsor",
    "global remote digital studio",
    "brand design and custom website agency",
    "custom Next.js web engineering",
    "AI promo video production",
    "AI video ads studio",
    "Meta and Google paid ads agency",
    "campaign landing page design",
    "SEO and AI search optimization",
  ],
  authors: [{ name: "Brandsor Studio" }],
  creator: "Brandsor",
  publisher: "Brandsor",
  category: "Digital Agency, Web Engineering & AI Video Production Studio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://brandsor.xyz"),
  alternates: {
    canonical: "/",
  },
  ...(googleVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
        },
      }
    : {}),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://brandsor.xyz",
    title: "Brandsor — Brand Design, Custom Websites, AI Promo Videos & Paid Ads",
    description:
      "Digital studio building fast custom websites, sharp brand systems, AI & motion video ads, and tracked Meta & Google Ads worldwide.",
    siteName: "Brandsor",
    images: [
      {
        url: "https://brandsor.xyz/og-banner-v2.png",
        secureUrl: "https://brandsor.xyz/og-banner-v2.png",
        width: 1200,
        height: 630,
        alt: "Brandsor — Brand Design, Websites, AI Promo Videos & Paid Ads",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brandsor — Brand Design, Custom Websites, AI Promo Videos & Paid Ads",
    description:
      "Founder-led digital studio building fast websites, brand identities, AI promo videos, and paid ad campaigns for businesses worldwide.",
    images: ["https://brandsor.xyz/og-banner-v2.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg?v=cube6", type: "image/svg+xml" },
      { url: "/favicon.ico?v=cube6", sizes: "any" },
      { url: "/favicon.png?v=cube6", sizes: "64x64", type: "image/png" },
      { url: "/icon-192.png?v=cube6", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png?v=cube6", sizes: "512x512", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon.ico?v=cube6" }],
    apple: [{ url: "/icon-192.png?v=cube6", sizes: "192x192", type: "image/png" }],
  },
  manifest: "/manifest.json",
};

// Official Brandsor studio entity & service schema (SEO / GEO / AEO)
const STUDIO_SCHEMA_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://brandsor.xyz/#organization",
      name: "Brandsor",
      url: "https://brandsor.xyz",
      disambiguatingDescription:
        "Brandsor (brandsor.xyz) is a founder-led global remote digital studio for brand design, custom fast websites, AI promo videos, and paid ads—not an automated business name generator.",
      email: "hello@brandsor.xyz",
      sameAs: [
        "https://www.linkedin.com/company/brandsor",
        "https://www.instagram.com/brandsorhq",
        "https://x.com/brandsorhq",
      ],
      logo: {
        "@type": "ImageObject",
        url: "https://brandsor.xyz/icon-512.png",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "new business",
          email: "hello@brandsor.xyz",
          url: "https://brandsor.xyz/contact",
          availableLanguage: ["English"],
        },
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://brandsor.xyz/#service",
      name: "Brandsor Digital Studio",
      url: "https://brandsor.xyz",
      image: "https://brandsor.xyz/og-banner-v2.png",
      description:
        "Global remote digital studio combining brand and UI/UX design, custom fast website engineering, AI & motion video ad production, paid Meta and Google Ads, and Google & AI search setup.",
      areaServed: "Worldwide",
      serviceType: [
        "Brand Identity & UI/UX Design",
        "Custom Website Engineering",
        "AI Promo Video Production",
        "Paid Ads & Campaign Landing Pages",
        "Technical SEO & AI Search Readiness",
      ],
      provider: { "@id": "https://brandsor.xyz/#organization" },
    },
    {
      "@type": "WebSite",
      "@id": "https://brandsor.xyz/#website",
      url: "https://brandsor.xyz",
      name: "Brandsor",
      publisher: { "@id": "https://brandsor.xyz/#organization" },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STUDIO_SCHEMA_JSONLD) }}
        />
        <meta property="og:site_name" content="Brandsor" />
        <meta name="theme-color" content="#09090B" />
      </head>
      <body className="font-sans bg-surface-light text-obsidian min-h-screen overflow-x-clip antialiased">
        <GoogleAnalytics />
        <CursorAmbientGlow />
        {children}
        <BrandsorChatWidget />
      </body>
    </html>
  );
}
