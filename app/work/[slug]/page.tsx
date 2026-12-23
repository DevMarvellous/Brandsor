import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Palette,
  Megaphone,
  Code2,
  PlayCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ConceptMockupCanvas } from "@/components/StudioMockups";
import { STUDIO_CONCEPTS, getConceptBySlug } from "@/lib/agency-data";

export function generateStaticParams() {
  return STUDIO_CONCEPTS.map((concept) => ({
    slug: concept.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const concept = getConceptBySlug(params.slug);
  if (!concept) {
    return {
      title: "Concept Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: concept.title,
    description: concept.summary,
    alternates: {
      canonical: `/work/${concept.slug}`,
    },
    openGraph: {
      title: `${concept.title} | Brandsor`,
      description: concept.tagline,
      url: `https://brandsor.xyz/work/${concept.slug}`,
      images: [
        {
          url: "https://brandsor.xyz/og-banner-v2.png",
          secureUrl: "https://brandsor.xyz/og-banner-v2.png",
          width: 1200,
          height: 630,
          alt: concept.title,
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

export default function ConceptDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const concept = getConceptBySlug(params.slug);
  if (!concept) {
    notFound();
  }

  const otherConcepts = STUDIO_CONCEPTS.filter((item) => item.slug !== concept.slug);

  const disciplines = [
    {
      label: "Brand & UI Design",
      title: "Brand & Interface Direction",
      detail: concept.disciplineBreakdown.design,
      Icon: Palette,
    },
    {
      label: "Marketing & Paid Ads",
      title: "Offer & Acquisition Architecture",
      detail: concept.disciplineBreakdown.marketing,
      Icon: Megaphone,
    },
    {
      label: "Web Engineering",
      title: "Performance, Search & Tracking",
      detail: concept.disciplineBreakdown.engineering,
      Icon: Code2,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface-light text-obsidian">
      <Navbar />

      <main className="flex-1">
        {/* 1. DARK ARCHITECTURAL HERO + FRAMED MOCKUP */}
        <section className="bg-obsidian text-white border-b border-white/[0.08]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-16 sm:pt-14 sm:pb-20">
            {/* Breadcrumb */}
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 hover:text-signal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded-md py-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Craft &amp; Studio Concepts
            </Link>

            {/* Title & Framing */}
            <div className="mt-8 max-w-4xl space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-signal text-obsidian font-mono text-[11px] font-bold px-3 py-1">
                  {concept.badge}
                </span>
                <span className="rounded-full border border-white/15 bg-surface-dark px-3 py-1 font-mono text-xs text-zinc-300">
                  {concept.industry}
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {concept.timeline}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.08] text-white">
                {concept.title}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-3xl">
                {concept.tagline}
              </p>
            </div>

            {/* Large Framed ConceptMockupCanvas Hero Visual */}
            <div className="mt-10 rounded-[24px] border border-white/15 bg-surface-dark p-3 sm:p-5">
              <ConceptMockupCanvas variant={concept.mockupVariant} />

              <div className="mt-4 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4 px-1">
                <span className="font-mono text-xs text-zinc-400">
                  Scope: {concept.category}
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-zinc-400">
                    System palette
                  </span>
                  {concept.palette.map((hex) => (
                    <span
                      key={hex}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-obsidian px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-white/25"
                        style={{ backgroundColor: hex }}
                      />
                      {hex}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Real Spec Benchmarks Row */}
            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {concept.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/10 bg-surface-dark px-4 py-4 sm:px-5 sm:py-5"
                >
                  <p className="font-display font-extrabold text-2xl sm:text-3xl tabular-nums tracking-tight text-signal leading-none">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs sm:text-[13px] leading-snug text-zinc-300">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. CHALLENGE & STRATEGIC APPROACH */}
        <section className="bg-white border-b border-black/[0.08] py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              <div className="lg:col-span-6 rounded-3xl bg-surface-light border border-black/[0.08] p-7 sm:p-9 space-y-4">
                <h2 className="font-display font-bold text-2xl tracking-tight text-obsidian">
                  Where buyer trust and pipeline usually break.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-700">
                  {concept.challenge}
                </p>
              </div>

              <div className="lg:col-span-6 rounded-3xl bg-obsidian text-white border border-white/10 p-7 sm:p-9 space-y-4">
                <h2 className="font-display font-bold text-2xl tracking-tight text-white">
                  How Brandsor engineered a cohesive system.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                  {concept.approach}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. THREE-DISCIPLINE BREAKDOWN */}
        <section className="bg-surface-light py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-obsidian max-w-2xl mb-12">
              Design, marketing, and engineering built in one sprint.
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {disciplines.map(({ label, title, detail, Icon }) => (
                <article
                  key={label}
                  className="rounded-3xl bg-white border border-black/[0.08] p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium text-zinc-600">
                        {label}
                      </span>
                      <Icon className="w-4 h-4 text-obsidian" />
                    </div>

                    <h3 className="font-display font-bold text-xl tracking-tight text-obsidian">
                      {title}
                    </h3>

                    <p className="text-sm leading-relaxed text-zinc-600">{detail}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Concrete Deliverables Panel */}
            <div className="mt-8 rounded-3xl bg-white border border-black/[0.08] p-7 sm:p-9">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 space-y-2.5">
                  <h3 className="font-display font-bold text-2xl tracking-tight text-obsidian">
                    What ships in a sprint like this.
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600">
                    Every artifact is handed over cleanly with full code, design, and ad-account
                    ownership.
                  </p>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {concept.deliverables.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl bg-surface-light border border-black/[0.07] px-4 py-4 flex items-start gap-3"
                    >
                      <span className="w-6 h-6 rounded-full bg-obsidian text-signal flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-sm font-medium text-obsidian leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. MORE STUDIO CONCEPTS */}
        <section className="bg-white border-t border-black/[0.08] py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-obsidian">
                More studio concepts from Brandsor.
              </h2>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-obsidian hover:text-zinc-600 transition-colors"
              >
                All Concepts
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherConcepts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/work/${item.slug}`}
                  className="group rounded-3xl border border-black/[0.08] bg-surface-light p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors duration-200 hover:border-black/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                >
                  <div className="space-y-4">
                    <ConceptMockupCanvas variant={item.mockupVariant} compact />
                    <div className="space-y-1.5">
                      <p className="font-mono text-xs font-medium text-zinc-600">
                        {item.industry} &mdash; {item.timeline}
                      </p>
                      <h3 className="font-display font-bold text-lg text-obsidian group-hover:text-zinc-600 transition-colors leading-snug">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-obsidian">
                    Inspect Blueprint
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CONVERSION CTA BAND */}
        <section className="bg-obsidian text-white border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
            <div className="rounded-[28px] border border-white/15 bg-surface-dark p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3.5">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-white leading-tight">
                  Start with a free 3-minute teardown or scope your sprint directly.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                  Whether you want Marvellous and Timothy to review your current website first or
                  jump straight into a focused build, you get direct founder access from day one.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link
                  href="/teardown"
                  className="group min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-7 py-3.5 text-sm font-bold transition-colors duration-200 whitespace-nowrap"
                >
                  <PlayCircle className="w-4 h-4 shrink-0" />
                  Request Free 3-Min Teardown
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/contact"
                  className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full border border-white/20 hover:border-white/45 text-white px-7 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Scope a Similar Sprint
                  <ArrowRight className="w-4 h-4 shrink-0" />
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
