"use client";

import { useState } from "react";
import type { MockupVariant } from "@/lib/agency-data";

type HeroTab = "system" | "funnel" | "vitals";

const HERO_TABS: { id: HeroTab; label: string }[] = [
  { id: "system", label: "UI & Craft" },
  { id: "funnel", label: "Paid Ads" },
  { id: "vitals", label: "Speed" },
];

export function HeroStudioShowcase() {
  const [activeTab, setActiveTab] = useState<HeroTab>("system");

  return (
    <div className="relative w-full max-w-[580px] mx-auto lg:ml-auto lg:mr-0 select-none">
      {/* Subtle architectural outer glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[28px] bg-gradient-to-b from-white/15 via-white/[0.04] to-signal/20 opacity-80"
      />

      {/* Primary Elevated Dark Studio Frame */}
      <div className="relative rounded-[27px] bg-surface-dark border border-white/10 shadow-studio-dark overflow-hidden">
        {/* Browser Chrome Bar */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/[0.08] bg-[#0D0D11]">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-signal/80" />
          </div>

          <div className="hidden xl:flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/[0.07] px-3 py-1 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-dot shrink-0" />
            <span className="font-mono text-[10px] tracking-wide text-zinc-400 whitespace-nowrap">
              brandsor.xyz/sprint
            </span>
          </div>

          {/* Interactive Discipline Switcher */}
          <div
            className="flex items-center gap-1 rounded-full bg-black/50 p-0.5 border border-white/[0.08] shrink-0"
            role="tablist"
            aria-label="Preview studio discipline"
          >
            {HERO_TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-medium whitespace-nowrap shrink-0 transition-all ${
                    selected
                      ? "bg-signal text-obsidian font-semibold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Composite Stage */}
        <div className="p-4 sm:p-5 bg-gradient-to-b from-[#13131A] to-[#0B0B0F]">
          <div className="grid grid-cols-12 gap-3.5 items-stretch">
            {/* Left Desktop Canvas (8 cols on sm+, 12 on mobile) */}
            <div className="col-span-12 sm:col-span-8 rounded-2xl border border-white/[0.08] bg-[#0B0B10] p-4 flex flex-col justify-between gap-4">
              {/* Mini site header */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-signal/15 border border-signal/40 flex items-center justify-center font-mono text-[9px] font-bold text-signal">
                    B
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                    {activeTab === "system" && "Brand + Web System"}
                    {activeTab === "funnel" && "Acquisition Engine"}
                    {activeTab === "vitals" && "Production Telemetry"}
                  </span>
                </div>
                <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
                  LIVE SPEC
                </span>
              </div>

              {/* Dynamic Middle Content by Tab */}
              {activeTab === "system" && (
                <div className="space-y-3.5">
                  <div>
                    <p className="font-display font-bold text-base sm:text-lg leading-snug tracking-tight text-white">
                      Authority design that converts cold traffic into booked revenue.
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                      Cohesive visual hierarchy, modular layout grids, and thumb-first CTAs crafted together.
                    </p>
                  </div>

                  {/* Crisp SVG Revenue / Conversion Area Chart */}
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">
                        Qualified Pipeline Velocity
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-signal">
                        +3.4x Lift
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 260 72"
                      className="w-full h-[64px] overflow-visible"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="brandsorGoldFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#F2A900" stopOpacity="0.34" />
                          <stop offset="100%" stopColor="#F2A900" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <line x1="0" y1="18" x2="260" y2="18" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                      <line x1="0" y1="42" x2="260" y2="42" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                      <path
                        d="M0 62 C 38 58, 62 50, 96 44 C 130 38, 152 24, 192 20 C 220 17, 238 11, 260 6 L 260 72 L 0 72 Z"
                        fill="url(#brandsorGoldFill)"
                      />
                      <path
                        d="M0 62 C 38 58, 62 50, 96 44 C 130 38, 152 24, 192 20 C 220 17, 238 11, 260 6"
                        fill="none"
                        stroke="#F2A900"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <circle cx="192" cy="20" r="3.5" fill="#09090B" stroke="#F2A900" strokeWidth="2" />
                      <circle cx="260" cy="6" r="4" fill="#F2A900" />
                    </svg>
                  </div>
                </div>
              )}

              {activeTab === "funnel" && (
                <div className="space-y-2.5">
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-zinc-400">01 · Meta &amp; Google Ads</span>
                      <span className="font-mono text-[10px] text-signal">3 Creative Angles</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-[88%] rounded-full bg-signal" />
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-zinc-400">02 · Dedicated Lander</span>
                      <span className="font-mono text-[10px] text-emerald-300">Message-Matched</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-[72%] rounded-full bg-emerald-400" />
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-zinc-400">03 · Booked Discovery Calls</span>
                      <span className="font-mono text-[10px] text-white">CAPI + GA4 Verified</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-[54%] rounded-full bg-white/80" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "vitals" && (
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { label: "LCP Mobile", value: "0.9s", note: "Fast cellular paint" },
                    { label: "CLS Shift", value: "0.00", note: "Zero layout jump" },
                    { label: "Schema Graph", value: "Valid", note: "Google + AI Search" },
                    { label: "Tracking", value: "100%", note: "Lead attribution" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-2.5"
                    >
                      <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">
                        {item.label}
                      </span>
                      <p className="mt-1 font-display font-bold text-lg text-white leading-none">
                        {item.value}
                      </p>
                      <p className="mt-1 text-[10px] text-emerald-300/90">{item.note}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Bottom Color & Typography Token Strip */}
              <div className="flex items-center justify-between pt-2 border-t border-white/[0.07]">
                <div className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-full bg-obsidian border border-white/30" />
                  <span className="w-3.5 h-3.5 rounded-full bg-alabaster border border-white/20" />
                  <span className="w-3.5 h-3.5 rounded-full bg-signal" />
                  <span className="ml-1 font-mono text-[9px] text-zinc-400">WCAG AA+</span>
                </div>
                <span className="font-mono text-[9px] text-zinc-400">Next.js · Tailwind · CAPI</span>
              </div>
            </div>

            {/* Right Overlapping Mobile Conversion Frame (4 cols on sm+, 12 on mobile) */}
            <div className="col-span-12 sm:col-span-4 rounded-2xl border border-white/15 bg-gradient-to-b from-[#1A1A22] to-[#0E0E13] p-3 flex flex-col justify-between gap-3 shadow-lg">
              {/* Phone notch */}
              <div className="w-10 h-1 rounded-full bg-white/20 mx-auto" />

              <div className="rounded-xl bg-alabaster text-obsidian p-3 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="inline-block font-mono text-[8px] font-bold uppercase tracking-widest text-amber-ink">
                    Mobile First
                  </span>
                  <p className="font-display font-extrabold text-xs leading-tight tracking-tight text-obsidian">
                    Turn ad clicks into booked calls.
                  </p>
                  <div className="space-y-1 pt-0.5">
                    <div className="h-1.5 w-full rounded bg-obsidian/10" />
                    <div className="h-1.5 w-4/5 rounded bg-obsidian/10" />
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  <div className="rounded-lg bg-white border border-black/10 px-2 py-1.5 flex items-center justify-between">
                    <span className="font-mono text-[8px] text-zinc-600">Response</span>
                    <span className="font-mono text-[8px] font-bold text-obsidian">&lt; 24h</span>
                  </div>
                  <div className="w-full rounded-lg bg-signal text-obsidian font-display font-bold text-[10px] text-center py-2">
                    Request Teardown →
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-signal" />
                <span className="font-mono text-[9px] text-zinc-400">375px Thumb-Tested</span>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry Bar: Lighthouse 99/100 + Conversion Panel */}
          <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Core Web Vitals Ring Card */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B10] px-3 py-3 flex items-center gap-2.5">
              <div className="relative w-10 h-10 shrink-0">
                <svg viewBox="0 0 44 44" className="w-10 h-10 -rotate-90" aria-hidden="true">
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    stroke="rgba(16,185,129,0.16)"
                    strokeWidth="3.5"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="111 114"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold text-emerald-300">
                  99
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-display font-bold text-xs text-white whitespace-nowrap">
                  Core Web Vitals 99/100
                </p>
                <p className="font-mono text-[10px] text-zinc-400 whitespace-nowrap">
                  0.9s LCP · Custom Next.js
                </p>
              </div>
            </div>

            {/* Live Campaign Conversion Panel */}
            <div className="rounded-2xl border border-signal/25 bg-signal/[0.06] px-3 py-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-mono text-[9px] uppercase tracking-wider text-signal whitespace-nowrap">
                  3-Person Pod Sync
                </p>
                <p className="font-display font-bold text-xs text-white mt-0.5 whitespace-nowrap">
                  Design · Ads · Code
                </p>
                <p className="text-[10px] text-zinc-400 whitespace-nowrap">
                  One sprint. Zero handoffs.
                </p>
              </div>
              <div className="flex -space-x-1.5 shrink-0">
                {["DS", "MK", "MA"].map((code) => (
                  <span
                    key={code}
                    className="w-6 h-6 rounded-full bg-obsidian border border-signal/40 text-signal font-mono text-[8px] font-bold flex items-center justify-center"
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ConceptMockupCanvas({
  variant,
  compact = false,
}: {
  variant: MockupVariant;
  compact?: boolean;
}) {
  if (variant === "fintech") {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A0F1A] text-white select-none ${
          compact ? "p-4" : "p-5 sm:p-7"
        }`}
      >
        {/* Subtle top cyan/gold ambient wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_0%,rgba(242,169,0,0.14),transparent_70%),radial-gradient(50%_50%_at_0%_100%,rgba(56,189,248,0.1),transparent_70%)]"
        />

        <div className="relative space-y-4">
          {/* Window Chrome */}
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-signal" />
              <span className="font-display font-bold text-xs tracking-tight text-white">
                KESTREL
              </span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400">
                Treasury OS
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-block font-mono text-[9px] text-slate-400">
                SOC2 · Multi-Rail
              </span>
              <span className="rounded-full bg-signal text-obsidian font-mono text-[9px] font-bold px-2.5 py-0.5">
                Book Demo
              </span>
            </div>
          </div>

          {/* Dashboard + Hero Composition */}
          <div className="grid grid-cols-12 gap-3 items-stretch">
            <div className="col-span-12 sm:col-span-7 rounded-xl bg-[#111827]/90 border border-white/10 p-3.5 flex flex-col justify-between gap-3">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-signal">
                  Global Liquidity · Real-Time
                </span>
                <p className="mt-1 font-display font-bold text-lg sm:text-xl tracking-tight text-white">
                  $4,820,400
                  <span className="text-xs font-mono font-normal text-emerald-400 ml-1.5">
                    +18.4%
                  </span>
                </p>
              </div>

              {/* Settlement Curve SVG */}
              <svg viewBox="0 0 220 56" className="w-full h-12" aria-hidden="true">
                <defs>
                  <linearGradient id="kestrelCurve" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 46 Q 40 42, 74 30 T 145 22 T 220 8 L 220 56 L 0 56 Z"
                  fill="url(#kestrelCurve)"
                />
                <path
                  d="M0 46 Q 40 42, 74 30 T 145 22 T 220 8"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M0 50 Q 45 48, 86 38 T 165 28 T 220 16"
                  fill="none"
                  stroke="#F2A900"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
              </svg>

              <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 pt-1 border-t border-white/[0.07]">
                <span>USD · GBP · EUR</span>
                <span className="text-emerald-300">Instant T+0 Rails</span>
              </div>
            </div>

            {/* Right Conversion Drawer */}
            <div className="col-span-12 sm:col-span-5 rounded-xl bg-white/[0.04] border border-white/10 p-3.5 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <span className="font-mono text-[8px] uppercase tracking-widest text-slate-400">
                  2-Step Qualification
                </span>
                <p className="font-display font-bold text-xs text-white leading-snug">
                  Route finance teams straight to a tailored walkthrough.
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="rounded-lg bg-[#0A0F1A] border border-white/10 px-2.5 py-1.5 font-mono text-[9px] text-slate-300 flex justify-between">
                  <span>Monthly Volume</span>
                  <span className="text-signal">$500k+</span>
                </div>
                <div className="rounded-lg bg-signal text-obsidian font-display font-bold text-[10px] text-center py-1.5">
                  Confirm 15-Min Walkthrough
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "commerce") {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-2xl border border-[#3B291E] bg-[#1B130F] text-[#FAF6F0] select-none ${
          compact ? "p-4" : "p-5 sm:p-7"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_55%_at_15%_0%,rgba(217,107,39,0.22),transparent_70%)]"
        />

        <div className="relative grid grid-cols-12 gap-3.5 items-stretch">
          {/* Editorial Storefront Card */}
          <div className="col-span-12 sm:col-span-7 rounded-xl bg-[#FAF6F0] text-[#1B130F] p-4 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="font-display font-extrabold text-xs tracking-tight uppercase">
                Atelier Solara
              </span>
              <span className="rounded-full bg-[#1B130F] text-[#FAF6F0] font-mono text-[8px] px-2 py-0.5">
                LOT 04
              </span>
            </div>

            <div className="flex items-center gap-3.5">
              {/* Minimalist Bespoke Coffee Tin SVG */}
              <div className="w-16 h-20 shrink-0 rounded-xl bg-[#1B130F] p-2 flex flex-col justify-between items-center border border-[#D96B27]/40">
                <div className="w-9 h-1.5 rounded-full bg-[#D96B27]" />
                <div className="w-8 h-8 rounded-full border-2 border-[#D96B27] flex items-center justify-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FAF6F0]" />
                </div>
                <span className="font-mono text-[7px] tracking-widest text-[#FAF6F0]/80">
                  250G
                </span>
              </div>

              <div className="min-w-0 space-y-1">
                <p className="font-mono text-[8px] uppercase tracking-widest text-[#9A4414] font-semibold">
                  Ethiopia Guji · Washed
                </p>
                <p className="font-display font-extrabold text-sm leading-tight text-[#1B130F]">
                  Bright bergamot &amp; velvet cacao.
                </p>
                <div className="flex flex-wrap gap-1 pt-0.5">
                  <span className="rounded bg-[#1B130F]/10 px-1.5 py-0.5 font-mono text-[8px] text-[#1B130F]">
                    Whole Bean
                  </span>
                  <span className="rounded bg-[#D96B27]/15 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#9A4414]">
                    Save 15% Sub
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#1B130F]/10">
              <span className="font-mono text-[10px] font-bold text-[#1B130F]">
                Roasted Within 24h
              </span>
              <span className="rounded-full bg-[#D96B27] text-white font-display font-bold text-[10px] px-3 py-1">
                Add to Box →
              </span>
            </div>
          </div>

          {/* Paid Social Ad Creative Frame */}
          <div className="col-span-12 sm:col-span-5 rounded-xl bg-[#271B15] border border-[#FAF6F0]/10 p-3.5 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] uppercase tracking-widest text-[#F0A472]">
                Meta Reels Hook
              </span>
              <span className="font-mono text-[8px] text-[#FAF6F0]/60">9:16 + 4:5</span>
            </div>

            <div className="space-y-1.5">
              <p className="font-display font-bold text-xs leading-snug text-[#FAF6F0]">
                “Why supermarket coffee tastes flat before you open it.”
              </p>
              <p className="text-[10px] leading-relaxed text-[#D8C7BA]">
                Message-matched landing card eliminates scent-to-cart friction on mobile.
              </p>
            </div>

            <div className="rounded-lg bg-[#1B130F] border border-[#D96B27]/30 px-2.5 py-2 flex items-center justify-between">
              <span className="font-mono text-[9px] text-[#D8C7BA]">CAPI Tracking</span>
              <span className="font-mono text-[9px] font-bold text-[#F0A472]">Verified</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // variant === "clinic"
  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-[#243832] bg-[#0E1715] text-[#F4F6F4] select-none ${
        compact ? "p-4" : "p-5 sm:p-7"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_90%_10%,rgba(42,111,91,0.32),transparent_70%)]"
      />

      <div className="relative grid grid-cols-12 gap-3.5 items-stretch">
        {/* Serene Porcelain Patient Booking Card */}
        <div className="col-span-12 sm:col-span-7 rounded-xl bg-[#F4F6F4] text-[#0E1715] p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2A6F5B]" />
              <span className="font-display font-bold text-xs tracking-tight">
                Meridian Health
              </span>
            </div>
            <span className="font-mono text-[8px] uppercase tracking-wider text-[#205A49] font-semibold">
              Same-Week Care
            </span>
          </div>

          <div className="space-y-1.5">
            <p className="font-display font-extrabold text-sm leading-tight text-[#0E1715]">
              Specialist diagnostics without 6-week waiting lists.
            </p>
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {["01 Concern", "02 Clinician", "03 Slot"].map((step, i) => (
                <div
                  key={step}
                  className={`rounded-lg px-2 py-1.5 font-mono text-[8px] font-semibold text-center ${
                    i === 0
                      ? "bg-[#0E1715] text-white"
                      : "bg-white border border-[#0E1715]/10 text-[#3F514B]"
                  }`}
                >
                  {step}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#0E1715]/10">
            <span className="font-mono text-[9px] text-[#205A49] font-semibold">
              Next: Thu 10:30 AM
            </span>
            <span className="rounded-full bg-[#2A6F5B] text-white font-display font-bold text-[10px] px-3 py-1">
              Reserve Visit →
            </span>
          </div>
        </div>

        {/* Right Trust & Local Search Architecture Card */}
        <div className="col-span-12 sm:col-span-5 rounded-xl bg-[#152420] border border-white/10 p-3.5 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <span className="font-mono text-[8px] uppercase tracking-widest text-[#DFB868]">
              Search + AI Discovery
            </span>
            <p className="font-display font-bold text-xs text-white leading-snug">
              Structured clinic &amp; treatment clarity for Google and AI assistants.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="rounded-lg bg-[#0E1715] border border-white/10 px-2.5 py-1.5 flex items-center justify-between font-mono text-[9px]">
              <span className="text-zinc-400">Schema</span>
              <span className="text-emerald-300">Clinic + FAQ</span>
            </div>
            <div className="rounded-lg bg-[#0E1715] border border-white/10 px-2.5 py-1.5 flex items-center justify-between font-mono text-[9px]">
              <span className="text-zinc-400">Attribution</span>
              <span className="text-[#DFB868]">Call + Form</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
