import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Palette,
  Megaphone,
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
    step: "01",
    role: "Designer",
    title: "Visual Authority & UI",
    detail: "Brand hierarchy, interface craft, and scroll-stopping ad creative.",
    Icon: Palette,
  },
  {
    step: "02",
    role: "Marketer",
    title: "Offer & Paid Demand",
    detail: "Positioning, Meta & Google Ads angles, and message-matched funnels.",
    Icon: Megaphone,
  },
  {
    step: "03",
    role: "Engineer",
    title: "Speed, Code & Tracking",
    detail: "Custom Next.js builds, sub-1.5s mobile load, SEO & verified CAPI.",
    Icon: Code2,
  },
  {
    step: "04",
    role: "Outcome",
    title: "Qualified Pipeline",
    detail: "Measurable inbound inquiries and booked calls you can scale.",
    Icon: TrendingUp,
    highlight: true,
  },
];

export default function HomePage() {
  const [featuredConcept, ...secondaryConcepts] = STUDIO_CONCEPTS;

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-obsidian">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA_JSONLD) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* 1. DARK OBSIDIAN SPLIT HERO */}
        <section className="relative bg-obsidian bg-studio-grid-dark text-white overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-obsidian-glow" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Value Proposition */}
              <div className="lg:col-span-6 space-y-7">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-surface-dark/90 px-3.5 py-1.5">
                  <span className="w-2 h-2 rounded-full bg-signal animate-pulse-dot" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300">
                    Global Remote · 3-Person Senior Pod
                  </span>
                </div>

                <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.06] text-white">
                  Brand craft, fast web engineering, and paid growth—
                  <span className="text-signal">built as one.</span>
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-xl">
                  Work directly with one senior Designer, Digital Marketer, and Lead Web Engineer.
                  We build authoritative websites, visual systems, and measurable ad funnels that turn
                  cold clicks into qualified pipeline worldwide.
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <Link
                    href="/teardown"
                    className="group min-h-[50px] inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-signal hover:bg-signal-hover text-obsidian px-5 py-3.5 text-sm font-bold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
                  >
                    <PlayCircle className="w-4 h-4 shrink-0" />
                    Free 3-Min Teardown
                    <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <Link
                    href="/work"
                    className="min-h-[50px] inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/20 hover:border-white/45 bg-white/[0.03] hover:bg-white/[0.07] text-white px-5 py-3.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                  >
                    See Selected Craft
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-signal" />
                    Direct Senior Access
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    95+ Mobile Performance
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
                    100% Code &amp; Ad Ownership
                  </span>
                </div>
              </div>

              {/* Right Interactive Studio Showcase */}
              <div className="lg:col-span-6">
                <HeroStudioShowcase />
              </div>
            </div>
          </div>
        </section>

        {/* 2. EDITORIAL CAPABILITY PIPELINE (DESIGNER -> MARKETER -> ENGINEER -> LEADS) */}
        <section className="bg-white border-b border-black/[0.08]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-ink">
                  Connected Pipeline
                </p>
                <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl tracking-tight text-obsidian">
                  How three disciplines compound into qualified leads.
                </h2>
              </div>
              <p className="text-sm text-zinc-600 max-w-md leading-relaxed">
                When design, marketing, and engineering share one sprint board, ad creative matches
                landing pages and every click is tracked cleanly.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PIPELINE_NODES.map((node, index) => {
                const Icon = node.Icon;
                const isOutcome = Boolean(node.highlight);
                return (
                  <div
                    key={node.step}
                    className={`relative rounded-2xl p-5 sm:p-6 border transition-all duration-200 ${
                      isOutcome
                        ? "bg-obsidian text-white border-obsidian shadow-studio-md"
                        : "bg-alabaster/70 text-obsidian border-black/[0.08] hover:border-black/20"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`font-mono text-[11px] font-semibold uppercase tracking-[0.16em] ${
                          isOutcome ? "text-signal" : "text-amber-ink"
                        }`}
                      >
                        {node.step} · {node.role}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                          isOutcome
                            ? "bg-signal/15 text-signal border border-signal/30"
                            : "bg-white text-obsidian border border-black/[0.08]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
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
                        className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-white border border-black/15 items-center justify-center text-obsidian shadow-sm"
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
        <section id="services" className="bg-alabaster bg-studio-grid-light py-20 sm:py-24 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-ink">
                  01 · Focused Sprints
                </p>
                <h2 className="mt-2.5 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-obsidian">
                  Three ways to deploy our senior pod.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-zinc-600 max-w-md leading-relaxed">
                Every sprint ships with custom deliverables, realistic timelines, and fixed-scope
                proposals tailored to your stage.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {STUDIO_SPRINTS.map((sprint) => {
                const isFeatured = Boolean(sprint.badge);
                return (
                  <article
                    key={sprint.id}
                    className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 ${
                      isFeatured
                        ? "bg-obsidian text-white border border-white/15 shadow-studio-dark"
                        : "bg-white text-obsidian border border-black/[0.08] shadow-studio-sm hover:shadow-studio-md"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-6">
                        <span
                          className={`font-mono text-[11px] font-semibold uppercase tracking-[0.16em] ${
                            isFeatured ? "text-signal" : "text-amber-ink"
                          }`}
                        >
                          {sprint.index} · {sprint.tag}
                        </span>
                        <span
                          className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold ${
                            isFeatured
                              ? "bg-signal text-obsidian"
                              : "bg-alabaster text-zinc-700 border border-black/[0.08]"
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
                        <p className="mt-1.5 font-mono text-[11px] text-zinc-400">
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
                          className={`font-mono text-[10px] uppercase tracking-[0.16em] mb-3.5 ${
                            isFeatured ? "text-zinc-400" : "text-zinc-500"
                          }`}
                        >
                          Included Deliverables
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
                                  isFeatured ? "text-signal" : "text-amber-ink"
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
                          isFeatured ? "text-zinc-400" : "text-zinc-500"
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
                        className={`w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all duration-200 ${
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

        {/* 4. SELECTED CRAFT (CONCEPT MOCKUPS GALLERY) */}
        <section id="craft" className="bg-white border-y border-black/[0.08] py-20 sm:py-24 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-ink">
                  02 · Selected Craft
                </p>
                <h2 className="mt-2.5 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-obsidian">
                  Interfaces, funnels, and brand systems built to convert.
                </h2>
              </div>

              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-ink hover:text-obsidian transition-colors shrink-0"
              >
                View All Studio Concepts
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-6">
              {/* Featured Full-Width Showcase Card */}
              {featuredConcept && (
                <article className="group rounded-3xl border border-black/[0.08] bg-alabaster/75 p-5 sm:p-8 shadow-studio-sm hover:shadow-studio-md transition-all duration-200">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7">
                      <ConceptMockupCanvas variant={featuredConcept.mockupVariant} />
                    </div>

                    <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-obsidian text-white font-mono text-[10px] font-semibold uppercase tracking-wider px-3 py-1">
                            {featuredConcept.badge}
                          </span>
                          <span className="font-mono text-[11px] text-amber-ink font-semibold">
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
                            <p className="font-display font-extrabold text-lg text-obsidian leading-none">
                              {m.value}
                            </p>
                            <p className="mt-1 text-[11px] text-zinc-600 leading-snug">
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
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-obsidian hover:text-amber-ink transition-colors"
                        >
                          Inspect Blueprint
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              )}

              {/* Secondary 2-Column Gallery Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {secondaryConcepts.map((concept) => (
                  <article
                    key={concept.slug}
                    className="group rounded-3xl border border-black/[0.08] bg-alabaster/75 p-5 sm:p-6 flex flex-col justify-between gap-6 shadow-studio-sm hover:shadow-studio-md transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="space-y-5">
                      <ConceptMockupCanvas variant={concept.mockupVariant} compact />

                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-obsidian text-white font-mono text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5">
                            {concept.badge}
                          </span>
                          <span className="font-mono text-[11px] text-amber-ink font-semibold">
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
                            <p className="font-display font-bold text-base text-obsidian leading-none">
                              {m.value}
                            </p>
                            <p className="mt-1 text-[11px] text-zinc-600 leading-tight">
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
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-obsidian hover:text-amber-ink transition-colors"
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

        {/* 5. MEET THE 3-PERSON SENIOR POD */}
        <section id="pod" className="relative bg-obsidian bg-studio-grid-dark text-white py-20 sm:py-24 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal">
                  03 · The 3-Person Pod
                </p>
                <h2 className="mt-2.5 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-white">
                  Three senior leads. Zero agency layers.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
                The specialists who audit your site on day one are the exact people designing your
                interface, writing your code, and managing your campaigns.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STUDIO_POD.map((member) => (
                <article
                  key={member.id}
                  className="rounded-3xl bg-surface-dark border border-white/10 p-7 flex flex-col justify-between gap-6 hover:border-signal/40 transition-colors duration-200"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-obsidian border border-signal/35 flex items-center justify-center font-mono text-sm font-bold text-signal">
                        {member.monogram}
                      </div>
                      <span className="font-mono text-xs text-zinc-500">
                        POD · {member.index}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-xl text-white tracking-tight">
                        {member.name}
                      </h3>
                      <p className="font-mono text-xs text-signal mt-1">
                        {member.role}
                      </p>
                      <p className="mt-3.5 text-sm leading-relaxed text-zinc-300">
                        {member.focus}
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-white/10 space-y-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400">
                      Owns Per Sprint
                    </p>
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
        <section className="bg-alabaster py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-ink">
                04 · How We Work
              </p>
              <h2 className="mt-2.5 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-obsidian">
                From teardown to live pipeline in four clear stages.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STUDIO_PROCESS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl bg-white border border-black/[0.08] p-6 shadow-studio-sm flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-black/[0.08]">
                      <span className="font-mono text-xs font-bold text-amber-ink">
                        {item.step}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {item.phase}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-obsidian tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                      {item.detail}
                    </p>
                  </div>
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
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-ink">
                  05 · Questions
                </p>
                <h2 className="font-display font-extrabold text-3xl tracking-tight text-obsidian leading-tight">
                  Straight answers before we start.
                </h2>
                <p className="text-sm leading-relaxed text-zinc-600">
                  Have a specific question about timeline, deliverables, or working across time zones?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-ink hover:text-obsidian transition-colors pt-1"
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

        {/* 8. HIGH-CONTRAST FINAL TEARDOWN CTA BAND */}
        <section className="relative bg-obsidian bg-studio-grid-dark text-white border-t border-white/10 overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-obsidian-glow" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24">
            <div className="rounded-[32px] border border-white/15 bg-surface-dark/90 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-studio-dark">
              <div className="max-w-2xl space-y-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-signal">
                  Free 3-Minute Video Teardown
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight text-white">
                  See what is quietly costing your site qualified leads.
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                  Share your website or active ad link. Our Designer, Marketer, and Engineer will
                  record a crisp 3-minute video showing the exact visual, messaging, and speed fixes
                  we would prioritize first.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <Link
                  href="/teardown"
                  className="group min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-7 py-3.5 text-sm font-bold shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Request Free 3-Min Teardown
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/contact"
                  className="min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full border border-white/20 hover:border-white/45 text-white px-7 py-3.5 text-sm font-semibold transition-colors whitespace-nowrap"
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
