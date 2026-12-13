import Link from "next/link";
import { ArrowLeft, ArrowUpRight, PlayCircle, Compass, Layers, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const RECOVERY_LINKS = [
  {
    index: "01",
    title: "Selected Craft",
    description: "Inspect our interactive web, brand, and funnel blueprints.",
    href: "/work",
    cta: "Explore Craft",
    Icon: Layers,
  },
  {
    index: "02",
    title: "Free 3-Min Teardown",
    description: "Send your link for a custom video review from all 3 senior leads.",
    href: "/teardown",
    cta: "Request Teardown",
    Icon: PlayCircle,
  },
  {
    index: "03",
    title: "Start a Project",
    description: "Share a 60-second brief and receive a scoped reply within 24 hours.",
    href: "/contact",
    cta: "Open Brief",
    Icon: Send,
  },
];

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-white">
      <Navbar />

      <main className="relative flex-1 bg-obsidian bg-studio-grid-dark overflow-hidden flex items-center">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-obsidian-glow" />

        <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Architectural 404 Signal Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[28px] border border-white/12 bg-surface-dark/95 p-7 sm:p-9 shadow-studio-dark overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-signal/12 blur-3xl"
                />

                <div className="relative flex items-center justify-between gap-2 pb-5 border-b border-white/[0.08]">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
                    <span className="w-2 h-2 rounded-full bg-signal animate-pulse-dot" />
                    Status 404
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    brandsor.xyz
                  </span>
                </div>

                <div className="relative py-8 sm:py-10 text-center">
                  <p
                    aria-hidden="true"
                    className="font-display font-extrabold text-[84px] sm:text-[116px] leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-signal/70 select-none"
                  >
                    404
                  </p>
                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                    Route Not Found
                  </p>
                </div>

                <div className="relative pt-5 border-t border-white/[0.08] flex items-center justify-between gap-3 text-[11px] font-mono text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-signal shrink-0" />
                    Global Remote Studio
                  </span>
                  <span className="text-emerald-300">Systems Online</span>
                </div>
              </div>
            </div>

            {/* Right Recovery Copy & Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface-dark/90 px-3.5 py-1.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300">
                  Dead End · Quick Recovery
                </span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.08] text-white">
                This page doesn&apos;t exist—
                <span className="text-signal">or moved somewhere sharper.</span>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-xl">
                The link you followed may be outdated or mistyped. Jump back to the studio
                homepage, inspect our selected craft, or request a free 3-minute teardown of your
                website.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <Link
                  href="/"
                  className="group min-h-[50px] inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-signal hover:bg-signal-hover text-obsidian px-6 py-3.5 text-sm font-bold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5" />
                  Back Home
                </Link>

                <Link
                  href="/teardown"
                  className="group min-h-[50px] inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/20 hover:border-signal/60 bg-white/[0.03] hover:bg-white/[0.07] text-white px-6 py-3.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                >
                  <PlayCircle className="w-4 h-4 shrink-0 text-signal" />
                  Free 3-Min Teardown
                  <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* 3-Card Architectural Recovery Row */}
          <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {RECOVERY_LINKS.map((item) => {
              const Icon = item.Icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-2xl border border-white/10 bg-surface-dark/80 hover:border-signal/45 p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-signal">
                        {item.index}
                      </span>
                      <span className="w-9 h-9 rounded-xl bg-obsidian border border-white/10 text-zinc-300 group-hover:text-signal group-hover:border-signal/35 flex items-center justify-center transition-colors">
                        <Icon className="w-4 h-4" />
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-lg text-white tracking-tight">
                      {item.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-zinc-200 group-hover:text-signal transition-colors">
                    {item.cta}
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
