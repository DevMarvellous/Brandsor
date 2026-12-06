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
  title: "Brandsor — Brand Identity & High-Converting Web Design Agency",
  description:
    "Brandsor designs cohesive brand identities, fast conversion websites, and live Client Brand Portals for ambitious businesses ready to win buyer trust.",
  keywords: [
    "brand identity agency",
    "web design agency",
    "brand strategy",
    "conversion web design",
    "brand guidelines portal",
    "rebrand agency",
    "Brandsor",
  ],
  authors: [{ name: "Brandsor" }],
  creator: "Brandsor",
  publisher: "Brandsor",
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
    title: "Brandsor — Brand Identity & High-Converting Web Design Agency",
    description:
      "Cohesive visual identity systems, fast conversion websites, and permanent Live Brand Portals built for serious businesses.",
    siteName: "Brandsor",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Brandsor — Brand Identity & Web Design Agency",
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
    title: "Brandsor — Brand Identity & Web Design Agency",
    description:
      "Cohesive visual identity systems, fast conversion websites, and live Client Brand Portals.",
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
        <meta property="og:site_name" content="Brandsor" />
        <meta name="theme-color" content="#F2A900" />
      </head>
      <body className="font-sans bg-ivory text-ink dark:bg-ink dark:text-ivory min-h-screen overflow-x-clip antialiased transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
