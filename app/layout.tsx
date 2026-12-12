import type { Metadata } from bnextw;
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from bnext/font/googleU;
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
    default: "Brandsor | Websites, Digital Marketing & Design",
    template: "%s | Brandsor",
  },
  description:
    "Brandsor helps businesses build clear websites, improve online visibility and reach customers through web development, SEO, digital marketing and design.",
  keywords: [
    "Brandsor",
    "digital agency",
    "branding agency",
    "web development agency",
    "digital marketing agency",
    "brand identity design",
    "search engine optimisation",
    "AI search optimisation",
  ],
  authors: [{ name: "Brandsor" }],
  creator: "Brandsor",
  publisher: "Brandsor",
  category: "Digital Agency",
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
    title: "Brandsor | Websites, Digital Marketing & Design",
    description:
      "Websites, digital marketing, SEO and design to help businesses improve their online presence.",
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
    title: "Brandsor | Websites & Digital Marketing",
    description:
      "Websites, SEO, digital marketing and design that help businesses reach and serve customers online.",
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
    ],
    shortcut: [{ url: "/favicon.png", sizes: "32x32", type: "image/png" }],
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
      sameAs: ["https://www.linkedin.com/company/brandsor"],
      logo: {
        "@type": "ImageObject",
        url: "https://brandsor.xyz/icon.svg",
      },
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
        "Remote digital agency providing website development, digital marketing, search engine optimisation and design.",
      areaServed: "Worldwide",
      serviceType: [
        "Web Development",
        "Conversion Website Design",
        "Digital Marketing",
        "Paid Ads & Funnel Strategy",
        "Search Engine Optimization (SEO)",
        "Generative Engine Optimization (GEO)",
        "Answer Engine Optimization (AEO)",
        "Visual Design & UI/UX Design",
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
