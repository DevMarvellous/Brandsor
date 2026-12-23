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
      {/* Primary Flat Dark Studio Frame */}
      <div className="rounded-[24px] bg-surface-dark border border-white/15 overflow-hidden">
        {/* Browser Chrome Bar */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/[0.08] bg-[#0D0D11]">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-signal" />
          </div>

          <div className="hidden xl:flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] px-3 py-1 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
            <span className="font-mono text-[10px] text-zinc-400 whitespace-nowrap">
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
                  className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-medium whitespace-nowrap shrink-0 transition-colors ${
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
        <div className="p-4 sm:p-5 bg-[#0D0D12]">
          <div className="grid grid-cols-12 gap-3.5 items-stretch">
            {/* Left Desktop Canvas */}
            <div className="col-span-12 sm:col-span-8 rounded-2xl border border-white/[0.08] bg-[#09090B] p-4 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-signal/15 border border-signal/40 flex items-center justify-center font-mono text-[9px] font-bold text-signal">
                    B
                  </span>
                  <span className="font-mono text-[11px] text-zinc-300">
                    {activeTab === "system" && "Brand + Web System"}
                    {activeTab === "funnel" && "Acquisition Engine"}
                    {activeTab === "vitals" && "Production Telemetry"}
                  </span>
                </div>
                <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
                  Live spec
                </span>
              </div>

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

                  {/* Crisp SVG Line Chart (flat translucent area, zero gradients) */}
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[10px] text-zinc-400">
                        Qualified pipeline velocity
                      </span>
                      <span className="font-mono text-[10px] font-semibold tabular-nums text-signal">
                        +3.4x lift
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 260 72"
                      className="w-full h-[64px] overflow-visible"
                      aria-hidden="true"
                    >
                      <line x1="0" y1="18" x2="260" y2="18" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                      <line x1="0" y1="42" x2="260" y2="42" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                      <path
                        d="M0 62 C 38 58, 62 50, 96 44 C 130 38, 152 24, 192 20 C 220 17, 238 11, 260 6 L 260 72 L 0 72 Z"
                        fill="rgba(242,169,0,0.12)"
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
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-zinc-300">1. Meta &amp; Google Ads</span>
                      <span className="font-mono text-[10px] text-signal">3 angles</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-[88%] rounded-full bg-signal" />
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-zinc-300">2. Dedicated Lander</span>
                      <span className="font-mono text-[10px] text-emerald-300">Message-matched</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-[72%] rounded-full bg-emerald-400" />
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-zinc-300">3. Booked Calls</span>
                      <span className="font-mono text-[10px] text-white">CAPI + GA4</span>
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
                      className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5"
                    >
                      <span className="font-mono text-[10px] text-zinc-400">
                        {item.label}
                      </span>
                      <p className="mt-1 font-display font-bold text-lg tabular-nums text-white leading-none">
                        {item.value}
                      </p>
                      <p className="mt-1 text-[10px] text-emerald-300">{item.note}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Bottom Token Strip */}
              <div className="flex items-center justify-between pt-2 border-t border-white/[0.08]">
                <div className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-full bg-obsidian border border-white/30" />
                  <span className="w-3.5 h-3.5 rounded-full bg-surface-light border border-white/20" />
                  <span className="w-3.5 h-3.5 rounded-full bg-signal" />
                  <span className="ml-1 font-mono text-[10px] text-zinc-400">WCAG AA</span>
                </div>
                <span className="font-mono text-[10px] text-zinc-400">Next.js, Tailwind, CAPI</span>
              </div>
            </div>

            {/* Right Mobile Conversion Frame */}
            <div className="col-span-12 sm:col-span-4 rounded-2xl border border-white/15 bg-[#15151C] p-3 flex flex-col justify-between gap-3">
              <div className="w-10 h-1 rounded-full bg-white/20 mx-auto" />

              <div className="rounded-xl bg-surface-light text-obsidian p-3 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="inline-block font-mono text-[10px] font-semibold text-zinc-600">
                    Mobile first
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
                    <span className="font-mono text-[9px] text-zinc-600">Response</span>
                    <span className="font-mono text-[9px] font-bold text-obsidian">&lt; 24h</span>
                  </div>
                  <div className="w-full rounded-lg bg-signal text-obsidian font-display font-bold text-[10px] text-center py-2">
                    Request Teardown &rarr;
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-signal" />
                <span className="font-mono text-[9px] text-zinc-400">375px thumb-tested</span>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry Bar */}
          <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/[0.08] bg-[#09090B] px-3 py-3 flex items-center gap-2.5">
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
                <span className="absolute inset-0 flex items-center justify-center font-mono text-[10px] font-bold tabular-nums text-emerald-300">
                  99
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-display font-bold text-xs text-white whitespace-nowrap">
                  Core Web Vitals 99/100
                </p>
                <p className="font-mono text-[10px] text-zinc-400 whitespace-nowrap">
                  0.9s LCP on Next.js
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-signal/25 bg-signal/[0.06] px-3 py-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-mono text-[10px] text-signal whitespace-nowrap">
                  2-founder studio sync
                </p>
                <p className="font-display font-bold text-xs text-white mt-0.5 whitespace-nowrap">
                  Web, Design, Video &amp; Ads
                </p>
                <p className="text-[10px] text-zinc-400 whitespace-nowrap">
                  Direct founders, zero handoffs.
                </p>
              </div>
              <div className="flex -space-x-1.5 shrink-0">
                {["MA", "TA"].map((code) => (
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
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-signal" />
              <span className="font-display font-bold text-xs tracking-tight text-white">
                Kestrel
              </span>
              <span className="font-mono text-[10px] text-slate-400">
                Treasury OS
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-block font-mono text-[10px] text-slate-400">
                SOC2 Multi-Rail
              </span>
              <span className="rounded-full bg-signal text-obsidian font-mono text-[10px] font-bold px-2.5 py-0.5">
                Book Demo
              </span>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3 items-stretch">
            <div className="col-span-12 sm:col-span-7 rounded-xl bg-[#111827] border border-white/10 p-3.5 flex flex-col justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] text-signal">
                  Global Liquidity
                </span>
                <p className="mt-1 font-display font-bold text-lg sm:text-xl tabular-nums tracking-tight text-white">
                  $4,820,400
                  <span className="text-xs font-mono font-normal text-emerald-400 ml-1.5">
                    +18.4%
                  </span>
                </p>
              </div>

              <svg viewBox="0 0 220 56" className="w-full h-12" aria-hidden="true">
                <path
                  d="M0 46 Q 40 42, 74 30 T 145 22 T 220 8 L 220 56 L 0 56 Z"
                  fill="rgba(56,189,248,0.12)"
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

              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-white/[0.08]">
                <span>USD / GBP / EUR</span>
                <span className="text-emerald-300">Instant T+0 Rails</span>
              </div>
            </div>

            <div className="col-span-12 sm:col-span-5 rounded-xl bg-white/[0.04] border border-white/10 p-3.5 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] text-slate-400">
                  2-step qualification
                </span>
                <p className="font-display font-bold text-xs text-white leading-snug">
                  Route finance teams straight to a tailored walkthrough.
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="rounded-lg bg-[#0A0F1A] border border-white/10 px-2.5 py-1.5 font-mono text-[10px] text-slate-300 flex justify-between">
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
        className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#141418] text-white select-none ${
          compact ? "p-4" : "p-5 sm:p-7"
        }`}
      >
        <div className="grid grid-cols-12 gap-3.5 items-stretch">
          <div className="col-span-12 sm:col-span-7 rounded-xl bg-white text-obsidian p-4 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="font-display font-extrabold text-xs tracking-tight">
                Atelier Solara
              </span>
              <span className="rounded-full bg-obsidian text-white font-mono text-[9px] px-2 py-0.5">
                Lot 04
              </span>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-16 h-20 shrink-0 rounded-xl bg-obsidian p-2 flex flex-col justify-between items-center border border-white/15">
                <div className="w-9 h-1.5 rounded-full bg-signal" />
                <div className="w-8 h-8 rounded-full border-2 border-signal flex items-center justify-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-white" />
                </div>
                <span className="font-mono text-[8px] text-zinc-300">250g</span>
              </div>

              <div className="min-w-0 space-y-1">
                <p className="font-mono text-[10px] text-zinc-600 font-medium">
                  Ethiopia Guji, Washed
                </p>
                <p className="font-display font-extrabold text-sm leading-tight text-obsidian">
                  Bright bergamot &amp; velvet cacao.
                </p>
                <div className="flex flex-wrap gap-1 pt-0.5">
                  <span className="rounded bg-surface-light px-1.5 py-0.5 font-mono text-[9px] text-obsidian">
                    Whole Bean
                  </span>
                  <span className="rounded bg-obsidian text-signal px-1.5 py-0.5 font-mono text-[9px] font-semibold">
                    Save 15% Sub
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-black/10">
              <span className="font-mono text-[10px] font-semibold text-obsidian">
                Roasted within 24h
              </span>
              <span className="rounded-full bg-obsidian text-white font-display font-bold text-[10px] px-3 py-1">
                Add to Box &rarr;
              </span>
            </div>
          </div>

          <div className="col-span-12 sm:col-span-5 rounded-xl bg-[#1D1D24] border border-white/10 p-3.5 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-signal">Meta Reels hook</span>
              <span className="font-mono text-[9px] text-zinc-400">9:16 + 4:5</span>
            </div>

            <div className="space-y-1.5">
              <p className="font-display font-bold text-xs leading-snug text-white">
                &ldquo;Why supermarket coffee tastes flat before you open it.&rdquo;
              </p>
              <p className="text-[10px] leading-relaxed text-zinc-400">
                Message-matched landing card eliminates scent-to-cart friction on mobile.
              </p>
            </div>

            <div className="rounded-lg bg-obsidian border border-white/10 px-2.5 py-2 flex items-center justify-between">
              <span className="font-mono text-[9px] text-zinc-400">CAPI Tracking</span>
              <span className="font-mono text-[9px] font-bold text-emerald-300">Verified</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-[#243832] bg-[#0E1715] text-[#F4F6F4] select-none ${
        compact ? "p-4" : "p-5 sm:p-7"
      }`}
    >
      <div className="grid grid-cols-12 gap-3.5 items-stretch">
        <div className="col-span-12 sm:col-span-7 rounded-xl bg-[#F4F6F4] text-[#0E1715] p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2A6F5B]" />
              <span className="font-display font-bold text-xs tracking-tight">
                Meridian Health
              </span>
            </div>
            <span className="font-mono text-[10px] text-[#205A49] font-semibold">
              Same-week care
            </span>
          </div>

          <div className="space-y-1.5">
            <p className="font-display font-extrabold text-sm leading-tight text-[#0E1715]">
              Specialist diagnostics without 6-week waiting lists.
            </p>
            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {["1. Concern", "2. Clinician", "3. Slot"].map((step, i) => (
                <div
                  key={step}
                  className={`rounded-lg px-2 py-1.5 font-mono text-[9px] font-semibold text-center ${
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
            <span className="font-mono text-[10px] text-[#205A49] font-semibold">
              Next: Thu 10:30 AM
            </span>
            <span className="rounded-full bg-[#2A6F5B] text-white font-display font-bold text-[10px] px-3 py-1">
              Reserve Visit &rarr;
            </span>
          </div>
        </div>

        <div className="col-span-12 sm:col-span-5 rounded-xl bg-[#152420] border border-white/10 p-3.5 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <span className="font-mono text-[10px] text-emerald-300">
              Search + AI discovery
            </span>
            <p className="font-display font-bold text-xs text-white leading-snug">
              Structured clinic &amp; treatment clarity for Google and AI assistants.
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="rounded-lg bg-[#0E1715] border border-white/10 px-2.5 py-1.5 flex items-center justify-between font-mono text-[10px]">
              <span className="text-zinc-400">Schema</span>
              <span className="text-emerald-300">Clinic + FAQ</span>
            </div>
            <div className="rounded-lg bg-[#0E1715] border border-white/10 px-2.5 py-1.5 flex items-center justify-between font-mono text-[10px]">
              <span className="text-zinc-400">Attribution</span>
              <span className="text-signal">Call + Form</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
