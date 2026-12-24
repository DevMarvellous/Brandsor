import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroMotionBackdrop from "@/components/HeroMotionBackdrop";
import { STUDIO_GUIDES, getGuideBySlug } from "@/lib/guides-data";

export function generateStaticParams() {
  return STUDIO_GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const guide = getGuideBySlug(params.slug);
  if (!guide) return { title: "Guide Not Found" };

  const url = `https://brandsor.xyz/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: `${guide.title} | Brandsor`,
      description: guide.description,
      url,
      publishedTime: guide.publishedAt,
      images: [
        {
          url: "https://brandsor.xyz/og-banner-v2.png",
          secureUrl: "https://brandsor.xyz/og-banner-v2.png",
          width: 1200,
          height: 630,
          alt: guide.title,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: ["https://brandsor.xyz/og-banner-v2.png"],
    },
  };
}

export default function GuideDetailPage({ params }: { params: { slug: string } }) {
  const guide = getGuideBySlug(params.slug);
  if (!guide) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        datePublished: guide.publishedAt,
        dateModified: guide.publishedAt,
        author: { "@type": "Organization", name: "Brandsor", url: "https://brandsor.xyz" },
        publisher: {
          "@type": "Organization",
          name: "Brandsor",
          logo: { "@type": "ImageObject", url: "https://brandsor.xyz/icon-512.png" },
        },
        mainEntityOfPage: `https://brandsor.xyz/guides/${guide.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://brandsor.xyz" },
          { "@type": "ListItem", position: 2, name: "Guides", item: "https://brandsor.xyz/guides" },
          {
            "@type": "ListItem",
            position: 3,
            name: guide.title,
            item: `https://brandsor.xyz/guides/${guide.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#1D1D1F]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#09090B] text-white border-b border-[#F2A900]/25">
          <HeroMotionBackdrop />
          <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-28 pb-14 sm:pt-36 sm:pb-20 space-y-5">
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-300 hover:text-[#F2A900] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              All Guides
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#F2A900]/40 bg-[#F2A900]/15 px-3 py-1 font-mono text-xs font-bold text-[#F2A900]">
                {guide.category}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-300">
                <Clock className="w-3.5 h-3.5" />
                {guide.readTime}
              </span>
            </div>

            <h1
              className="font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-white"
              style={{ fontSize: "clamp(1.9rem, 4.5vw, 3.25rem)" }}
            >
              {guide.title}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-zinc-300">{guide.summary}</p>
          </div>
        </section>

        <section className="py-12 sm:py-20">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
            <article className="apple-panel p-6 sm:p-10 md:p-12 space-y-10">
              {guide.sections.map((sec) => (
                <div key={sec.heading} className="space-y-4">
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#1D1D1F] leading-snug">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p) => (
                    <p key={p} className="text-base sm:text-[17px] leading-[1.85] text-[#424245]">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="pt-2 space-y-3">
                      {sec.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 text-base leading-relaxed text-[#1D1D1F]"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#09090B] text-[#F2A900] flex items-center justify-center shrink-0 mt-1">
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </article>

            {/* Bottom Action Panel */}
            <div className="rounded-[24px] bg-[#09090B] text-white p-7 sm:p-10 border border-[#F2A900]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h2 className="font-display font-extrabold text-2xl tracking-tight">
                  Want Brandsor to handle this for you?
                </h2>
                <p className="text-sm sm:text-base text-zinc-300">
                  Send a 60-second brief and get a clear scope, timeline, and fixed quote within 24
                  hours.
                </p>
              </div>
              <Link
                href={guide.ctaHref}
                className="apple-btn-signal min-h-[50px] inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm sm:text-base font-bold shrink-0"
              >
                {guide.ctaLabel}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
