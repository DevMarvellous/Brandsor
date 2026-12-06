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
    default: "Brandsor — Global Remote Web Development, Digital Marketing & Brand Agency",
    template: "%s | Brandsor",
  },
  description:
    "Brandsor is a global remote digital agency combining fast web development, digital marketing (Meta & Google Ads), SEO, GEO & AI Search (AEO), and brand & UI/UX design.",
  keywords: [
    "global remote digital agency",
    "web development agency",
    "digital marketing agency",
    "brand identity and UI/UX design",
    "SEO GEO AEO AI search agency",
    "conversion website design",
    "Meta and Google Ads funnel agency",
    "Brandsor",
  ],
  authors: [{ name: "Brandsor" }],
  creator: "Brandsor",
  publisher: "Brandsor",
  category: "Digital Marketing & Web Development Agency",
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
    title: "Brandsor — Web Development, Digital Marketing & Brand Design Agency",
    description:
      "Global remote digital agency building high-converting websites, paid growth funnels, SEO/GEO/AEO visibility, and cohesive brand identities.",
    siteName: "Brandsor",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Brandsor — Global Remote Digital Agency",
        type: "image/png",
      },
      {
        url: "/og-whatsapp.png",
        width: 400,
        height: 400,
        alt: "Brandsor Agency",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brandsor — Global Remote Digital Agency",
    description:
      "Web development, digital marketing, SEO/GEO/AEO, and brand design built to convert serious buyers worldwide.",
    images: ["/og-image.png"],
    creator: "@marveldevelops_",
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
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
  manifest: "/manifest.json",
};

const AGENCY_SCHEMA_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://brandsor.xyz/#organization",
      name: "Brandsor",
      url: "https://brandsor.xyz",
      logo: {
        "@type": "ImageObject",
        url: "https://brandsor.xyz/icon-512.png",
      },
      sameAs: [
        "https://x.com/marveldevelops_",
        "https://instagram.com/marvel.develops",
        "https://www.linkedin.com/in/marveldevelops",
        "https://github.com/DevMarvellous",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          url: "https://brandsor.xyz/contact",
          availableLanguage: ["English"],
        },
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://brandsor.xyz/#service",
      name: "Brandsor Digital Agency",
      url: "https://brandsor.xyz",
      image: "https://brandsor.xyz/og-image.png",
      description:
        "Global remote digital agency providing web development, digital marketing, Meta & Google Ads, SEO, GEO & AI Search optimization, and brand & UI/UX design.",
      areaServed: "Worldwide",
      serviceType: [
        "Web Development",
        "Conversion Website Design",
        "Digital Marketing",
        "Paid Ads & Funnel Strategy",
        "Search Engine Optimization (SEO)",
        "Generative Engine Optimization (GEO)",
        "Answer Engine Optimization (AEO)",
        "Brand Identity & UI/UX Design",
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
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable} ${jbmono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(AGENCY_SCHEMA_JSONLD) }}
        />
        <meta property="og:site_name" content="Brandsor" />
        <meta name="theme-color" content="#F2A900" />
      </head>
      <body className="font-sans bg-ivory text-ink dark:bg-ink dark:text-ivory min-h-screen overflow-x-clip antialiased transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
