import Link from "next/link";
import { ArrowUpRight, ArrowRight, Check, PlayCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AgencyFaq from "@/components/AgencyFaq";
import { ConceptMockupCanvas } from "@/components/StudioMockups";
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

const CORE_CAPABILITIES = [
  {
    index: "01",
    title: "Brand & UI Design",
    detail: "Original logos, visual identity, social kits, and clean interfaces.",
    href: "/services/brand-and-ui-design",
  },
  {
    index: "02",
    title: "Fast Websites & SEO",
    detail: "Custom mobile-first builds tuned for Google and AI search.",
    href: "/services/custom-websites-and-seo",
  },
  {
    index: "03",
    title: "AI Promo Videos",
    detail: "15-second product reels, ad hook variations, and offer explainers.",
    href: "/services/ai-promo-videos",
  },
  {
    index: "04",
    title: "Paid Ads & Funnels",
    detail: "Meta and Google campaigns wired to dedicated landing pages.",
    href: "/services/paid-ads-and-funnels",
  },
];

// Ready for live sample clips: drop .mp4 files under public/videos/ when recorded
const AI_VIDEO_FORMATS = [
  {
    index: "01",
    format: "9:16 VERTICAL · 15 SEC",
    title: "Product Launch Reels",
    detail:
      "Fast-cut visual showcases built from your existing product photos and offer brief—made for Instagram Reels, TikTok, and YouTube Shorts.",
  },
  {
    index: "02",
    format: "META & TIKTOK ADS · 15–25 SEC",
    title: "Paid Ad Hook Variations",
    detail:
      "Multiple opening 3-second hooks for the same offer so your campaigns test angles quickly without booking another shoot.",
  },
  {
    index: "03",
    format: "LANDING PAGE · 30 SEC",
    title: "Brand & Offer Explainers",
    detail:
      "Crisp narrated or captioned motion explainers that show what you do and why buyers should trust you in half a minute.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-light text-obsidian">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA_JSONLD) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* 1. COMMANDING FULL-WIDTH SWISS EDITORIAL HERO (ZERO FAKE DASHBOARD, ZERO AI IMAGES) */}
        <section className="bg-obsidian text-white border-b border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
            <div className="max-w-4xl">
              <p className="font-mono text-sm font-semibold text-signal tracking-wide mb-6">
                GLOBAL REMOTE DIGITAL STUDIO · BRANDSOR.XYZ
              </p>

              <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-[74px] tracking-[-0.03em] leading-[1.02] text-white">
                Brand design, fast websites, AI promo videos &amp; paid ads—
                <span className="text-signal">built by one team.</span>
              </h1>

              <p className="mt-8 text-lg sm:text-xl leading-relaxed text-zinc-200 max-w-2xl">
                Stop paying four separate freelancers who never talk to each other. Work directly
                with founders Marvellous Adepoju and Timothy Ajayi to make your business look
                credible and bring in real leads.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
                <Link
                  href="/teardown"
                  className="group min-h-[56px] inline-flex items-center justify-center gap-2.5 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-8 py-4 text-base font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
                >
                  <PlayCircle className="w-5 h-5 shrink-0" />
                  Get a Free 3-Min Teardown
                  <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  href="/services"
                  className="min-h-[56px] inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-white/60 text-white px-8 py-4 text-base font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                >
                  Explore Services
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </Link>
              </div>
            </div>

            {/* Architectural 4-Column Capability Strip */}
            <div className="mt-16 sm:mt-20 pt-10 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {CORE_CAPABILITIES.map((cap) => (
                <Link
                  key={cap.index}
                  href={cap.href}
                  className="group flex flex-col justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-sm font-bold text-signal">{cap.index}</span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-signal transition-colors" />
                    </div>
                    <h2 className="font-display font-bold text-xl text-white group-hover:text-signal transition-colors">
                      {cap.title}
                    </h2>
                    <p className="mt-2 text-base leading-relaxed text-zinc-300">{cap.detail}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 2. THREE FOCUSED PACKAGES — WIDE EDITORIAL HORIZONTAL ROWS (ZERO CRAMPED CARDS) */}
        <section id="services" className="bg-white py-20 sm:py-28 scroll-mt-20 border-b border-black/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-3xl mb-14 sm:mb-16">
              <p className="font-mono text-sm font-semibold text-zinc-600 mb-3">
                HOW WE PACKAGE OUR WORK
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.06] text-obsidian">
                Three clear packages. Fixed scope from day one.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-zinc-700">
                Pick the exact sprint your business needs right now—every package ships with clear
                deliverables, realistic timelines, and 100% ownership in your hands.
              </p>
            </div>

            <div className="divide-y divide-black/15 border-y border-black/15">
              {STUDIO_SPRINTS.map((sprint) => {
                const isFeatured = Boolean(sprint.badge);
                return (
                  <article
                    key={sprint.id}
                    className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
                  >
                    {/* Left Column: Title + Summary */}
                    <div className="lg:col-span-5 space-y-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-sm font-bold text-obsidian">
                          {sprint.index}
                        </span>
                        <span className="font-mono text-sm font-medium text-zinc-600">
                          {sprint.tag}
                        </span>
                        <span
                          className={`rounded-full px-3.5 py-1 font-mono text-sm font-semibold ${
                            isFeatured
                              ? "bg-obsidian text-signal"
                              : "bg-surface-light text-obsidian border border-black/15"
                          }`}
                        >
                          {sprint.badge || sprint.timeline}
                        </span>
                      </div>

                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-obsidian leading-tight">
                        {sprint.name}
                      </h3>

                      <p className="text-base sm:text-lg leading-relaxed text-zinc-700">
                        {sprint.summary}
                      </p>

                      <p className="text-base leading-relaxed text-zinc-800 pt-1">
                        <span className="font-bold text-obsidian">Best for: </span>
                        {sprint.idealFor}
                      </p>
                    </div>

                    {/* Right Column: Deliverables + Action */}
                    <div className="lg:col-span-7 flex flex-col justify-between gap-8 lg:pl-6">
                      <ul className="space-y-3.5">
                        {sprint.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-base leading-relaxed text-zinc-800"
                          >
                            <span className="w-6 h-6 rounded-full bg-obsidian text-signal flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3.5 h-3.5" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <Link
                          href={sprint.ctaHref}
                          className={`min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-bold transition-colors ${
                            isFeatured
                              ? "bg-signal hover:bg-signal-hover text-obsidian"
                              : "bg-obsidian hover:bg-zinc-800 text-white"
                          }`}
                        >
                          {sprint.ctaLabel}
                          <ArrowUpRight className="w-5 h-5" />
                        </Link>
                        <span className="font-mono text-sm text-zinc-600">
                          Timeline: {sprint.timeline}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. AI PROMO VIDEO FORMATS — CLEAN EDITORIAL DARK BAND */}
        <section id="ai-video" className="bg-obsidian text-white py-20 sm:py-28 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="font-mono text-sm font-semibold text-signal mb-3">
                  AI PROMO VIDEO PRODUCTION
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.06] text-white">
                  Promo videos built for real campaigns—without a film crew.
                </h2>
              </div>
              <Link
                href="/services/ai-promo-videos"
                className="inline-flex items-center gap-2 text-base font-bold text-signal hover:text-white transition-colors shrink-0"
              >
                See AI Video Details
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/15 pt-10">
              {AI_VIDEO_FORMATS.map((item) => (
                <article key={item.index} className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-signal">{item.index}</span>
                    <span className="font-mono text-sm text-zinc-400">{item.format}</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-zinc-300">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SELECTED CRAFT & STUDIO CONCEPTS — SPACIOUS EDITORIAL SHOWCASE */}
        <section id="craft" className="bg-surface-light py-20 sm:py-28 scroll-mt-20 border-b border-black/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <p className="font-mono text-sm font-semibold text-zinc-600 mb-3">
                  SELECTED STUDIO CONCEPTS
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.06] text-obsidian">
                  Interfaces, funnels, and brand systems built to convert.
                </h2>
              </div>

              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-base font-bold text-obsidian hover:text-zinc-600 transition-colors shrink-0"
              >
                View All Work
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="space-y-10">
              {STUDIO_CONCEPTS.map((concept) => (
                <article
                  key={concept.slug}
                  className="group rounded-2xl bg-white border border-black/10 hover:border-black/30 p-6 sm:p-8 lg:p-10 transition-colors"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    <div className="lg:col-span-6">
                      <ConceptMockupCanvas variant={concept.mockupVariant} />
                    </div>

                    <div className="lg:col-span-6 space-y-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-obsidian text-white font-mono text-sm font-medium px-3.5 py-1">
                          {concept.badge}
                        </span>
                        <span className="font-mono text-sm text-zinc-700 font-medium">
                          {concept.industry}
                        </span>
                      </div>

                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-obsidian leading-snug">
                        {concept.title}
                      </h3>

                      <p className="text-base sm:text-lg leading-relaxed text-zinc-700">
                        {concept.summary}
                      </p>

                      <div className="grid grid-cols-2 gap-4 pt-2">
                        {concept.metrics.slice(0, 2).map((m) => (
                          <div
                            key={m.label}
                            className="border-t-2 border-obsidian pt-3"
                          >
                            <p className="font-display font-extrabold text-2xl tabular-nums text-obsidian">
                              {m.value}
                            </p>
                            <p className="mt-1 text-sm text-zinc-700">{m.label}</p>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3">
                        <Link
                          href={`/work/${concept.slug}`}
                          className="inline-flex items-center gap-2 text-base font-bold text-obsidian hover:text-zinc-600 transition-colors"
                        >
                          Inspect Full Blueprint
                          <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. MEET THE FOUNDERS — CLEAN 2-COLUMN HIGH-CONTRAST BAND */}
        <section id="pod" className="bg-obsidian text-white py-20 sm:py-28 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-3xl mb-14">
              <p className="font-mono text-sm font-semibold text-signal mb-3">
                FOUNDER-LED EXECUTION
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.06] text-white">
                Two founders. Zero agency middlemen.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-zinc-300">
                The founders who audit your website on day one are the exact people designing your
                brand, writing your code, producing your videos, and running your ads.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {STUDIO_POD.map((member) => (
                <article
                  key={member.id}
                  className="rounded-2xl bg-surface-dark border border-white/15 p-8 sm:p-10 flex flex-col justify-between gap-8"
                >
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-obsidian border border-signal/50 flex items-center justify-center font-mono text-base font-bold text-signal">
                        {member.monogram}
                      </div>
                      <div>
                        <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                          {member.name}
                        </h3>
                        <p className="font-mono text-sm text-signal mt-1">{member.role}</p>
                      </div>
                    </div>

                    <p className="text-base sm:text-lg leading-relaxed text-zinc-200">
                      {member.focus}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/15 space-y-3">
                    <p className="font-mono text-sm font-semibold text-zinc-400">
                      OWNS ON EVERY SPRINT
                    </p>
                    <ul className="space-y-2.5">
                      {member.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-base leading-relaxed text-zinc-200"
                        >
                          <span className="w-2 h-2 rounded-full bg-signal mt-2.5 shrink-0" />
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
        <section className="bg-surface-light py-20 sm:py-28 border-b border-black/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-3xl mb-14">
              <p className="font-mono text-sm font-semibold text-zinc-600 mb-3">HOW IT WORKS</p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.06] text-obsidian">
                From free teardown to live pipeline in four clear stages.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-black/15 pt-10">
              {STUDIO_PROCESS.map((item, idx) => (
                <div key={item.step} className="space-y-3">
                  <div className="flex items-center justify-between pb-3 border-b border-black/10">
                    <span className="font-mono text-sm font-bold text-obsidian">
                      Stage 0{idx + 1}
                    </span>
                    <span className="font-mono text-sm text-zinc-600">{item.phase}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-obsidian tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-zinc-700">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section id="faq" className="bg-white py-20 sm:py-28 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-4 space-y-5">
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-obsidian leading-tight">
                  Straight answers before we start.
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-zinc-700">
                  Have a specific question about timeline, deliverables, or working across time
                  zones?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-base font-bold text-obsidian hover:text-zinc-600 transition-colors pt-1"
                >
                  Send us a quick brief
                  <ArrowUpRight className="w-5 h-5" />
                </Link>
              </div>

              <div className="lg:col-span-8">
                <AgencyFaq />
              </div>
            </div>
          </div>
        </section>

        {/* 8. FINAL EDITORIAL CTA BAND */}
        <section className="bg-obsidian text-white border-t border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
              <div className="max-w-2xl space-y-5">
                <p className="font-mono text-sm font-semibold text-signal">
                  ZERO OBLIGATION · DELIVERED IN 48 HOURS
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.06] text-white">
                  See what is quietly costing your site real clients.
                </h2>
                <p className="text-lg leading-relaxed text-zinc-300">
                  Share your website, landing page, or Instagram link. We will record a private
                  3-minute screen video walking through the exact 3 fixes we would make first.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-4 shrink-0">
                <Link
                  href="/teardown"
                  className="group min-h-[56px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-8 py-4 text-base font-bold transition-colors whitespace-nowrap"
                >
                  Request Free 3-Min Teardown
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/contact"
                  className="min-h-[56px] inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-white/60 text-white px-8 py-4 text-base font-semibold transition-colors whitespace-nowrap"
                >
                  Start a Project Instead
                  <ArrowRight className="w-5 h-5" />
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
