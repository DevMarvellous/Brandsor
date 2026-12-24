okay push"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

interface CapabilityTab {
  id: string;
  shortLabel: string;
  headline: string;
  summary: string;
  timeline: string;
  href: string;
  ctaLabel: string;
  deliverables: string[];
  specs: { k: string; v: string }[];
}

const CAPABILITIES: CapabilityTab[] = [
  {
    id: "websites",
    shortLabel: "Websites & SEO",
    headline: "Fast websites built to turn mobile visitors into real inquiries.",
    summary:
      "Most small business sites lose customers in 5 seconds because they load slowly and hide the point. We build custom mobile-first Next.js websites with clear copy, instant speed, and working Google & AI search setup.",
    timeline: "2–4 weeks",
    href: "/contact?sprint=brand-website",
    ctaLabel: "Start a Website Project",
    deliverables: [
      "Mobile-first custom design & clean typography",
      "Fast Next.js build tuned for sub-second loading",
      "Google SEO, structured schema & AI search (llms.txt)",
      "Direct lead routing to email, WhatsApp, or booking link",
    ],
    specs: [
      { k: "Target Speed", v: "< 1.0s Mobile" },
      { k: "Ownership", v: "100% Yours" },
      { k: "Search Ready", v: "Google + AI" },
    ],
  },
  {
    id: "video",
    shortLabel: "AI & Motion Video",
    headline: "15-second product commercials & motion reels—without a film crew.",
    summary:
      "Static flyers get scrolled past in half a second. We turn your existing product photos or app screens into studio-lit AI video ads and crisp kinetic motion graphics built specifically for Reels, TikTok, and Meta Ads.",
    timeline: "72 hours",
    href: "/contact?sprint=ai-video-ads",
    ctaLabel: "Order a Video Ad Pack",
    deliverables: [
      "3 distinct 15-second AI or motion video ads",
      "3 scroll-stopping opening hook variations to test",
      "Delivered in 9:16 vertical (Reels/TikTok) + 1:1 feed",
      "Clean overlaid captions & broadcast -14 LUFS sound design",
    ],
    specs: [
      { k: "Turnaround", v: "72 Hours" },
      { k: "Formats", v: "9:16 & 1:1" },
      { k: "Text Clarity", v: "100% Crisp" },
    ],
  },
  {
    id: "brand",
    shortLabel: "Brand Identity",
    headline: "A sharp visual identity that makes your business look established on sight.",
    summary:
      "Blurry logos, clashing colors, and recycled templates quietly lower what clients are willing to pay you. We design one cohesive visual system across your logo, banners, flyers, and website.",
    timeline: "1–2 weeks",
    href: "/contact?sprint=brand-website",
    ctaLabel: "Upgrade Your Brand",
    deliverables: [
      "Original geometric logo mark & wordmark (SVG + 4x PNG)",
      "Disciplined color palette & typography system",
      "High-contrast banners for LinkedIn, X, Instagram & YouTube",
      "Clean social & link-preview assets (favicons + OG cards)",
    ],
    specs: [
      { k: "Exports", v: "Vector + 4x PNG" },
      { k: "Social Kit", v: "All Platforms" },
      { k: "Templates", v: "Zero Recycled" },
    ],
  },
  {
    id: "ads",
    shortLabel: "Paid Ads & Funnels",
    headline: "Tracked Meta & Google campaigns wired to dedicated landing pages.",
    summary:
      "Boosting posts to a messy homepage burns budget fast. We pair clean ad creatives with focused mobile landing pages and verified conversion tracking so every click has a clear path to message or buy.",
    timeline: "1–2 weeks",
    href: "/contact?sprint=ai-video-ads",
    ctaLabel: "Launch Paid Campaigns",
    deliverables: [
      "Offer angles, ad copy & fresh creative hooks",
      "Dedicated distraction-free mobile campaign landing page",
      "Verified Meta Pixel, GA4 & conversion event tracking",
      "Weekly lead-focused campaign review & optimization",
    ],
    specs: [
      { k: "Channels", v: "Meta + Google" },
      { k: "Tracking", v: "Pixel + GA4" },
      { k: "Reporting", v: "Lead-Focused" },
    ],
  },
];

export default function StudioCapabilityShowcase() {
  const [activeId, setActiveId] = useState<string>("websites");
  const current = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0];

  return (
    <div className="space-y-6">
      {/* Apple Liquid Glass Segmented Control (horizontally scrollable on small phones) */}
      <div className="overflow-x-auto pb-1 -mx-1 px-1">
        <div
          role="tablist"
          aria-label="Brandsor studio capabilities"
          className="liquid-glass-seg inline-flex min-w-max items-center gap-1 rounded-full p-1.5"
        >
          {CAPABILITIES.map((cap) => {
            const active = cap.id === activeId;
            return (
              <button
                key={cap.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(cap.id)}
                className={`min-h-[42px] rounded-full px-4 sm:px-5 py-2 text-sm font-semibold transition-all duration-200 whitespace-nowrap inline-flex items-center gap-2 ${
                  active
                    ? "bg-white text-obsidian shadow-[0_1px_3px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.9)]"
                    : "text-zinc-600 hover:text-obsidian"
                }`}
              >
                {active && <span className="h-2 w-2 rounded-full bg-[#F2A900]" />}
                {cap.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Unified Solid-White Apple Content Panel (zero fragmented cards) */}
      <div className="apple-panel overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-black/[0.08]">
          {/* Left: Plain-English Outcome & CTA */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2A900]/15 px-3 py-1 font-mono text-xs font-bold text-[#A16207]">
                {current.shortLabel}
              </span>
              <span className="font-mono text-xs font-semibold tabular-nums text-obsidian">
                Typical delivery: {current.timeline}
              </span>
            </div>

            <h3 className="font-display font-extrabold text-2xl sm:text-4xl tracking-[-0.025em] leading-[1.1] text-obsidian">
              {current.headline}
            </h3>

            <p className="text-base sm:text-lg leading-[1.7] text-[#424245]">
              {current.summary}
            </p>

            {/* Clean Hairline Spec Row */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-black/[0.08]">
              {current.specs.map((spec) => (
                <div key={spec.k}>
                  <p className="text-xs text-zinc-500 font-medium">{spec.k}</p>
                  <p className="mt-1 font-mono text-sm sm:text-base font-bold tabular-nums text-obsidian">
                    {spec.v}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href={current.href}
                className="group apple-btn-signal min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base font-bold"
              >
                {current.ctaLabel}
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/services"
                className="apple-btn-soft-light min-h-[48px] inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold"
              >
                See all services
              </Link>
            </div>
          </div>

          {/* Right: Crisp Deliverables List */}
          <div className="lg:col-span-5 p-6 sm:p-10 bg-[#FAFAFC] flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-semibold text-zinc-500 mb-5">
                What ships in this sprint
              </p>
              <ul className="divide-y divide-black/[0.07]">
                {current.deliverables.map((item) => (
                  <li
                    key={item}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3 text-sm sm:text-base leading-relaxed text-obsidian"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#09090B] text-[#F2A900] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-black/[0.08] text-xs text-zinc-600 leading-relaxed">
              Fixed scope upfront · 50% deposit to start · 100% ownership on delivery.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
