"use client";

import type { MockupVariant } from "@/lib/agency-data";

interface SpecimenSpec {
  brand: string;
  domain: string;
  headline: string;
  subline: string;
  ctaLabel: string;
  surfaceClass: string;
  textClass: string;
  mutedClass: string;
  borderClass: string;
  accentBg: string;
  accentText: string;
  pillars: { label: string; value: string }[];
  palette: string[];
}

const SPECIMENS: Record<MockupVariant, SpecimenSpec> = {
  fintech: {
    brand: "Kestrel Treasury",
    domain: "kestreltreasury.example",
    headline: "Multi-currency treasury built for modern finance teams.",
    subline: "Clear institutional hierarchy with a focused 2-step CFO demo flow.",
    ctaLabel: "Book a 15-Min Demo",
    surfaceClass: "bg-[#0B101B]",
    textClass: "text-white",
    mutedClass: "text-slate-300",
    borderClass: "border-white/15",
    accentBg: "bg-[#F2A900]",
    accentText: "text-[#09090B]",
    pillars: [
      { label: "Target Speed", value: "< 1.0s FCP" },
      { label: "Booking Flow", value: "2-Step Intake" },
    ],
    palette: ["#0A0F1A", "#141D2E", "#F2A900", "#F8FAFC"],
  },
  commerce: {
    brand: "Atelier Solara",
    domain: "ateliersolara.example",
    headline: "Small-batch espresso roasted to order, delivered weekly.",
    subline: "Thumb-first mobile storefront matched directly to Reels ad hooks.",
    ctaLabel: "Start Tasting Box",
    surfaceClass: "bg-[#FAF6F0]",
    textClass: "text-[#1B130F]",
    mutedClass: "text-[#574940]",
    borderClass: "border-[#1B130F]/15",
    accentBg: "bg-[#D96B27]",
    accentText: "text-white",
    pillars: [
      { label: "Mobile Load", value: "< 1.1s Cellular" },
      { label: "Ad Kit", value: "4 Formats" },
    ],
    palette: ["#1B130F", "#FAF6F0", "#D96B27", "#786457"],
  },
  clinic: {
    brand: "Meridian Health",
    domain: "meridianclinic.example",
    headline: "Same-week private diagnostics with clear upfront booking.",
    subline: "Calm clinical visual restraint paired with structured local & AI search.",
    ctaLabel: "Reserve Appointment",
    surfaceClass: "bg-[#F4F6F4]",
    textClass: "text-[#0E1715]",
    mutedClass: "text-[#3B4C47]",
    borderClass: "border-[#0E1715]/15",
    accentBg: "bg-[#2A6F5B]",
    accentText: "text-white",
    pillars: [
      { label: "Intake", value: "3-Step Guided" },
      { label: "Attribution", value: "100% Tracked" },
    ],
    palette: ["#0E1715", "#F4F6F4", "#2A6F5B", "#C89B3C"],
  },
};

export function ConceptMockupCanvas({
  variant,
  compact = false,
}: {
  variant: MockupVariant;
  compact?: boolean;
}) {
  const spec = SPECIMENS[variant];

  return (
    <div
      className={`rounded-2xl border overflow-hidden select-none ${spec.surfaceClass} ${spec.borderClass} ${
        compact ? "p-6" : "p-7 sm:p-9"
      }`}
    >
      {/* Top Specimen Header Bar */}
      <div className={`flex items-center justify-between gap-4 pb-5 border-b ${spec.borderClass}`}>
        <span className={`font-display font-extrabold text-lg tracking-tight ${spec.textClass}`}>
          {spec.brand}
        </span>
        <span className={`font-mono text-sm ${spec.mutedClass}`}>{spec.domain}</span>
      </div>

      {/* Large Readable Editorial Specimen Body (zero 9px-11px mock widgets) */}
      <div className="py-7 sm:py-8 space-y-4">
        <p
          className={`font-display font-extrabold tracking-tight leading-[1.12] ${
            compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
          } ${spec.textClass}`}
        >
          {spec.headline}
        </p>
        <p className={`text-base leading-relaxed max-w-lg ${spec.mutedClass}`}>{spec.subline}</p>

        <div className="pt-2">
          <span
            className={`inline-flex items-center rounded-full px-5 py-2.5 text-sm font-bold ${spec.accentBg} ${spec.accentText}`}
          >
            {spec.ctaLabel}
          </span>
        </div>
      </div>

      {/* Bottom Architecture & Palette Strip */}
      <div
        className={`pt-5 border-t ${spec.borderClass} flex flex-wrap items-center justify-between gap-4`}
      >
        <div className="flex flex-wrap items-center gap-6">
          {spec.pillars.map((pillar) => (
            <div key={pillar.label}>
              <p className={`text-sm font-medium ${spec.mutedClass}`}>{pillar.label}</p>
              <p className={`font-mono text-base font-bold tabular-nums ${spec.textClass}`}>
                {pillar.value}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2" aria-label="Color system">
          {spec.palette.map((hex) => (
            <span
              key={hex}
              title={hex}
              className={`w-6 h-6 rounded-full border ${spec.borderClass}`}
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroStudioShowcase() {
  return <ConceptMockupCanvas variant="fintech" />;
}
