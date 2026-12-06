import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/lib/agency-data";

export default function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 shadow-sm hover:border-primary/80 transition-all hover:-translate-y-0.5"
    >
      {/* Bespoke Visual Identity Artboard Header */}
      <div
        className="relative p-6 sm:p-7 flex flex-col justify-between min-h-[220px]"
        style={{ backgroundColor: study.heroBg, color: study.heroInk }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider"
            style={{
              backgroundColor:
                study.kind === "Client Project" ? study.heroAccent : "rgba(255,255,255,0.12)",
              color: study.kind === "Client Project" ? "#0B0B0F" : study.heroInk,
            }}
          >
            {study.kind}
          </span>
          <span className="font-mono text-xs opacity-75">{study.timeline}</span>
        </div>

        <div className="mt-6">
          <p
            className="font-mono text-xs uppercase tracking-widest opacity-80"
            style={{ color: study.heroAccent }}
          >
            {study.category}
          </p>
          <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
            {study.client}
          </h3>
        </div>

        {/* Palette Preview Dots */}
        <div className="mt-5 flex items-center justify-between gap-3 pt-4 border-t border-white/15">
          <div className="flex items-center gap-1.5">
            {study.palette.map((c) => (
              <span
                key={c.hex}
                className="w-5 h-5 rounded-full border border-white/25"
                style={{ backgroundColor: c.hex }}
                title={`${c.name} (${c.hex})`}
              />
            ))}
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-xs font-bold group-hover:translate-x-0.5 transition-transform">
            View Case
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>

      {/* Card Body + Outcomes */}
      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <h4 className="font-display font-bold text-lg text-ink dark:text-ivory">
            {study.title}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
            {study.tagline}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
          {study.outcomes.slice(0, 2).map((o) => (
            <div key={o.label} className="rounded-xl bg-ivory dark:bg-ink/60 p-3">
              <div className="font-display font-extrabold text-lg text-ink dark:text-primary">
                {o.metric}
              </div>
              <div className="mt-0.5 text-xs leading-snug text-zinc-600 dark:text-zinc-400">
                {o.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}
