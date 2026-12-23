import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Palette,
  Video,
  Code2,
  TrendingUp,
  PlayCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AgencyFaq from "@/components/AgencyFaq";
import { HeroStudioShowcase, ConceptMockupCanvas } from "@/components/StudioMockups";
import {
  STUDIO_POD,
  STUDIO_SPRINTS,
  STUDIO_CONCEPTS,
  STUDIO_PROCESS,
  STUDIO_FAQS,
} from "@/lib/agency-data";

const FAQ_SCHEMA_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: STUDIO_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const PIPELINE_NODES = [
  {
    role: "Brand Design",
    title: "Look Worth Your Price",
    detail: "Sharp brand identity, website UI, and ad visuals that build instant trust.",
    Icon: Palette,
  },
  {
    role: "Web Engineering",
    title: "Fast Websites & Search",
    detail: "Custom Next.js sites that load fast on mobile and rank on Google and AI search.",
    Icon: Code2,
  },
  {
    role: "AI Promo Videos",
    title: "Scroll-Stopping Video Ads",
    detail: "Studio-grade AI promo videos and short-form ad creatives produced fast—without a film crew.",
    Icon: Video,
  },
  {
    role: "Paid Growth",
    title: "Ads That Bring Leads",
    detail: "Meta & Google Ads with verified tracking so every click maps to real inquiries.",
    Icon: TrendingUp,
    highlight: true,
  },
];

const AI_VIDEO_FORMATS = [
  {
    title: "15s Product Launch Reels",
    ratio: "9:16 Vertical",
    duration: "15–20 sec",
    summary:
      "Built for Instagram Reels, TikTok, and YouTube Shorts. Shows your product or service in the first three seconds so buyers stop scrolling.",
    beats: ["0–3s Visual Hook", "3–11s Product Showcase", "11–15s Clear CTA"],
    bestFor: "E-commerce, hospitality, retail, and new launches",
  },
  {
    title: "Paid Ad Hook Variations",
    ratio: "9:16 + 4:5 Feed",
    duration: "3–5 Hooks",
    summary:
      "Multiple opening hooks built around one clear offer so your Meta and TikTok ads can test what earns clicks without reshooting.",
    beats: ["Hook A: Pain Point", "Hook B: Direct Demo", "Hook C: Offer Angle"],
    bestFor: "Active Meta & TikTok lead generation campaigns",
  },
  {
    title: "Brand & Offer Explainers",
    ratio: "16:9 + 1:1 Web",
    duration: "30–60 sec",
    summary:
      "Clean, visual walkthroughs for your website homepage, LinkedIn page, or sales proposals—explaining what you do in under a minute.",
    beats: ["Problem Clarity", "How It Works", "Next-Step CTA"],
    bestFor: "B2B services, clinics, agencies, and SaaS offers",
  },
];

