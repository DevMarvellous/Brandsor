import Link from "next/link";
import { ArrowUpRight, ArrowRight, Check, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AgencyFaq from "@/components/AgencyFaq";
import HeroMotionBackdrop from "@/components/HeroMotionBackdrop";
import { ConceptMockupCanvas } from "@/components/StudioMockups";
import {
  STUDIO_CONTACT,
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
    title: "Brand & UI Design",
    detail: "Original logos, visual identity, social kits, and clean interfaces.",
    href: "/services/brand-and-ui-design",
  },
  {
    title: "Fast Websites & SEO",
    detail: "Custom mobile-first sites built to show up on Google and AI search.",
    href: "/services/custom-websites-and-seo",
  },
  {
    title: "AI & Motion Video Ads",
    detail: "15-second product commercials, motion reels, and ad hook variations.",
    href: "/services/ai-promo-videos",
  },
  {
    title: "Paid Ads & Funnels",
    detail: "Meta and Google campaigns wired to clean, high-converting landing pages.",
    href: "/services/paid-ads-and-funnels",
  },
];

const VIDEO_FORMATS = [
  {
    format: "9:16 Vertical · 15s",
    title: "AI Product Commercials",
    detail:
      "Studio-lit product video ads created from your existing product photos—made for Instagram Reels, TikTok, and Meta Ads.",
  },
  {
    format: "Motion Graphics · 15–30s",
    title: "Kinetic UI & Launch Reels",
    detail:
      "Razor-sharp motion graphics and app launch videos for SaaS, fintech, and service brands—clean text, zero film crew.",
  },
  {
    format: "Ad Testing · 3 Angles",
    title: "Multi-Hook Ad Packs",
    detail:
      "Three different 3-second opening hooks for the same offer so your paid campaigns test what converts fastest.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-obsidian">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA_JSONLD) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* 1. MOTION-BACKED EDITORIAL HERO WITH REAL STUDIO PHOTOGRAPHY */}
        <section className="relative overflow-hidden bg-obsidian text-white border-b border-white/10">
          <HeroMotionBackdrop />

          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[62px] tracking-[-0.03em] leading-[1.03] text-white">
                  Websites, brand design, video ads &amp; paid campaigns—
                  <span className="text-signal">built by one team.</span>
                </h1>

                <p className="mt-6 text-lg sm:text-xl leading-relaxed text-zinc-200 max-w-xl">
                  Stop juggling four different freelancers. Work directly with Marvellous Adepoju
                  and Timothy Ajayi to build a sharp brand, a fast website, and ads that bring in
                  customers.
                </p>

                <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
                  <Link
                    href="/contact"
                    className="group min-h-[54px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-8 py-3.5 text-base font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
                  >
                    Start a Project
                    <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <Link
                    href="/#craft"
                    className="min-h-[54px] inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-white/60 text-white px-8 py-3.5 text-base font-semibold transition-colors duration-200"
                  >
                    See What We Build
                    <ArrowRight className="w-5 h-5 shrink-0" />
                  </Link>
                </div>
              </div>

              {/* Real Studio Hero Photograph (zero coded fake widgets) */}
              <div className="lg:col-span-5">
                <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-surface-dark shadow-studio-dark aspect-[4/3]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/showcase/hero-studio.jpg"
                    alt="Brandsor studio setup showcasing clean web and mobile design on dark architectural stone"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5">
                    <p className="font-mono text-xs text-signal font-semibold">
                      Direct 2-Founder Studio · Global Remote
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Brand · Web · AI &amp; Motion Video · Paid Ads
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean 4-Column Capability Strip */}
            <div className="mt-14 sm:mt-18 pt-9 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {CORE_CAPABILITIES.map((cap) => (
                <Link
                  key={cap.title}
                  href={cap.href}
                  className="group flex flex-col justify-between gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display font-bold text-xl text-white group-hover:text-signal transition-colors">
                        {cap.title}
                      </h2>
                      <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-signal shrink-0 transition-colors" />
                    </div>
                    <p className="mt-2 text-base leading-relaxed text-zinc-300">{cap.detail}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 2. WHAT WE BUILD — REAL STUDIO PHOTOGRAPHY (ZERO WHITE-ON-WHITE CAMOUFLAGE) */}
        <section id="craft" className="bg-[#ECEEF2] py-20 sm:py-28 scroll-mt-20 border-b border-zinc-300">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.06] text-obsidian">
                  Sharp design, fast code, and video ads built to sell.
                </h2>
                <p className="mt-3 text-lg text-zinc-700">
                  No filler templates, no confusing agency talk—just clean execution across web,
                  brand identity, and commercial video.
                </p>
              </div>

              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-base font-bold text-obsidian hover:text-zinc-600 transition-colors shrink-0"
              >
                View Full Breakdown
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="space-y-8">
              {STUDIO_CONCEPTS.map((concept) => (
                <article
                  key={concept.slug}
                  className="rounded-3xl bg-white border border-zinc-300 p-6 sm:p-8 lg:p-10 shadow-studio-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
                >
                  <div className="lg:col-span-6">
                    <ConceptMockupCanvas variant={concept.mockupVariant} />
                  </div>

                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-obsidian text-white text-xs font-mono font-bold px-3.5 py-1">
                        {concept.category}
                      </span>
                      <span className="text-sm text-zinc-700 font-semibold">
                        {concept.timeline}
                      </span>
                    </div>

                    <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-obsidian leading-snug">
                      {concept.title}
                    </h3>

                    <p className="text-base sm:text-lg leading-relaxed text-zinc-700">
                      {concept.summary}
                    </p>

                    <div className="grid grid-cols-2 gap-5 pt-2">
                      {concept.metrics.slice(0, 2).map((m) => (
                        <div key={m.label} className="border-t-2 border-obsidian pt-3">
                          <p className="font-display font-extrabold text-2xl tabular-nums text-obsidian">
                            {m.value}
                          </p>
                          <p className="mt-1 text-sm text-zinc-700">{m.label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-5">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 rounded-full bg-obsidian hover:bg-zinc-800 text-white px-6 py-3 text-sm font-bold transition-colors"
                      >
                        Request This Service
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/work/${concept.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-obsidian hover:text-zinc-600 transition-colors"
                      >
                        See Deliverables
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. VIDEO ADS & MOTION GRAPHICS BAND */}
        <section id="ai-video" className="bg-obsidian text-white py-20 sm:py-28 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.06] text-white max-w-2xl">
                Product video ads &amp; motion graphics—without a film crew.
              </h2>
              <Link
                href="/contact?sprint=ai-video-ads"
                className="inline-flex items-center gap-2 text-base font-bold text-signal hover:text-white transition-colors shrink-0"
              >
                Request a Video Ad Pack
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VIDEO_FORMATS.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl bg-surface-dark border border-white/15 p-7 space-y-3"
                >
                  <span className="font-mono text-sm font-semibold tabular-nums text-signal">
                    {item.format}
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-zinc-300">{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. THREE CLEAR PACKAGES */}
        <section id="services" className="bg-white py-20 sm:py-28 scroll-mt-20 border-b border-zinc-300">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-3xl mb-14 sm:mb-16">
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.06] text-obsidian">
                Three clear packages. Fixed scope from day one.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-zinc-700">
                Pick what your business needs right now—clear deliverables, honest timelines, and
                100% ownership in your hands.
              </p>
            </div>

            <div className="divide-y divide-zinc-300 border-y border-zinc-300">
              {STUDIO_SPRINTS.map((sprint) => {
                const isFeatured = Boolean(sprint.badge);
                return (
                  <article
                    key={sprint.id}
                    className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
                  >
                    <div className="lg:col-span-5 space-y-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-sm font-bold text-zinc-700">{sprint.tag}</span>
                        <span
                          className={`rounded-full px-3.5 py-1 font-mono text-xs font-bold tabular-nums ${
                            isFeatured
                              ? "bg-obsidian text-signal"
                              : "bg-zinc-900 text-white"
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
                        <span className="font-mono text-sm font-semibold tabular-nums text-zinc-700">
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

        {/* 5. MEET THE FOUNDERS */}
        <section id="pod" className="bg-obsidian text-white py-20 sm:py-28 scroll-mt-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-3xl mb-14">
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.06] text-white">
                Two founders. Zero agency middlemen.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-zinc-300">
                The two people you speak with on day one are the exact people designing your brand,
                writing your code, producing your video ads, and running your campaigns.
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
                        <p className="text-sm font-medium text-signal mt-1">{member.role}</p>
                      </div>
                    </div>

                    <p className="text-base sm:text-lg leading-relaxed text-zinc-200">
                      {member.focus}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/15 space-y-3">
                    <p className="text-sm font-semibold text-zinc-400">Owns on every project</p>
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
        <section className="bg-[#ECEEF2] py-20 sm:py-28 border-b border-zinc-300">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.06] text-obsidian max-w-3xl mb-14">
              How we take your project from brief to live launch.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STUDIO_PROCESS.map((item, idx) => (
                <div
                  key={item.step}
                  className="rounded-2xl bg-white border border-zinc-300 p-6 space-y-3 shadow-studio-sm"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-200">
                    <span className="font-mono text-sm font-bold tabular-nums text-obsidian">
                      Step {idx + 1}
                    </span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-zinc-600">
                      {item.phase}
                    </span>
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
                  Have a specific question about timeline, deliverables, or pricing?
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

        {/* 8. FINAL DIRECT CTA BAND */}
        <section className="relative overflow-hidden bg-obsidian text-white border-t border-white/10">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
              <div className="max-w-2xl space-y-5">
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[1.06] text-white">
                  Ready to upgrade your brand, website, or video ads?
                </h2>
                <p className="text-lg leading-relaxed text-zinc-300">
                  Share a quick 60-second brief on what you want to build. Marvellous and Timothy
                  will reply within 24 hours with a clear plan and fixed quote.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-4 shrink-0">
                <Link
                  href="/contact"
                  className="group min-h-[56px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-8 py-4 text-base font-bold transition-colors whitespace-nowrap"
                >
                  Start a Project
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="min-h-[56px] inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-white/60 text-white px-8 py-4 text-base font-semibold transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 text-signal" />
                  {STUDIO_CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
