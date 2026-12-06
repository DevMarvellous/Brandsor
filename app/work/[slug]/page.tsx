import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, X } from "lucide-react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PaletteCopyGrid from "@/components/PaletteCopyGrid";
import { AGENCY_CASE_STUDIES } from "@/lib/agency-data";

export function generateStaticParams() {
  return AGENCY_CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = AGENCY_CASE_STUDIES.find((s) => s.slug === params.slug);
  if (!study) return { title: "Case Study — Brandsor" };
  return {
    title: `${study.client}: ${study.title} — Brandsor`,
    description: study.tagline,
  };
}

export default function CaseStudyDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const study = AGENCY_CASE_STUDIES.find((s) => s.slug === params.slug);
  if (!study) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-ivory dark:bg-ink text-ink dark:text-ivory">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-10 sm:px-6 sm:py-14 space-y-12">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Work
        </Link>

        {/* Case Hero Card */}
        <section
          className="rounded-3xl p-7 sm:p-10 lg:p-12 shadow-lg"
          style={{ backgroundColor: study.heroBg, color: study.heroInk }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className="rounded-full px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider"
              style={{
                backgroundColor:
                  study.kind === "Client Project" ? study.heroAccent : "rgba(255,255,255,0.14)",
                color: study.kind === "Client Project" ? "#0B0B0F" : study.heroInk,
              }}
            >
              {study.kind}
            </span>
            <span className="font-mono text-xs opacity-80">
              {study.year} · {study.timeline}
            </span>
          </div>

          <p
            className="mt-6 font-mono text-xs uppercase tracking-widest"
            style={{ color: study.heroAccent }}
          >
            {study.client} · {study.category}
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            {study.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed opacity-90 max-w-3xl">
            {study.tagline}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/15">
            {study.outcomes.map((o) => (
              <div
                key={o.label}
                className="rounded-2xl bg-white/10 backdrop-blur p-4 border border-white/10"
              >
                <div
                  className="font-display text-2xl sm:text-3xl font-extrabold"
                  style={{ color: study.heroAccent }}
                >
                  {o.metric}
                </div>
                <p className="mt-1 text-xs leading-relaxed opacity-85">{o.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Challenge, Strategy, Execution */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "01 · The Challenge", body: study.challenge },
            { label: "02 · The Strategy", body: study.strategy },
            { label: "03 · The Execution", body: study.execution },
          ].map((col) => (
            <div
              key={col.label}
              className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6"
            >
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary-dark dark:text-primary">
                {col.label}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {col.body}
              </p>
            </div>
          ))}
        </section>

        {/* Before & After Comparison */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
              Before
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
              {study.beforePoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <X className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-primary/50 bg-ink text-ivory p-6">
            <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
              After Transformation
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-zinc-200">
              {study.afterPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Color Palette System (1-Click Copy Hex) */}
        <section className="space-y-4">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
              Visual System
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold">
              Approved Palette (Tap to Copy Hex)
            </h2>
          </div>
          <PaletteCopyGrid palette={study.palette} />
        </section>

        {/* Typography & Deliverables */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500">
              Typography Pairing
            </h3>
            <p className="mt-3 font-display text-2xl font-extrabold">{study.typography.display}</p>
            <p className="mt-1 font-mono text-xs text-primary-dark dark:text-primary">
              Paired with {study.typography.body}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {study.typography.pairingNote}
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500">
              Scope Deliverables
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
              {study.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Next CTA */}
        <section className="rounded-3xl bg-ink text-ivory border border-zinc-800 p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-extrabold">
              Want a comparable system built for your company?
            </h2>
            <p className="mt-1 text-sm text-zinc-300">
              Start with our Scope Estimator or tell us about your business directly.
            </p>
          </div>
          <Link
            href={`/contact?service=${encodeURIComponent(study.category)}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-ink px-6 py-3.5 text-sm font-bold shrink-0 transition-colors"
          >
            Start Similar Project
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