export default function HomePage() {
  const [featuredConcept, ...secondaryConcepts] = STUDIO_CONCEPTS;

  return (
    <div className="min-h-screen flex flex-col bg-surface-light text-obsidian">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA_JSONLD) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* 1. FLAT OBSIDIAN SPLIT HERO */}
        <section className="bg-obsidian text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Value Proposition */}
              <div className="lg:col-span-6 space-y-7">
                <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.05] text-white">
                  Brand design, fast websites, AI promo videos, and paid ads—
                  <span className="text-signal">built as one.</span>
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-xl">
                  Work directly with Brandsor co-founders Marvellous Adepoju and Timothy Ajayi. We
                  design your brand, build a fast website, produce AI promo videos, and run Meta
                  and Google Ads that turn visitors into paying customers.
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <Link
                    href="/teardown"
                    className="group min-h-[50px] inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-signal hover:bg-signal-hover text-obsidian px-6 py-3.5 text-sm font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
                  >
                    <PlayCircle className="w-4 h-4 shrink-0" />
                    Free 3-Min Teardown
                    <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <Link
                    href="/work"
                    className="min-h-[50px] inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/25 hover:border-white/50 text-white px-6 py-3.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                  >
                    See Selected Craft
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>

                <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-zinc-300">
                  <span>Direct founder access</span>
                  <span>95+ mobile speed</span>
                  <span>100% code ownership</span>
                </div>
              </div>

              {/* Right Interactive Studio Showcase */}
              <div className="lg:col-span-6">
                <HeroStudioShowcase />
              </div>
            </div>
          </div>
        </section>

        {/* 2. EDITORIAL CAPABILITY PIPELINE */}
        <section className="bg-white border-b border-black/[0.08]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-obsidian max-w-xl">
                Four capabilities working together to win customers.
              </h2>
              <p className="text-sm text-zinc-600 max-w-md leading-relaxed">
                When one team handles your brand, website, AI promo videos, and paid ads, your
                message stays consistent from the first ad impression to the booked call.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PIPELINE_NODES.map((node, index) => {
                const Icon = node.Icon;
                const isOutcome = Boolean(node.highlight);
                return (
                  <div
                    key={node.role}
                    className={`relative rounded-2xl p-6 border transition-colors duration-200 ${
                      isOutcome
                        ? "bg-obsidian text-white border-obsidian"
                        : "bg-surface-light text-obsidian border-black/[0.08] hover:border-black/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`font-mono text-xs font-medium ${
                          isOutcome ? "text-signal" : "text-zinc-600"
                        }`}
                      >
                        {node.role}
                      </span>
                      <Icon
                        className={`w-4 h-4 ${isOutcome ? "text-signal" : "text-obsidian"}`}
                      />
                    </div>

                    <h3
                      className={`font-display font-bold text-base tracking-tight ${
                        isOutcome ? "text-white" : "text-obsidian"
                      }`}
                    >
                      {node.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isOutcome ? "text-zinc-300" : "text-zinc-600"
                      }`}
                    >
                      {node.detail}
                    </p>

                    {index < PIPELINE_NODES.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white border border-black/15 items-center justify-center text-obsidian"
                      >
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. THREE FOCUSED SPRINTS */}
        <section id="services" className="bg-surface-light py-20 sm:py-24 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-obsidian max-w-xl">
                Three clear ways to work with Brandsor.
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 max-w-md leading-relaxed">
                Pick the package that fits your business today. Every project includes clear
                deliverables, realistic timelines, and fixed pricing upfront.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {STUDIO_SPRINTS.map((sprint) => {
                const isFeatured = Boolean(sprint.badge);
                return (
                  <article
                    key={sprint.id}
                    className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 ${
                      isFeatured
                        ? "bg-obsidian text-white border border-white/15"
                        : "bg-white text-obsidian border border-black/[0.08] hover:border-black/25"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-6">
                        <span
                          className={`font-mono text-xs font-medium ${
                            isFeatured ? "text-signal" : "text-zinc-600"
                          }`}
                        >
                          {sprint.tag}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
                            isFeatured
                              ? "bg-signal text-obsidian"
                              : "bg-surface-light text-zinc-700 border border-black/[0.08]"
                          }`}
                        >
                          {sprint.badge || sprint.timeline}
                        </span>
                      </div>

                      <h3
                        className={`font-display font-bold text-2xl tracking-tight leading-snug ${
                          isFeatured ? "text-white" : "text-obsidian"
                        }`}
                      >
                        {sprint.name}
                      </h3>

                      {isFeatured && (
                        <p className="mt-1.5 font-mono text-xs text-zinc-400">
                          Typical timeline: {sprint.timeline}
                        </p>
                      )}

                      <p
                        className={`mt-4 text-sm leading-relaxed ${
                          isFeatured ? "text-zinc-300" : "text-zinc-600"
                        }`}
                      >
                        {sprint.summary}
                      </p>

                      <div
                        className={`mt-6 pt-6 border-t ${
                          isFeatured ? "border-white/10" : "border-black/[0.08]"
                        }`}
                      >
                        <p
                          className={`font-mono text-xs font-medium mb-3.5 ${
                            isFeatured ? "text-zinc-400" : "text-zinc-600"
                          }`}
                        >
                          Included deliverables
                        </p>
                        <ul className="space-y-2.5">
                          {sprint.deliverables.map((item) => (
                            <li
                              key={item}
                              className={`flex items-start gap-2.5 text-sm leading-snug ${
                                isFeatured ? "text-zinc-200" : "text-zinc-700"
                              }`}
                            >
                              <Check
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  isFeatured ? "text-signal" : "text-obsidian"
                                }`}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-current/10 space-y-4">
                      <p
                        className={`text-xs leading-relaxed ${
                          isFeatured ? "text-zinc-400" : "text-zinc-600"
                        }`}
                      >
                        <span
                          className={`font-semibold ${
                            isFeatured ? "text-zinc-200" : "text-obsidian"
                          }`}
                        >
                          Ideal for:{" "}
                        </span>
                        {sprint.idealFor}
                      </p>

                      <Link
                        href={sprint.ctaHref}
                        className={`w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors duration-200 ${
                          isFeatured
                            ? "bg-signal hover:bg-signal-hover text-obsidian"
                            : "bg-obsidian hover:bg-zinc-800 text-white"
                        }`}
                      >
                        {sprint.ctaLabel}
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3B. AI PROMO VIDEO FORMATS */}
        <section id="ai-video" className="bg-obsidian text-white border-t border-white/10 py-20 sm:py-24 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-white max-w-xl">
                AI promo video formats built for real campaigns.
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 max-w-md leading-relaxed">
                Studio-grade product demos, ad hooks, and brand explainers produced fast without
                booking a film crew—cut for mobile feeds with captions and crisp pacing.
              </p>
            </div>

            {/* Drop real sample .mp4 reels into public/videos/ (e.g. /videos/product-reel.mp4) and replace the storyboard frames below with <video autoPlay muted loop playsInline> elements */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {AI_VIDEO_FORMATS.map((format) => (
                <article
                  key={format.title}
                  className="rounded-3xl bg-surface-dark border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-signal/40 transition-colors duration-200"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-signal">
                        {format.ratio}
                      </span>
                      <span className="rounded-full bg-obsidian border border-white/15 px-3 py-1 font-mono text-[11px] text-zinc-300">
                        {format.duration}
                      </span>
                    </div>

                    {/* Restrained Storyboard Beat Spec Frame */}
                    <div className="rounded-2xl bg-obsidian border border-white/10 p-4 space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 pb-2 border-b border-white/[0.08]">
                        <span className="inline-flex items-center gap-1.5 text-zinc-200">
                          <Video className="w-3.5 h-3.5 text-signal" />
                          Cut structure
                        </span>
                        <span>Sound on / off</span>
                      </div>
                      <ul className="space-y-1.5">
                        {format.beats.map((beat) => (
                          <li
                            key={beat}
                            className="flex items-center gap-2 font-mono text-xs text-zinc-300"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-signal shrink-0" />
                            <span>{beat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="font-display font-bold text-xl tracking-tight text-white">
                        {format.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-300">{format.summary}</p>
                    </div>
                  </div>

                  <p className="pt-4 border-t border-white/10 text-xs leading-relaxed text-zinc-400">
                    <span className="font-semibold text-zinc-200">Best for: </span>
                    {format.bestFor}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 rounded-3xl border border-white/15 bg-surface-dark p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-1.5">
                <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-white">
                  Want AI promo video ideas tailored to your offer?
                </h3>
                <p className="text-sm leading-relaxed text-zinc-300">
                  Send us your website or product link and we will include concrete video hook
                  ideas inside your free 3-minute teardown—zero obligation.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <Link
                  href="/teardown"
                  className="group min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-6 py-3 text-sm font-bold transition-colors whitespace-nowrap"
                >
                  <PlayCircle className="w-4 h-4 shrink-0" />
                  Request Sample Ideas
                  <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/contact?sprint=ai-video-ads"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-white/50 text-white px-5 py-3 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Scope Video &amp; Ads Kit
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. SELECTED CRAFT */}
        <section id="craft" className="bg-white border-y border-black/[0.08] py-20 sm:py-24 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-obsidian max-w-2xl">
                Interfaces, funnels, and brand systems built to convert.
              </h2>

              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-obsidian hover:text-zinc-600 transition-colors shrink-0"
              >
                View All Studio Concepts
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-6">
              {featuredConcept && (
                <article className="group rounded-3xl border border-black/[0.08] bg-surface-light p-5 sm:p-8 transition-colors duration-200 hover:border-black/25">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7">
                      <ConceptMockupCanvas variant={featuredConcept.mockupVariant} />
                    </div>

                    <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-obsidian text-white font-mono text-[11px] font-medium px-3 py-1">
                            {featuredConcept.badge}
                          </span>
                          <span className="font-mono text-xs text-zinc-600 font-medium">
                            {featuredConcept.industry}
                          </span>
                        </div>

                        <h3 className="font-display font-bold text-2xl tracking-tight text-obsidian leading-snug">
                          {featuredConcept.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-zinc-600">
                          {featuredConcept.summary}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {featuredConcept.metrics.slice(0, 4).map((m) => (
                          <div
                            key={m.label}
                            className="rounded-2xl bg-white border border-black/[0.08] px-3.5 py-3"
                          >
                            <p className="font-display font-extrabold text-lg tabular-nums text-obsidian leading-none">
                              {m.value}
                            </p>
                            <p className="mt-1 text-xs text-zinc-600 leading-snug">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-1.5">
                          {featuredConcept.palette.map((hex) => (
                            <span
                              key={hex}
                              title={hex}
                              className="w-4 h-4 rounded-full border border-black/15"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>

                        <Link
                          href={`/work/${featuredConcept.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-obsidian hover:text-zinc-600 transition-colors"
                        >
                          Inspect Blueprint
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {secondaryConcepts.map((concept) => (
                  <article
                    key={concept.slug}
                    className="group rounded-3xl border border-black/[0.08] bg-surface-light p-5 sm:p-6 flex flex-col justify-between gap-6 transition-colors duration-200 hover:border-black/25"
                  >
                    <div className="space-y-5">
                      <ConceptMockupCanvas variant={concept.mockupVariant} compact />

                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-obsidian text-white font-mono text-[11px] font-medium px-2.5 py-0.5">
                            {concept.badge}
                          </span>
                          <span className="font-mono text-xs text-zinc-600 font-medium">
                            {concept.industry}
                          </span>
                        </div>

                        <h3 className="font-display font-bold text-xl tracking-tight text-obsidian leading-snug">
                          {concept.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-zinc-600">
                          {concept.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-black/[0.08]">
                      <div className="grid grid-cols-2 gap-2.5">
                        {concept.metrics.slice(0, 2).map((m) => (
                          <div
                            key={m.label}
                            className="rounded-xl bg-white border border-black/[0.08] px-3 py-2.5"
                          >
                            <p className="font-display font-bold text-base tabular-nums text-obsidian leading-none">
                              {m.value}
                            </p>
                            <p className="mt-1 text-xs text-zinc-600 leading-tight">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          {concept.palette.map((hex) => (
                            <span
                              key={hex}
                              title={hex}
                              className="w-3.5 h-3.5 rounded-full border border-black/15"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>

                        <Link
                          href={`/work/${concept.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-obsidian hover:text-zinc-600 transition-colors"
                        >
                          Inspect Blueprint
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. MEET THE FOUNDERS */}
        <section id="pod" className="bg-obsidian text-white py-20 sm:py-24 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-white max-w-xl">
                Two founders. Direct access from day one.
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
                The founders who review your business on day one are the exact people designing
                your brand, building your website, producing your AI promo videos, and managing
                your ads.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {STUDIO_POD.map((member) => (
                <article
                  key={member.id}
                  className="rounded-3xl bg-surface-dark border border-white/10 p-7 sm:p-8 flex flex-col justify-between gap-6 hover:border-signal/40 transition-colors duration-200"
                >
                  <div className="space-y-5">
                    <div className="w-12 h-12 rounded-2xl bg-obsidian border border-signal/35 flex items-center justify-center font-mono text-sm font-bold text-signal">
                      {member.monogram}
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-xl text-white tracking-tight">
                        {member.name}
                      </h3>
                      <p className="font-mono text-xs text-signal mt-1">{member.role}</p>
                      <p className="mt-3.5 text-sm leading-relaxed text-zinc-300">
                        {member.focus}
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-white/10 space-y-2.5">
                    <p className="font-mono text-xs text-zinc-400">Owns per sprint</p>
                    <ul className="space-y-2">
                      {member.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-zinc-300"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-signal mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. 4-STEP PROCESS */}
        <section className="bg-surface-light py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-obsidian max-w-2xl mb-12">
              From first audit to live leads in four clear steps.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-black/10 pt-8">
              {STUDIO_PROCESS.map((item, idx) => (
                <div key={item.step} className="flex flex-col gap-3">
                  <div className="flex items-center justify-between pb-3 border-b border-black/10">
                    <span className="font-mono text-xs font-semibold tabular-nums text-obsidian">
                      Stage {idx + 1}
                    </span>
                    <span className="font-mono text-xs text-zinc-600">{item.phase}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-obsidian tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. 5-QUESTION FAQ */}
        <section id="faq" className="bg-white border-t border-black/[0.08] py-20 sm:py-24 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-4">
                <h2 className="font-display font-extrabold text-3xl tracking-tight text-obsidian leading-tight">
                  Straight answers before we start.
                </h2>
                <p className="text-sm leading-relaxed text-zinc-600">
                  Have a specific question about timeline, deliverables, or working across time
                  zones?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-obsidian hover:text-zinc-600 transition-colors pt-1"
                >
                  Send us a quick brief
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="lg:col-span-8">
                <AgencyFaq />
              </div>
            </div>
          </div>
        </section>

        {/* 8. FINAL TEARDOWN CTA BAND */}
        <section className="bg-obsidian text-white border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
            <div className="rounded-[28px] border border-white/15 bg-surface-dark p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight text-white">
                  See what is quietly costing your business leads.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                  Share your website or active ad link. Marvellous and Timothy will record a free
                  3-minute video showing the exact design, messaging, video, and speed fixes we
                  would make first.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link
                  href="/teardown"
                  className="group min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-7 py-3.5 text-sm font-bold transition-colors duration-200 whitespace-nowrap"
                >
                  Request Free 3-Min Teardown
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/contact"
                  className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-white/50 text-white px-7 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Start a Project Instead
                  <ArrowRight className="w-4 h-4" />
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
