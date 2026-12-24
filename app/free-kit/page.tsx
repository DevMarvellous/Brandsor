import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroMotionBackdrop from "@/components/HeroMotionBackdrop";
import FreeKitClient from "@/components/FreeKitClient";

export const metadata: Metadata = {
  title: "Free Ad & Website Leak Grader + 15 Video Ad Hooks",
  description:
    "Grade your website and paid ads in 60 seconds with Brandsor's free interactive Leak Grader, and copy 15 proven 3-second video ad hooks for e-commerce, SaaS, and service brands.",
  alternates: { canonical: "/free-kit" },
  openGraph: {
    title: "Free Ad & Website Leak Grader + 15 Video Ad Hooks | Brandsor",
    description:
      "Interactive 8-point Ad & Website Leak Grader + 15 copy-paste 3-second video ad hooks. Zero login required.",
    url: "https://brandsor.xyz/free-kit",
    images: [
      {
        url: "https://brandsor.xyz/og-banner-v2.png",
        secureUrl: "https://brandsor.xyz/og-banner-v2.png",
        width: 1200,
        height: 630,
        alt: "Brandsor Free Video Hook Kit & Leak Grader",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://brandsor.xyz/og-banner-v2.png"],
  },
};

const FREE_KIT_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://brandsor.xyz/" },
        { "@type": "ListItem", position: 2, name: "Free Kit", item: "https://brandsor.xyz/free-kit" },
      ],
    },
    {
      "@type": "WebApplication",
      name: "Brandsor Ad & Website Leak Grader + Video Hook Kit",
      url: "https://brandsor.xyz/free-kit",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      provider: { "@id": "https://brandsor.xyz/#organization" },
    },
  ],
};

export default function FreeKitPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#09090B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FREE_KIT_JSONLD) }}
      />
      <Navbar />

      <main className="flex-1">
        {/* DARK ATMOSPHERIC HERO */}
        <section className="relative overflow-hidden bg-[#09090B] text-white border-b border-white/10">
          <HeroMotionBackdrop />
          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20">
            <div className="max-w-3xl space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F2A900]/35 bg-[#F2A900]/12 px-3.5 py-1 font-mono text-xs font-semibold text-[#F2A900]">
                Free Studio Resource · Zero Login Required
              </span>
              <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.04]">
                Find where your ads leak money—and grab{" "}
                <span className="text-[#F2A900]">15 scroll-stopping hooks.</span>
              </h1>
              <p className="text-base sm:text-xl text-zinc-300 leading-relaxed max-w-2xl">
                Score your website, video ads, and tracking in under a minute, then copy proven
                3-second video hooks you can use right away.
              </p>
            </div>
          </div>
        </section>

        {/* INTERACTIVE FREE KIT */}
        <section className="py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <FreeKitClient />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
