"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  ArrowUpRight,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Send,
  RotateCcw,
} from "lucide-react";

interface LeakCheck {
  id: string;
  category: "Website" | "Video Ads" | "Tracking" | "Brand";
  question: string;
  points: number;
  fixTitle: string;
  fixDetail: string;
}

const LEAK_CHECKS: LeakCheck[] = [
  {
    id: "mobile-speed",
    category: "Website",
    question: "Does your website load in under 2 seconds on a normal mobile data connection?",
    points: 15,
    fixTitle: "Cut heavy mobile bloat before spending more on ads",
    fixDetail:
      "Every extra second on mobile drops paid-ad visitors before your offer even renders. Compress images, strip unused scripts, or move to a fast custom frontend.",
  },
  {
    id: "above-fold",
    category: "Website",
    question: "Can a first-time visitor tell what you sell and what to click within 5 seconds?",
    points: 15,
    fixTitle: "Rewrite your hero headline and single primary CTA",
    fixDetail:
      "Replace vague slogans with a plain sentence naming who you help, what outcome you deliver, and one clear button to take the next step.",
  },
  {
    id: "three-sec-hook",
    category: "Video Ads",
    question: "Do your video ads show visual movement or a bold hook in the first 2–3 seconds?",
    points: 15,
    fixTitle: "Cut slow logo intros and open with the strongest visual",
    fixDetail:
      "On Instagram Reels, TikTok, and Shorts, viewers swipe in under 2 seconds. Start mid-action on the product or problem, then earn attention for the offer.",
  },
  {
    id: "creative-refresh",
    category: "Video Ads",
    question: "Do you test at least 3 fresh ad hooks or angles every 2–3 weeks?",
    points: 10,
    fixTitle: "Rotate fresh hooks before Meta ad costs climb",
    fixDetail:
      "Running the same creative for months causes creative fatigue—CPM rises and clicks dry up. Batch 3–5 short AI or motion variants to keep performance fresh.",
  },
  {
    id: "pixel-capi",
    category: "Tracking",
    question: "Are Meta Pixel, Conversions API (CAPI), and GA4 verified on your thank-you events?",
    points: 15,
    fixTitle: "Fix conversion tracking so ad platforms optimize for real leads",
    fixDetail:
      "Without verified server-side events, Meta and Google optimize for cheap clicks instead of actual buyers. Verify lead and purchase events before scaling budget.",
  },
  {
    id: "ad-page-match",
    category: "Tracking",
    question: "Do your ads send people to a matching offer page instead of a generic homepage?",
    points: 10,
    fixTitle: "Match your landing page headline to the exact ad promise",
    fixDetail:
      "When someone clicks an ad for one specific offer and lands on a cluttered homepage, trust drops instantly. Send ad traffic to a focused page with one clear action.",
  },
  {
    id: "brand-consistency",
    category: "Brand",
    question: "Do your logo, website, social profiles, and ads look like one cohesive studio brand?",
    points: 10,
    fixTitle: "Unify your visual system across ads and website",
    fixDetail:
      "Mismatched fonts, random templates, and inconsistent colors make buyers hesitate at checkout. A tight color and type system builds instant authority.",
  },
  {
    id: "search-ai-ready",
    category: "Website",
    question: "Does your site have clean SEO metadata, schema, and plain-English service pages?",
    points: 10,
    fixTitle: "Publish structured service pages for Google and AI search",
    fixDetail:
      "Google, ChatGPT, and Perplexity recommend businesses with clear service pages, real FAQs, and clean structured data—not thin one-page brochures.",
  },
];

type HookCategoryId = "ecommerce" | "saas" | "services";

interface AdHook {
  id: string;
  angle: string;
  openingLine: string;
  visualShot: string;
  whyItWorks: string;
}

