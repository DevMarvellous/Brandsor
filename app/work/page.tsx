import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  PlayCircle,
  Layers,
  Gauge,
  Target,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ConceptMockupCanvas } from "@/components/StudioMockups";
import { STUDIO_CONCEPTS } from "@/lib/agency-data";

export const metadata: Metadata = {
  title: "Craft & Studio Concepts",
  description:
    "Explore Brandsor's gallery of studio concepts, conversion interfaces, brand systems, and paid acquisition blueprints built by our 3-person senior pod.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Craft & Studio Concepts | Brandsor",
    description:
      "Interfaces, brand systems, and paid acquisition funnels engineered by Brandsor's senior Designer, Marketer, and Web Engineer.",
    url: "https://brandsor.xyz/work",
  },
};

const CRAFT_STANDARDS = [
  {
    label: "3-Discipline Alignment",
    detail: "Brand UI, ad messaging, and production code built together.",
    Icon: Layers,
  },
  {
    label: "Sub-1.5s Mobile Speed",
    detail: "Custom Next.js builds tuned for 95+ Lighthouse performance.",
    Icon: Gauge,
  },
  {
    label: "Tracked Pipeline",
    detail: "Every interface ships with verified GA4 and CAPI attribution.",
    Icon: Target,
  },
];

export default function WorkPage() {
  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-obsidian">
      <Navbar />

      <main className="flex-1">
        {/* 1. EDITORIAL DARK HEADER */}
        <section className="relative bg-obsidian bg-studio-grid-dark text-white overflow-hidden border-b border-white/[0.08]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-obsidian-glow" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-16 sm:pt-20 sm:pb-20">
            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-surface-dark/90 px-3.5 py-1.5">
                <span className="w-2 h-2 rounded-full bg-signal" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300">
                  Selected Craft · Three Disciplines
                </span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.06] text-white">
                Craft &amp; Studio Concepts
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-2xl">
                Interactive product surfaces, brand direction, and paid acquisition blueprints
                demonstrating how our Designer, Digital Marketer, and Lead Engineer build cohesive
                revenue systems from the ground up.
              </p>
            </div>

            {/* Concrete Studio Craft Benchmarks Strip */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
              {CRAFT_STANDARDS.map(({ label, detail, Icon }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-surface-dark/80 px-5 py-4 flex items-start gap-3.5"
                >
                  <span className="w-9 h-9 rounded-xl bg-obsidian border border-signal/30 text-signal flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-white">{label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. GALLERY-GRADE STUDIO CONCEPT SHOWCASE */}
        <section className="bg-alabaster bg-studio-grid-light py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
            {STUDIO_CONCEPTS.map((concept, index) => {
              const indexLabel = String(index + 1).padStart(2, "0");
              const isReversed = index % 2 === 1;

              return (
                <article
                  key={concept.slug}
                  className="group rounded-[32px] border border-black/[0.08] bg-white p-5 sm:p-8 lg:p-10 shadow-studio-sm hover:shadow-studio-md transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* Framed Visual Showcase */}
                    <div
                      className={`lg:col-span-7 space-y-4 ${
                        isReversed ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <div className="rounded-[24px] bg-obsidian p-2.5 sm:p-3 border border-black/10 shadow-studio-md">
                        <ConceptMockupCanvas variant={concept.mockupVariant} />
                      </div>

                      {/* Architectural Spec Caption Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                            Palette
                          </span>
                          <div className="flex items-center gap-1.5">
                            {concept.palette.map((hex) => (
                              <span
                                key={hex}
                                title={hex}
                                className="w-4 h-4 rounded-full border border-black/15"
                                style={{ backgroundColor: hex }}
                              />
                            ))}
                          </div>
                        </div>

                        <span className="font-mono text-[11px] text-zinc-500">
                          {concept.category}
                        </span>
                      </div>
                    </div>

                    {/* Editorial Breakdown & Deliverables */}
                    <div
                      className={`lg:col-span-5 flex flex-col justify-between gap-6 ${
                        isReversed ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs font-bold text-amber-ink">
                            {indexLabel}
                          </span>
                          <span className="rounded-full bg-obsidian text-white font-mono text-[10px] font-semibold uppercase tracking-wider px-3 py-1">
                            {concept.badge}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-amber-ink">
                            {concept.industry}
                          </span>
                        </div>

                        <h2 className="font-display font-extrabold text-2xl sm:text-[28px] tracking-tight text-obsidian leading-tight">
                          <Link
                            href={`/work/${concept.slug}`}
                            className="hover:text-amber-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded-md"
                          >
                            {concept.title}
                          </Link>
                        </h2>

                        <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600">
                          {concept.summary}
                        </p>
                      </div>

                      {/* Concrete Deliverables */}
                      <div className="pt-5 border-t border-black/[0.08] space-y-3">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
                          Technical &amp; Marketing Deliverables
                        </p>
                        <ul className="space-y-2">
                          {concept.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-zinc-700 leading-snug"
                            >
                              <Check className="w-4 h-4 text-amber-ink shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Spec Metrics */}
                      <div className="grid grid-cols-2 gap-3">
                        {concept.metrics.slice(0, 2).map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-2xl bg-alabaster border border-black/[0.07] px-3.5 py-3"
                          >
                            <p className="font-display font-extrabold text-lg text-obsidian leading-none">
                              {metric.value}
                            </p>
                            <p className="mt-1 text-[11px] text-zinc-600 leading-snug">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Card Footer Action */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <span className="font-mono text-[11px] text-zinc-500">
                          {concept.timeline}
                        </span>

                        <Link
                          href={`/work/${concept.slug}`}
                          className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-obsidian hover:bg-zinc-800 text-white px-5 py-2.5 text-sm font-bold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2"
                        >
                          Inspect Full Teardown
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. BOTTOM FREE 3-MIN TEARDOWN CTA BAND */}
        <section className="relative bg-obsidian bg-studio-grid-dark text-white border-t border-white/10 overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-obsidian-glow" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
            <div className="rounded-[32px] border border-white/15 bg-surface-dark/90 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-studio-dark">
              <div className="max-w-2xl space-y-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal">
                  Free 3-Minute Video Teardown
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight text-white">
                  Want this level of clarity applied to your own site and funnel?
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                  Send us your website or active ad URL. Our Designer, Marketer, and Engineer will
                  record a tailored 3-minute walkthrough pinpointing the highest-leverage visual,
                  messaging, and speed improvements to ship first.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link
                  href="/teardown"
                  className="group min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-7 py-3.5 text-sm font-bold shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
                >
                  <PlayCircle className="w-4 h-4 shrink-0" />
                  Request Free 3-Min Teardown
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/contact"
                  className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full border border-white/20 hover:border-white/45 text-white px-7 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                >
                  Start a Project Brief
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
