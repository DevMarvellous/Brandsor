import Link from "next/link";
import { ArrowUpRight, ArrowRight, Check, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AgencyFaq from "@/components/AgencyFaq";
import HeroMotionBackdrop from "@/components/HeroMotionBackdrop";
import StudioCapabilityShowcase from "@/components/StudioCapabilityShowcase";
import {
  STUDIO_CONTACT,
  STUDIO_SPRINTS,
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

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#1D1D1F]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA_JSONLD) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* 1. DISPLACE-INSPIRED FULL-VIEWPORT ATMOSPHERIC MOTION HERO */}
        <section className="relative min-h-[86svh] flex flex-col justify-between overflow-hidden bg-[#09090B] text-white">
          <HeroMotionBackdrop />

          {/* Main Hero Editorial Block */}
          <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 pt-28 sm:pt-36 pb-12 sm:pb-16 flex-1 flex flex-col justify-end">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F2A900]/35 bg-[#F2A900]/10 px-3.5 py-1.5 backdrop-blur-md mb-6">
                <span className="h-2 w-2 rounded-full bg-[#F2A900]" />
                <span className="font-mono text-xs text-zinc-100">
                  Booking new sprints · Global Remote
                </span>
              </div>

              <h1
                className="font-display font-extrabold tracking-[-0.035em] leading-[1.02] text-white"
                style={{ fontSize: "clamp(2.35rem, 6.2vw, 4.75rem)" }}
              >
                Brands, websites &amp; video ads{" "}
                <span className="text-[#F2A900]">that actually sell.</span>
              </h1>

              {/* Concise mobile line vs full desktop intro */}
              <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:hidden">
                Brand design, fast websites, AI video ads, and paid campaigns—built under one roof.
              </p>
              <p className="mt-6 hidden sm:block sm:text-xl leading-relaxed text-zinc-300 max-w-2xl">
                Stop juggling four disconnected freelancers. Brandsor designs your identity, builds
                your fast website, produces scroll-stopping AI &amp; motion video ads, and runs
                tracked paid campaigns under one roof.
              </p>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
                <Link
                  href="/contact"
                  className="group apple-btn-signal min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-bold"
                >
                  Start a Project
                  <ArrowUpRight className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  href="/#capabilities"
                  className="apple-btn-glass-dark min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold"
                >
                  Explore Capabilities
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#F2A900]" />
                </Link>
              </div>
            </div>
          </div>

          {/* VERVE-Style Hairline Studio Metadata Bar (2 items on mobile, 4 on desktop) */}
          <div className="relative z-10 border-t border-[#F2A900]/25 bg-black/35 backdrop-blur-xl">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 text-xs sm:text-sm">
              <div className="hidden lg:block">
                <p className="font-mono text-[11px] font-semibold text-[#F2A900]">Studio</p>
                <p className="mt-0.5 font-semibold text-white">Brandsor</p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold text-[#F2A900]">Practice</p>
                <p className="mt-0.5 font-semibold text-white">Brand · Web · Video · Ads</p>
              </div>
              <div className="hidden lg:block">
                <p className="font-mono text-[11px] font-semibold text-[#F2A900]">Turnaround</p>
                <p className="mt-0.5 font-semibold text-white">72h Videos · 2–4w Sites</p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold text-[#F2A900]">Direct Contact</p>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="mt-0.5 block font-semibold text-white hover:text-[#F2A900] transition-colors truncate"
                >
                  {STUDIO_CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. VERVE MONUMENTAL WORDMARK & ASYMMETRIC EDITORIAL INTRO (COOL #F5F5F7 GROUND) */}
        <section className="bg-[#F5F5F7] pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-black/[0.08]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12 sm:space-y-16">
            {/* Edge-to-Edge Monumental Wordmark */}
            <div className="overflow-hidden border-b border-black/[0.1] pb-6 sm:pb-8">
              <p
                aria-hidden="true"
                className="font-display font-black tracking-[-0.055em] leading-[0.86] text-[#1D1D1F] select-none"
                style={{ fontSize: "clamp(3.6rem, 14.2vw, 10.5rem)" }}
              >
                BRANDSOR<span className="text-[#F2A900]">.</span>
              </p>
            </div>

            {/* Asymmetric 35 / 65 Editorial Statement */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
              <div className="hidden lg:block lg:col-span-4">
                <p className="text-sm leading-relaxed text-[#6E6E73] max-w-xs">
                  Built for modern businesses that want one cohesive team instead of mismatched
                  templates, slow websites, and tired static ads.
                </p>
              </div>
              <div className="lg:col-span-8 space-y-5 sm:space-y-6">
                <p className="font-display font-semibold text-2xl tracking-[-0.025em] leading-[1.2] text-[#1D1D1F] sm:hidden">
                  Your brand, website, video ads, and paid campaigns—built together so nothing leaks
                  customers.
                </p>
                <p
                  className="hidden sm:block font-display font-semibold tracking-[-0.025em] leading-[1.22] text-[#1D1D1F]"
                  style={{ fontSize: "clamp(1.5rem, 3.1vw, 2.25rem)" }}
                >
                  Everything your customer sees—your brand look, your website speed, your video ads,
                  and your paid campaigns—designed and engineered together so nothing leaks trust.
                </p>
                <div>
                  <Link
                    href="/contact"
                    className="apple-btn-signal inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base font-bold"
                  >
                    Tell us what you are building
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE APPLE LIQUID GLASS CAPABILITIES SHOWCASE */}
        <section id="capabilities" className="bg-[#F5F5F7] py-16 sm:py-24 scroll-mt-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="max-w-2xl">
              <h2
                className="font-display font-extrabold tracking-[-0.03em] leading-[1.06] text-[#1D1D1F]"
                style={{ fontSize: "clamp(1.85rem, 4vw, 3rem)" }}
              >
                Four disciplines. One standard.
              </h2>
              <p className="mt-3 hidden sm:block text-base sm:text-lg text-[#424245]">
                Tap any discipline below to see exactly what we build and how fast it ships.
              </p>
            </div>

            <StudioCapabilityShowcase />
          </div>
        </section>

        {/* 4. THREE PACKAGES — ONE UNIFIED WHITE APPLE PANEL WITH HAIRLINE DIVIDERS */}
        <section id="services" className="bg-[#F5F5F7] pb-16 sm:pb-24 scroll-mt-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h2
                  className="font-display font-extrabold tracking-[-0.03em] leading-[1.06] text-[#1D1D1F]"
                  style={{ fontSize: "clamp(1.85rem, 4vw, 3rem)" }}
                >
                  Clear packages. Fixed scope from day one.
                </h2>
                <p className="mt-3 hidden sm:block text-base sm:text-lg text-[#424245]">
                  Every project ships with clear deliverables, simple 50/50 payment terms, and full
                  ownership in your hands.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-[#1D1D1F] border-b border-[#1D1D1F] pb-0.5 self-start sm:self-auto hover:opacity-70 transition-opacity shrink-0"
              >
                Compare all services
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="apple-panel divide-y divide-black/[0.08] overflow-hidden">
              {STUDIO_SPRINTS.map((sprint) => {
                const isFeatured = Boolean(sprint.badge);
                return (
                  <article
                    key={sprint.id}
                    className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start hover:bg-[#FBFBFD] transition-colors"
                  >
                    <div className="lg:col-span-5 space-y-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-semibold text-[#6E6E73]">
                          {sprint.tag}
                        </span>
                        {isFeatured && (
                          <span className="rounded-full bg-[#F2A900] text-[#09090B] px-3 py-0.5 font-mono text-[11px] font-extrabold">
                            {sprint.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.02em] text-[#1D1D1F] leading-tight">
                        {sprint.name}
                      </h3>

                      <p className="hidden sm:block text-base leading-relaxed text-[#424245]">
                        {sprint.summary}
                      </p>

                      <p className="hidden sm:block text-sm text-[#6E6E73] pt-1">
                        <strong className="text-[#1D1D1F]">Best for:</strong> {sprint.idealFor}
                      </p>
                    </div>

                    <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                      <ul className="space-y-3">
                        {sprint.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[#1D1D1F]"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#09090B] text-[#F2A900] flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <Link
                          href={sprint.ctaHref}
                          className={`min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm sm:text-base font-bold ${
                            isFeatured
                              ? "apple-btn-signal"
                              : "apple-btn-soft-light"
                          }`}
                        >
                          {sprint.ctaLabel}
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                        <span className="font-mono text-xs sm:text-sm font-semibold tabular-nums text-[#6E6E73]">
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

        {/* 5. 4-STEP PROCESS — ONE UNIFIED WHITE PANEL */}
        <section id="process" className="bg-[#F5F5F7] pb-16 sm:pb-24 scroll-mt-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
            <h2
              className="font-display font-extrabold tracking-[-0.03em] leading-[1.06] text-[#1D1D1F] max-w-2xl"
              style={{ fontSize: "clamp(1.85rem, 4vw, 3rem)" }}
            >
              From brief to launch in four clean steps.
            </h2>

            <div className="apple-panel grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/[0.08] overflow-hidden">
              {STUDIO_PROCESS.map((item, idx) => (
                <div key={item.step} className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="rounded-full bg-[#F2A900]/18 px-2.5 py-0.5 font-bold tabular-nums text-[#9A6700]">
                      Step {idx + 1}
                    </span>
                    <span className="text-[#6E6E73] tabular-nums">{item.phase}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl tracking-tight text-[#1D1D1F]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#424245] sm:hidden">
                    {item.detail.split(". ")[0]}.
                  </p>
                  <p className="hidden sm:block text-base leading-relaxed text-[#424245]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. FAQ — UNIFIED WHITE PANEL */}
        <section id="faq" className="bg-[#F5F5F7] pb-20 sm:pb-28 scroll-mt-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-4">
                <h2
                  className="font-display font-extrabold tracking-[-0.03em] text-[#1D1D1F] leading-tight"
                  style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}
                >
                  Straight answers before we start.
                </h2>
                <p className="hidden sm:block text-base leading-relaxed text-[#424245]">
                  Have a specific question about deliverables, timeline, or pricing?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-[#1D1D1F] border-b border-[#1D1D1F] pb-0.5 hover:opacity-70 transition-opacity"
                >
                  Send us a quick brief
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="lg:col-span-8 apple-panel px-6 sm:px-8 py-2">
                <AgencyFaq />
              </div>
            </div>
          </div>
        </section>

        {/* 7. FINAL DIRECT CTA BAND WITH AMBER LIQUID GLASS GLOW */}
        <section className="relative overflow-hidden bg-[#09090B] text-white border-t border-[#F2A900]/25">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[600px] rounded-full blur-3xl opacity-35 brandsor-ribbon-a"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(242,169,0,0.48) 0%, transparent 72%)",
            }}
          />
          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-18 sm:py-24">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <h2
                  className="font-display font-extrabold tracking-[-0.03em] leading-[1.05] text-white"
                  style={{ fontSize: "clamp(2rem, 4.5vw, 3.35rem)" }}
                >
                  Ready to build something sharp?
                </h2>
                <p className="text-sm leading-relaxed text-zinc-300 sm:hidden">
                  Send a 60-second brief and get a fixed quote within 24 hours.
                </p>
                <p className="hidden sm:block text-base sm:text-lg leading-relaxed text-zinc-300">
                  Send a 60-second brief on what you want to launch. The Brandsor team replies
                  within 24 hours with a clear plan, timeline, and fixed quote.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 shrink-0">
                <Link
                  href="/contact"
                  className="group apple-btn-signal min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-bold whitespace-nowrap"
                >
                  Start a Project
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="apple-btn-glass-dark min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm sm:text-base font-semibold whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 text-[#F2A900]" />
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