const HOOK_CATEGORIES: {
  id: HookCategoryId;
  label: string;
  shortLabel: string;
  hooks: AdHook[];
}[] = [
  {
    id: "ecommerce",
    label: "E-Commerce & Products",
    shortLabel: "E-Commerce",
    hooks: [
      {
        id: "ec-1",
        angle: "Texture Close-Up",
        openingLine: "Stop buying [product category] that looks good online and falls apart in week two.",
        visualShot: "Macro 1-second slow-motion sweep across your product texture under warm studio rim lighting.",
        whyItWorks: "Calls out buyer skepticism immediately while proving build quality visually.",
      },
      {
        id: "ec-2",
        angle: "Before / After Contrast",
        openingLine: "Here is the 10-second switch that replaced three cluttering [items] on my desk.",
        visualShot: "Split-frame snap cut from messy old setup to clean studio product hero shot.",
        whyItWorks: "Gives an instant visual payoff and frames the product as simplification.",
      },
      {
        id: "ec-3",
        angle: "Price-Per-Use Flip",
        openingLine: "Everyone thinks this costs $300—until they see what is actually inside the box.",
        visualShot: "Crisp top-down unboxing reveal with bold kinetic price-value callout.",
        whyItWorks: "Anchors high perceived value before revealing an accessible price.",
      },
      {
        id: "ec-4",
        angle: "Specific Buyer Callout",
        openingLine: "If you hate [common annoying flaw in category], watch the next 8 seconds.",
        visualShot: "Quick zoom-in demonstrating the exact feature that eliminates that flaw.",
        whyItWorks: "Filters for high-intent buyers who already feel the exact pain.",
      },
      {
        id: "ec-5",
        angle: "Three-Reason Rapid Cut",
        openingLine: "Three reasons people keep gifting [Product Name] instead of [Generic Alternative].",
        visualShot: "Fast 0.8s rhythmic cuts showing 3 angles with clean numbered on-screen captions.",
        whyItWorks: "List pacing holds retention past the 5-second mark and builds social proof.",
      },
    ],
  },
  {
    id: "saas",
    label: "SaaS & Apps",
    shortLabel: "SaaS & Apps",
    hooks: [
      {
        id: "saas-1",
        angle: "Time-Saved Reveal",
        openingLine: "Watch how we cut [tedious 4-hour workflow] down to 90 seconds—without hiring.",
        visualShot: "Clean 3D-tilted UI motion graphic showing the exact one-click automation running.",
        whyItWorks: "Quantifies the time win right away and shows the interface instead of vague stock footage.",
      },
      {
        id: "saas-2",
        angle: "Tool Consolidation",
        openingLine: "You do not need four separate subscriptions just to [core job-to-be-done].",
        visualShot: "Motion graphic collapsing 4 chaotic app tiles into one clean dashboard frame.",
        whyItWorks: "Appeals directly to budget-conscious founders tired of subscription sprawl.",
      },
      {
        id: "saas-3",
        angle: "Silent Leak Callout",
        openingLine: "Most teams lose 20% of warm leads right here—and never even notice it.",
        visualShot: "Animated funnel diagram highlighting the exact drop-off step in bright amber.",
        whyItWorks: "Creates immediate curiosity around a hidden revenue leak.",
      },
      {
        id: "saas-4",
        angle: "Live Outcome First",
        openingLine: "This dashboard was built in 3 minutes. Here is how your team can copy it today.",
        visualShot: "Start on the finished high-contrast result screen, then rewind briefly into setup.",
        whyItWorks: "Showing the end state first removes technical intimidation.",
      },
      {
        id: "saas-5",
        angle: "Old Way vs. New Way",
        openingLine: "Still tracking [critical process] in messy spreadsheets? There is a much faster way.",
        visualShot: "Red-tinted spreadsheet freeze frame transitioning smoothly into clean app UI.",
        whyItWorks: "Names the exact status-quo habit your ideal user already resents.",
      },
    ],
  },
  {
    id: "services",
    label: "Services & Local",
    shortLabel: "Services",
    hooks: [
      {
        id: "srv-1",
        angle: "Mistake Warning",
        openingLine: "Before you spend another dollar on [service category], check these 2 things first.",
        visualShot: "Bold kinetic typography card over crisp studio b-roll with subtle amber highlight.",
        whyItWorks: "Positions your brand as a trusted advisor rather than a pushy salesperson.",
      },
      {
        id: "srv-2",
        angle: "Direct Outcome Promise",
        openingLine: "How [Target Audience] are getting [specific result] in [realistic timeframe]—without [main headache].",
        visualShot: "Clean headline frame cutting directly to a real work preview or process clip.",
        whyItWorks: "Classic high-converting formula that qualifies the right buyer in one breath.",
      },
      {
        id: "srv-3",
        angle: "Myth Breaker",
        openingLine: "You do not need a $20,000 film crew anymore to run ads that look like a national brand.",
        visualShot: "High-contrast commercial product frame with sleek motion graphics overlay.",
        whyItWorks: "Directly challenges an outdated belief and opens the door to your modern solution.",
      },
      {
        id: "srv-4",
        angle: "Behind-the-Craft Proof",
        openingLine: "Here is what actually separates a website that looks nice from one that brings in inquiries.",
        visualShot: "Side-by-side layout comparison calling out speed, clarity, and CTA placement.",
        whyItWorks: "Demonstrates real expertise visually in under 5 seconds.",
      },
      {
        id: "srv-5",
        angle: "Low-Friction Offer",
        openingLine: "Send us your website link and we will point out the top 3 leaks costing you clients—free.",
        visualShot: "Clean screen recording / cursor highlight pointing to 3 clear callouts.",
        whyItWorks: "Removes risk completely and turns cold viewers into warm inbound conversations.",
      },
    ],
  },
];

