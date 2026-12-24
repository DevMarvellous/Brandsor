import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroMotionBackdrop from "@/components/HeroMotionBackdrop";
import { BRANDSOR_SERVICES } from "@/lib/services-seo";

export const metadata: Metadata = {
  title: "Services — Custom Websites, Brand Design, AI Promo Videos & Paid Ads",
  description:
    "Four services in one studio: fast custom websites and SEO, brand and UI design, AI promo videos, and Meta and Google paid ads.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Brandsor Services — Websites, Brand Design, AI Video & Paid Ads",
    description:
      "One founder-led digital studio handling brand identity, fast custom websites, AI promo videos, and paid ads under one roof.",
    url: "https://brandsor.xyz/services",
    images: [
      {
        url: "https://brandsor.xyz/og-banner-v2.png",
        secureUrl: "https://brandsor.xyz/og-banner-v2.png",
        width: 1200,
        height: 630,
        alt: "Brandsor Services",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://brandsor.xyz/og-banner-v2.png"],
  },
};

const SERVICES_INDEX_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://brandsor.xyz/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://brandsor.xyz/services" },
      ],
    },
    {
      "@type": "CollectionPage",
      name: "Brandsor Digital Studio Services",
      url: "https://brandsor.xyz/services",
      description:
        "Custom websites, SEO & AI search optimization, brand identity & UI design, AI promo video production, and Meta & Google paid ads.",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: BRANDSOR_SERVICES.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: service.shortTitle,
          url: `https://brandsor.xyz/services/${service.slug}`,
        })),
      },
    },
  ],
};

export default function ServicesIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#09090B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICES_INDEX_JSONLD) }}
      />
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#09090B] text-white border-b border-white/10">
          <HeroMotionBackdrop />
          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20">
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.04] max-w-3xl">
              Four core services built to work as{" "}
              <span className="text-[#F2A900]">one growth system.</span>
            </h1>
            <p className="mt-4 text-base text-zinc-300 leading-relaxed sm:hidden">
              Brand design, fast websites, AI promo videos, and paid ads under one studio.
            </p>
            <p className="mt-6 hidden sm:block text-lg sm:text-xl text-zinc-200 leading-relaxed max-w-2xl">
              Brandsor combines brand design, custom web engineering, AI &amp; motion promo videos,
              and paid ads inside one studio—so your brand looks sharp, loads fast, and brings in
              measurable leads.
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {BRANDSOR_SERVICES.map((service) => (
                <article
                  key={service.slug}
                  className="group apple-panel p-7 sm:p-8 flex flex-col justify-between gap-6 transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-zinc-600">
                        {service.tag}
                      </span>
                      <span className="rounded-full bg-[#F2A900]/15 border border-[#F2A900]/35 px-3.5 py-1 font-mono text-xs font-semibold tabular-nums text-[#8A5A00]">
                        {service.timeline}
                      </span>
                    </div>

                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#09090B]">
                      {service.shortTitle}
                    </h2>

                    <p className="text-sm text-zinc-600 leading-relaxed sm:hidden">
                      {service.aeoAnswer.split(". ")[0]}.
                    </p>
                    <p className="hidden sm:block text-base text-zinc-600 leading-relaxed">
                      {service.aeoAnswer}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-[#09090B] hover:text-zinc-600 transition-colors"
                    >
                      Deliverables &amp; FAQs
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                    <Link
                      href={`/contact?sprint=${service.sprintParam}`}
                      className="apple-btn-signal inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold"
                    >
                      Start Sprint
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 rounded-[28px] bg-[#09090B] text-white border border-white/10 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl space-y-2">
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight">
                  Not sure which sprint fits best?
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  Grade your website and ads in 60 seconds with our free Leak Grader, or send a
                  quick project brief and get a clear scope within 24 hours.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="apple-btn-signal min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold whitespace-nowrap"
                >
                  Start a Project
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/free-kit"
                  className="apple-btn-glass-dark min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4 text-[#F2A900]" />
                  Free Leak Grader
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
