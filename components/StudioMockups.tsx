"use client";

import { Globe, Layers, Play, Gauge, Sparkles, BarChart3 } from "lucide-react";
import type { MockupVariant } from "@/lib/agency-data";

interface StudioPreviewSpec {
  badge: string;
  title: string;
  subtitle: string;
  metrics: { label: string; value: string }[];
  chips: string[];
  Icon: typeof Globe;
}

const STUDIO_PREVIEWS: Record<MockupVariant, StudioPreviewSpec> = {
  fintech: {
    badge: "Websites & Digital Products",
    title: "Custom Next.js Architecture",
    subtitle: "Sub-1.5s mobile load · Clean SEO & AI search schema · Conversion-first UX",
    metrics: [
      { label: "Mobile Speed", value: "98/100" },
      { label: "LCP Load", value: "1.1s" },
      { label: "Tracking", value: "GA4 + CAPI" },
    ],
    chips: ["App Router", "Technical SEO", "Lead Capture"],
    Icon: Globe,
  },
  commerce: {
    badge: "Brand Identity & Visual Systems",
    title: "Cohesive Brand & UI Kit",
    subtitle: "Logo mark · Typography scale · Color tokens · Social & landing page templates",
    metrics: [
      { label: "Assets", value: "Full Kit" },
      { label: "Contrast", value: "WCAG AA" },
      { label: "Ownership", value: "100%" },
    ],
    chips: ["Logo System", "UI Components", "Ad Templates"],
    Icon: Layers,
  },
  clinic: {
    badge: "AI & Motion Video Ads",
    title: "Scroll-Stopping Ad Creatives",
    subtitle: "3-second visual hooks · 9:16 Reels, TikTok & Shorts · Motion & product frames",
    metrics: [
      { label: "Hook Window", value: "0–3s" },
      { label: "Formats", value: "9:16 & 16:9" },
      { label: "Delivery", value: "7–14 Days" },
    ],
    chips: ["AI Commercials", "Motion Graphics", "Meta & TikTok"],
    Icon: Play,
  },
};

export function ConceptMockupCanvas({
  variant,
  compact = false,
}: {
  variant: MockupVariant;
  compact?: boolean;
}) {
  const spec = STUDIO_PREVIEWS[variant];
  const Icon = spec.Icon;

  return (
    <div
      className={`group relative overflow-hidden rounded-[22px] bg-[#09090B] border border-white/12 text-white flex flex-col justify-between transition-transform duration-300 ${
        compact ? "p-5 min-h-[220px]" : "p-6 sm:p-7 min-h-[280px] sm:min-h-[310px]"
      }`}
    >
      {/* Ambient Amber Liquid Glass Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 w-52 h-52 rounded-full bg-[#F2A900]/22 blur-3xl transition-opacity duration-500 group-hover:opacity-90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-12 w-48 h-48 rounded-full bg-[#F2A900]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Top Row */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F2A900]/35 bg-[#F2A900]/12 px-3 py-1 font-mono text-[11px] font-semibold text-[#F2A900] backdrop-blur-md">
          <Sparkles className="w-3 h-3" />
          {spec.badge}
        </span>

        <span className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.06] flex items-center justify-center text-[#F2A900] shrink-0">
          <Icon className="w-4 h-4" />
        </span>
      </div>

      {/* Center Content */}
      <div className="relative z-10 my-5 space-y-2">
        <h3
          className={`font-display font-extrabold tracking-tight text-white leading-tight ${
            compact ? "text-xl" : "text-2xl sm:text-[26px]"
          }`}
        >
          {spec.title}
        </h3>
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-md">
          {spec.subtitle}
        </p>

        {!compact && (
          <div className="pt-2 flex flex-wrap gap-2">
            {spec.chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-zinc-200"
              >
                {chip}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Metric Strip */}
      <div className="relative z-10 grid grid-cols-3 gap-2.5 pt-4 border-t border-white/10">
        {spec.metrics.map((m, idx) => (
          <div
            key={m.label}
            className="rounded-xl bg-white/[0.05] border border-white/10 px-3 py-2 backdrop-blur-sm"
          >
            <div className="flex items-center gap-1 text-[10px] font-mono text-zinc-400">
              {idx === 0 ? (
                <Gauge className="w-3 h-3 text-[#F2A900]" />
              ) : (
                <BarChart3 className="w-3 h-3 text-[#F2A900]" />
              )}
              <span className="truncate">{m.label}</span>
            </div>
            <p className="mt-0.5 font-display font-bold text-sm sm:text-base tabular-nums text-white">
              {m.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroStudioShowcase() {
  return <ConceptMockupCanvas variant="fintech" />;
}
