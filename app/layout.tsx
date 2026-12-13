import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  fallback: ["system-ui", "arial"],
  adjustFontFallback: false,
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  fallback: ["system-ui", "arial"],
  adjustFontFallback: false,
});

const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jbmono",
  fallback: ["ui-monospace", "monospace"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: "Brandsor — Global Remote Web Engineering, Design & Growth Studio",
    template: "%s | Brandsor",
  },
  description:
    "Brandsor is a senior 3-person global remote digital agency uniting custom web engineering, brand and UI/UX design, and paid growth marketing into one focused sprint.",
  keywords: [
    "Brandsor",
    "global remote digital agency",
    "boutique web design and development studio",
    "conversion website engineering",
    "brand identity and UI/UX design",
    "paid ads and landing page agency",
    "SEO and AI search optimization",
  ],
  authors: [{ name: "Brandsor Studio" }],
  creator: "Brandsor",
  publisher: "Brandsor",
  category: "Digital Agency & Web Engineering Studio",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://brandsor.xyz"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://brandsor.xyz",
    title: "Brandsor — Senior Web Engineering, Brand Design & Paid Growth Studio",
    description:
      "One senior 3-person pod—Engineer, Designer, and Digital Marketer—building high-converting websites, visual identities, and measurable acquisition funnels worldwide.",
    siteName: "Brandsor",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Brandsor — Global Remote Digital Studio",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brandsor — Global Remote Web Engineering, Design & Growth Studio",
    description:
      "One senior 3-person pod building high-converting websites, visual identities, and paid growth funnels for ambitious teams worldwide.",
    images: ["/og-image.png"],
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
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
  manifest: "/manifest.json",
};

// Placeholder Brandsor studio email (hello@brandsor.xyz) & clean studio entity schema
const STUDIO_SCHEMA_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://brandsor.xyz/#organization",
      name: "Brandsor",
      url: "https://brandsor.xyz",
      email: "hello@brandsor.xyz",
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
      image: "https://brandsor.xyz/og-image.png",
      description:
        "Global remote digital agency combining senior web engineering, brand and UI/UX design, paid acquisition campaigns, and search discoverability under one 3-person pod.",
      areaServed: "Worldwide",
      serviceType: [
        "Web Engineering & Conversion Websites",
        "Brand Identity & UI/UX Design",
        "Digital Marketing & Paid Growth",
        "Campaign Landing Pages & Conversion Tracking",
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
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} ${jbmono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STUDIO_SCHEMA_JSONLD) }}
        />
        <meta property="og:site_name" content="Brandsor" />
        <meta name="theme-color" content="#09090B" />
      </head>
      <body className="font-sans bg-alabaster text-obsidian min-h-screen overflow-x-clip antialiased">
        {children}
      </body>
    </html>
  );
}
