import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter", fallback: ["system-ui", "arial"], adjustFontFallback: false });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-jakarta", fallback: ["system-ui", "arial"], adjustFontFallback: false });
const jbmono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-jbmono", fallback: ["ui-monospace", "monospace"], adjustFontFallback: false });

export const metadata: Metadata = {
  title: { default: "Brandsor | Web Development & Digital Marketing Agency", template: "%s | Brandsor" },
  description: "Brandsor helps businesses grow online through clear, effective websites and digital marketing.",
  keywords: ["Brandsor", "digital agency", "web development agency", "digital marketing agency", "SEO", "AI search optimisation"],
  authors: [{ name: "Brandsor" }],
  creator: "Brandsor",
  publisher: "Brandsor",
  category: "Digital Agency",
  formatDetection: { email: false, address: false, telephone: false },
  metadataBase: new URL("https://brandsor.xyz"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "en_US", url: "https://brandsor.xyz",
    title: "Brandsor | Web Development & Digital Marketing Agency",
    description: "Websites and digital marketing that help businesses reach more customers.",
    siteName: "Brandsor",
    images: [
      { url: "/og-image.png", width: 1200, height: 630, alt: "Brandsor — Digital Agency", type: "image/png" },
      { url: "/og-whatsapp.png", width: 400, height: 400, alt: "Brandsor Agency", type: "image/png" }
    ]
  },
  twitter: { card: "summary_large_image", title: "Brandsor | Digital Agency", description: "Websites and digital marketing that help businesses grow online.", images: ["/og-image.png"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }]
  },
  manifest: "/manifest.json"
};

const AGENCY_SCHEMA_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": "https://brandsor.xyz/#organization", name: "Brandsor", url: "https://brandsor.xyz",
      logo: { "@type": "ImageObject", url: "https://brandsor.xyz/icon.svg" },
      sameAs: ["https://www.linkedin.com/company/brandsor"],
      contactPoint: [{ "@type": "ContactPoint", contactType: "sales", url: "https://brandsor.xyz/contact", availableLanguage: ["English"] }]
    },
    {
      "@type": "ProfessionalService", "@id": "https://brandsor.xyz/#service", name: "Brandsor Digital Agency", url: "https://brandsor.xyz",
      image: "https://brandsor.xyz/og-image.png",
      description: "Digital agency providing web development, digital marketing, search optimisation and design services.",
      areaServed: "Worldwide",
      serviceType: ["Web Development", "Digital Marketing", "Search Engine Optimization", "AI Search Optimization", "Brand and UI/UX Design"],
      provider: { "@id": "https://brandsor.xyz/#organization" }
    },
    { "@type": "WebSite", "@id": "https://brandsor.xyz/#website", url: "https://brandsor.xyz", name: "Brandsor", publisher: { "@id": "https://brandsor.xyz/#organization" } }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jakarta.variable} ${jbmono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(AGENCY_SCHEMA_JSONLD) }} />
        <meta property="og:site_name" content="Brandsor" />
        <meta name="theme-color" content="#F2A900" />
      </head>
      <body className="font-sans bg-ivory text-ink dark:bg-ink dark:text-ivory min-h-screen overflow-x-clip antialiased transition-colors duration-200">{children}</body>
    </html>
  );
}