export default function FreeKitClient() {
  const [checkedIds, setCheckedIds] = useState<string[]>(["brand-consistency"]);
  const [activeCategory, setActiveCategory] = useState<HookCategoryId>("ecommerce");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Optional review / email capture form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const score = useMemo(() => {
    return LEAK_CHECKS.reduce(
      (sum, item) => (checkedIds.includes(item.id) ? sum + item.points : sum),
      0
    );
  }, [checkedIds]);

  const missingFixes = useMemo(() => {
    return LEAK_CHECKS.filter((item) => !checkedIds.includes(item.id)).slice(0, 3);
  }, [checkedIds]);

  const verdict = useMemo(() => {
    if (score >= 80) {
      return {
        label: "Strong Foundation",
        summary:
          "Your core pieces are in great shape. Focus on testing fresh video hooks and tightening your highest-traffic landing pages.",
        badgeClass: "bg-emerald-500/15 text-emerald-700 border-emerald-500/25",
        barClass: "bg-emerald-500",
      };
    }
    if (score >= 50) {
      return {
        label: "Leaking Warm Buyers",
        summary:
          "You have solid parts in place, but a few gaps in speed, ad hooks, or tracking are quietly raising your cost per lead.",
        badgeClass: "bg-[#F2A900]/20 text-[#8A5A00] border-[#F2A900]/40",
        barClass: "bg-[#F2A900]",
      };
    }
    return {
      label: "High-Priority Leaks",
      summary:
        "Running more traffic right now will burn budget. Fix the top 3 items below first so every click has a real chance to convert.",
      badgeClass: "bg-red-500/12 text-red-700 border-red-500/25",
      barClass: "bg-red-500",
    };
  }, [score]);

  const currentHookGroup =
    HOOK_CATEGORIES.find((group) => group.id === activeCategory) ?? HOOK_CATEGORIES[0];

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      // Fallback ignored cleanly if clipboard unavailable
    }
  };

  const handleRequestReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || !email.trim()) {
      setErrorMsg("Please enter your name and email address.");
      return;
    }

    setSubmitting(true);
    try {
      const missedList = LEAK_CHECKS.filter((c) => !checkedIds.includes(c.id))
        .map((c) => `- ${c.fixTitle}`)
        .join("\n");

      const message = [
        `Requested Free Video Hook Kit + Quick Studio Review.`,
        `Website / Social Link: ${websiteUrl.trim() || "Not provided"}`,
        `Leak Grader Score: ${score}/100 (${verdict.label})`,
        missedList ? `Top Unchecked Areas:\n${missedList}` : "All 8 checks passed.",
      ].join("\n\n");

      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          source: "Free Video Hook Kit",
          auditScore: score,
          message,
          honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || "Could not send right now. Please email hello@brandsor.xyz.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error. Please try again or email hello@brandsor.xyz.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-14 sm:space-y-16">
      {/* PART 1: INTERACTIVE AD & WEBSITE LEAK GRADER */}
      <section aria-labelledby="leak-grader-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2A900]/15 border border-[#F2A900]/35 px-3 py-1 font-mono text-xs font-semibold text-[#8A5A00]">
              Tool 01 · Interactive Audit
            </span>
            <h2
              id="leak-grader-heading"
              className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#09090B]"
            >
              Ad &amp; Website Leak Grader
            </h2>
            <p className="text-base text-zinc-600 leading-relaxed">
              Check everything your business already has running smoothly. Your score and priority
              fixes update live—no email required.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCheckedIds([])}
            className="apple-btn-soft-light self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Checks
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Checklist Panel */}
          <div className="lg:col-span-7 apple-panel overflow-hidden divide-y divide-black/[0.07]">
            {LEAK_CHECKS.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  aria-pressed={checked}
                  className={`w-full text-left px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4 transition-colors ${
                    checked ? "bg-[#F2A900]/[0.06]" : "hover:bg-black/[0.02]"
                  }`}
                >
                  <span
                    className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                      checked
                        ? "bg-[#F2A900] border-[#D99600] text-[#09090B] shadow-sm"
                        : "bg-white border-black/20 text-transparent"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                        {item.category}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-zinc-400">
                        +{item.points} pts
                      </span>
                    </div>
                    <p
                      className={`text-sm sm:text-base font-medium leading-snug ${
                        checked ? "text-[#09090B]" : "text-zinc-700"
                      }`}
                    >
                      {item.question}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Live Score & Priority Fixes Panel */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
            <div className="apple-panel p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    Live Readiness Score
                  </p>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="font-display font-extrabold text-5xl tabular-nums tracking-tight text-[#09090B]">
                      {score}
                    </span>
                    <span className="font-mono text-lg font-semibold text-zinc-400">/100</span>
                  </div>
                </div>
                <span
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-bold ${verdict.badgeClass}`}
                >
                  {verdict.label}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="h-2.5 w-full rounded-full bg-black/[0.06] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${verdict.barClass}`}
                  style={{ width: `${Math.max(4, score)}%` }}
                />
              </div>

              <p className="text-sm leading-relaxed text-zinc-600">{verdict.summary}</p>

              {/* Top Priority Fixes */}
              <div className="pt-4 border-t border-black/[0.08] space-y-3">
                <p className="font-display font-bold text-sm text-[#09090B] flex items-center gap-2">
                  {missingFixes.length > 0 ? (
                    <>
                      <AlertTriangle className="w-4 h-4 text-[#D99600]" />
                      Your Top {missingFixes.length} Priority{" "}
                      {missingFixes.length === 1 ? "Fix" : "Fixes"}
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      All 8 Core Checks Passed
                    </>
                  )}
                </p>

                {missingFixes.length > 0 ? (
                  <div className="space-y-3">
                    {missingFixes.map((fix, idx) => (
                      <div
                        key={fix.id}
                        className="rounded-2xl bg-[#F5F5F7] border border-black/[0.06] p-4 space-y-1"
                      >
                        <p className="font-display font-bold text-sm text-[#09090B]">
                          {idx + 1}. {fix.fixTitle}
                        </p>
                        <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                          {fix.fixDetail}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-zinc-600 leading-relaxed rounded-2xl bg-emerald-50 border border-emerald-200/70 p-4">
                    You have a strong foundation. Now use the 15 video ad hooks below to keep
                    creative fresh and scale what works.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART 2: 15 COPY-PASTE 3-SECOND VIDEO AD HOOKS */}
      <section aria-labelledby="video-hooks-heading" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2A900]/15 border border-[#F2A900]/35 px-3 py-1 font-mono text-xs font-semibold text-[#8A5A00]">
              Tool 02 · 15 Ready-to-Shoot Scripts
            </span>
            <h2
              id="video-hooks-heading"
              className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#09090B]"
            >
              3-Second Video Ad Hooks
            </h2>
            <p className="text-base text-zinc-600 leading-relaxed">
              Pick your business model, tap Copy, and drop straight into your next Instagram Reel,
              TikTok ad, or motion graphics launch video.
            </p>
          </div>

          {/* Apple Liquid Glass Segmented Category Control */}
          <div
            role="tablist"
            aria-label="Filter video hooks by business type"
            className="liquid-glass-seg inline-flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-full p-1.5 self-start md:self-auto"
          >
            {HOOK_CATEGORIES.map((group) => {
              const active = group.id === activeCategory;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(group.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                    active
                      ? "bg-[#09090B] text-white shadow-sm"
                      : "text-zinc-600 hover:text-[#09090B]"
                  }`}
                >
                  <span className="hidden sm:inline">{group.label}</span>
                  <span className="sm:hidden">{group.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {currentHookGroup.hooks.map((hook, index) => {
            const isCopied = copiedId === hook.id;
            const copyPayload = `Opening Hook: "${hook.openingLine}"\nVisual Direction: ${hook.visualShot}`;
            return (
              <article
                key={hook.id}
                className="apple-panel p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] border border-black/[0.08] px-3 py-1 font-mono text-xs font-semibold text-[#09090B]">
                      <Sparkles className="w-3.5 h-3.5 text-[#D99600]" />
                      Hook 0{index + 1} · {hook.angle}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleCopy(hook.id, copyPayload)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                        isCopied
                          ? "bg-emerald-600 text-white"
                          : "apple-btn-soft-light"
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy Hook
                        </>
                      )}
                    </button>
                  </div>

                  <p className="font-display font-bold text-lg sm:text-xl tracking-tight text-[#09090B] leading-snug">
                    &ldquo;{hook.openingLine}&rdquo;
                  </p>

                  <div className="rounded-2xl bg-[#F5F5F7] border border-black/[0.06] p-4 space-y-2 text-sm">
                    <p className="text-zinc-700 leading-relaxed">
                      <strong className="text-[#09090B]">Visual shot:</strong> {hook.visualShot}
                    </p>
                    <p className="text-zinc-600 leading-relaxed">
                      <strong className="text-[#09090B]">Why it works:</strong> {hook.whyItWorks}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* PART 3: OPTIONAL FREE CUSTOM REVIEW / EMAIL CAPTURE */}
      <section className="rounded-[28px] bg-[#09090B] text-white border border-white/10 p-7 sm:p-10 lg:p-12 overflow-hidden relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#F2A900]/18 blur-3xl"
        />
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F2A900]/35 bg-[#F2A900]/12 px-3.5 py-1 font-mono text-xs font-semibold text-[#F2A900]">
              Optional · Personal Studio Feedback
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight">
              Want us to apply these hooks to your actual brand?
            </h2>
            <p className="text-base text-zinc-300 leading-relaxed">
              Drop your website or Instagram link below. We will review your current score (
              <strong className="text-white">{score}/100</strong>) and email you 2 custom ad hook
              ideas tailored to your product—completely free, no sales call required.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2A900] hover:text-white transition-colors"
              >
                Or jump straight to a 60-second project brief
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            {submitted ? (
              <div className="rounded-3xl bg-white/[0.06] border border-[#F2A900]/35 p-7 space-y-3 backdrop-blur-md">
                <div className="w-11 h-11 rounded-full bg-[#F2A900] text-[#09090B] flex items-center justify-center">
                  <Check className="w-5 h-5 stroke-[2.5]" />
                </div>
                <h3 className="font-display font-bold text-xl text-white">
                  Got it—your custom ideas are on the way.
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Our studio team received your {score}/100 score and link. Expect a plain,
                  practical reply at <strong className="text-white">{email}</strong> within 24
                  business hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleRequestReview}
                className="rounded-3xl bg-white/[0.05] border border-white/12 p-6 sm:p-7 space-y-4 backdrop-blur-md"
              >
                {/* Honeypot */}
                <input
                  type="text"
                  name="website_hp"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label htmlFor="kit-name" className="block text-xs font-semibold text-zinc-300">
                      Your Name
                    </label>
                    <input
                      id="kit-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full rounded-xl bg-black/50 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F2A900]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="kit-email" className="block text-xs font-semibold text-zinc-300">
                      Email Address
                    </label>
                    <input
                      id="kit-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@yourbrand.com"
                      className="w-full rounded-xl bg-black/50 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F2A900]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="kit-url" className="block text-xs font-semibold text-zinc-300">
                    Website or Instagram Link (Optional)
                  </label>
                  <input
                    id="kit-url"
                    type="text"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://yourbrand.com or @yourbrand"
                    className="w-full rounded-xl bg-black/50 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F2A900]"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-red-400 bg-red-500/10 border border-red-500/25 rounded-xl px-3.5 py-2">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="apple-btn-signal w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? "Sending..." : "Send My Score & Get 2 Custom Hooks"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
