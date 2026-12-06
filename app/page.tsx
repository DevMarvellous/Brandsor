import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  X,
  Gauge,
  Compass,
  Sparkles,
  Globe,
  TrendingUp,
  Code2,
  Palette,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaseStudyCard from "@/components/CaseStudyCard";
import AgencyFaq from "@/components/AgencyFaq";
import {
  AGENCY_CASE_STUDIES,
  AGENCY_FAQS,
  AGENCY_PROCESS,
  AGENCY_SERVICES,
} from "@/lib/agency-data";

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: AGENCY_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory dark:bg-ink text-ink dark:text-ivory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />

      <main className="flex-1">
        {/* 1. Outcome-Focused Global Remote Agency Hero */}
        <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80 bg-editorial-grid">
          <div className="max-w-6xl mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/90 px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink dark:text-primary shadow-xs">
                <Globe className="w-3.5 h-3.5 text-primary" />
                Global Remote Digital Agency
              </div>

              <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-ink dark:text-ivory">
                Websites, digital marketing &amp; brand design that turn visitors into{" "}
                <span className="underline decoration-primary decoration-4 underline-offset-8">
                  paying clients.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-xl leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-2xl">
                A pretty website with zero traffic earns nothing. Paid ads pointing to a slow,
                untrustworthy page burn cash. Brandsor combines fast web engineering, digital
                marketing, SEO &amp; AI Search (GEO/AEO), and sharp brand design under one focused
                remote team.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-black px-7 py-4 text-sm sm:text-base font-bold shadow-sm transition-colors"
                >
                  Book a Discovery Call
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/audit"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-primary text-ink dark:text-ivory px-7 py-4 text-sm sm:text-base font-bold transition-colors"
                >
                  Run Free 2-Min Audit
                </Link>
              </div>
            </div>

            {/* Honest Capability Strip */}
            <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3.5 pt-8 border-t border-zinc-200/90 dark:border-zinc-800/90">
              {[
                { label: "Coverage", value: "Global Remote" },
                { label: "Core Stack", value: "Web + Marketing + Brand" },
                { label: "Search Readiness", value: "SEO · GEO · AEO" },
                { label: "Pricing Model", value: "Flexible Custom Scope" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white/85 dark:bg-zinc-900/70 p-4"
                >
                  <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {stat.label}
                  </div>
                  <div className="mt-1 font-display font-bold text-base sm:text-lg text-ink dark:text-ivory">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Three Core Agency Pillars (Real Team Capabilities — No Hardcoded USD Price Walls) */}
        <section id="services" className="max-w-6xl mx-auto px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
              Core Capabilities
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Engineering, marketing &amp; design working together.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              No rigid one-size-fits-all dollar packages. Tell us your stage and goal — we scope
              fair, custom engagements for both growing local businesses and global companies.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {AGENCY_SERVICES.map((svc, idx) => {
              const Icon = idx === 0 ? Code2 : idx === 1 ? TrendingUp : Palette;
              return (
                <div
                  key={svc.id}
                  className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all ${
                    svc.badge
                      ? "bg-ink text-ivory border-2 border-primary shadow-xl"
                      : "bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider ${
                          svc.badge ? "text-primary" : "text-zinc-500 dark:text-zinc-400"
                        }`}
                      >
                        <Icon className="w-4 h-4 text-primary" />
                        {svc.tag}
                      </span>
                      {svc.badge && (
                        <span className="rounded-full bg-primary text-black px-3 py-0.5 font-mono text-[11px] font-bold">
                          {svc.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-extrabold leading-snug">
                      {svc.name}
                    </h3>
                    <div
                      className={`mt-2 font-mono text-xs font-bold ${
                        svc.badge ? "text-primary" : "text-zinc-500"
                      }`}
                    >
                      Typical pace: {svc.timeline} · Custom Quote
                    </div>

                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        svc.badge ? "text-zinc-300" : "text-zinc-600 dark:text-zinc-300"
                      }`}
                    >
                      {svc.summary}
                    </p>

                    <p
                      className={`mt-4 rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                        svc.badge
                          ? "bg-white/5 text-zinc-200 border border-white/10"
                          : "bg-ivory dark:bg-ink/60 text-zinc-700 dark:text-zinc-300"
                      }`}
                    >
                      <strong className={svc.badge ? "text-white" : "text-ink dark:text-white"}>
                        Best for:{" "}
                      </strong>
                      {svc.bestFor}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm">
                      {svc.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
                          <span
                            className={
                              svc.badge ? "text-zinc-200" : "text-zinc-700 dark:text-zinc-300"
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/10 dark:border-zinc-800">
                    <Link
                      href={`/contact?service=${encodeURIComponent(svc.name)}`}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors ${
                        svc.badge
                          ? "bg-primary hover:bg-primary-dark text-black"
                          : "bg-ink dark:bg-ivory text-ivory dark:text-ink hover:opacity-90"
                      }`}
                    >
                      Request Custom Scope
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Before vs After Growth Transformation */}
        <section className="max-w-6xl mx-auto px-4 py-14 sm:px-6 sm:py-20 border-t border-zinc-200/80 dark:border-zinc-800/80">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
              Why Businesses Lose Leads Online
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Fix the storefront and the traffic engine together.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-red-500/10 text-red-700 dark:text-red-400 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
                The Usual Leak
              </div>
              <ul className="mt-5 space-y-3.5 text-sm sm:text-base text-zinc-700 dark:text-zinc-300">
                {[
                  "One freelancer builds a slow site, another runs ads with zero tracking, and neither talks",
                  "Invisible on Google and AI Search (ChatGPT, Perplexity, Gemini) when buyers ask who to hire",
                  "Cold visitors bounce on mobile because the headline is vague or forms break silently",
                  "Mismatched social graphics and landing pages make strong businesses look amateur",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-red-500/15 text-red-600 dark:text-red-400 flex items-center justify-center">
                      <X className="w-3.5 h-3.5" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border-2 border-primary bg-ink text-ivory p-6 sm:p-8 shadow-lg">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary text-black px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
                The Brandsor System
              </div>
              <ul className="mt-5 space-y-3.5 text-sm sm:text-base text-zinc-200">
                {[
                  "Developer + digital marketer aligned from day one on speed, copy, tracking, and lead flow",
                  "Engineered with technical SEO, GEO, and AEO schema so both search engines and AI cite you",
                  "Fast mobile-first pages with clear next steps routing straight to WhatsApp & inbox",
                  "Cohesive brand & UI/UX polish that earns immediate trust from local and international buyers",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-primary text-black flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. Honest Capabilities & Studio Concepts (Zero Fake Client Claims) */}
        <section className="max-w-6xl mx-auto px-4 py-14 sm:px-6 sm:py-20 border-t border-zinc-200/80 dark:border-zinc-800/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
                What We Build
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                Transparent blueprints &amp; studio concepts
              </h2>
              <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
                No fake logos or inflated claims. Inspect how we structure conversion funnels, web
                storefronts, and visual systems — and ask about our Founding Client slots.
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink dark:text-primary hover:underline shrink-0"
            >
              See All Blueprints
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {AGENCY_CASE_STUDIES.map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </section>

        {/* 5. Interactive Free Tools Strip */}
        <section className="max-w-6xl mx-auto px-4 py-12 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/audit"
              className="group rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-6 sm:p-8 hover:border-primary transition-all"
            >
              <div className="w-11 h-11 rounded-2xl bg-primary/15 text-primary-dark dark:text-primary flex items-center justify-center">
                <Gauge className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold">
                Free 2-Minute Website &amp; Marketing Audit
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Score your clarity, mobile speed, SEO/GEO readiness, and lead capture out of 100 —
                and see the top 3 fixes to handle first.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-primary-dark dark:text-primary group-hover:translate-x-1 transition-transform">
                Run Free Audit
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              href="/estimate"
              className="group rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-6 sm:p-8 hover:border-primary transition-all"
            >
              <div className="w-11 h-11 rounded-2xl bg-primary text-black flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold">
                Interactive Scope &amp; Timeline Planner
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Pick the exact mix of web development, paid ads, SEO/GEO, and branding you need to
                map out deliverables and get a tailored quote.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink dark:text-primary group-hover:translate-x-1 transition-transform">
                Plan Your Scope
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </section>

        {/* 6. Process Roadmap */}
        <section className="max-w-6xl mx-auto px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
              How We Work
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Clear weekly milestones. Zero guesswork.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AGENCY_PROCESS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-black text-primary">{item.step}</span>
                  <span className="rounded-full bg-ivory dark:bg-ink px-3 py-1 font-mono text-[11px] font-bold text-zinc-600 dark:text-zinc-300">
                    {item.week}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Honest FAQ (AEO / Answer Engine Optimized) */}
        <section className="max-w-4xl mx-auto px-4 py-12 sm:px-6 sm:py-16">
          <div className="text-center mb-8">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
              Straight Answers
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <AgencyFaq />
        </section>

        {/* 8. Final Conversion CTA */}
        <section className="max-w-6xl mx-auto px-4 pt-6 pb-8 sm:px-6">
          <div className="rounded-3xl bg-ink text-ivory border border-zinc-800 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-primary">
                <Sparkles className="w-3.5 h-3.5" />
                Founding Client Slots Open
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                Tell us what you want to grow — get an honest plan within 24 hours.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-300">
                Whether you are an early-stage business needing your first serious site or an
                established brand scaling paid acquisition and AI Search, we will give you a direct
                recommendation with zero pressure.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-black px-7 py-4 text-sm font-bold transition-colors"
              >
                Start Your Project
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/estimate"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-700 hover:border-primary text-ivory px-7 py-3.5 text-sm font-bold transition-colors"
              >
                Map Your Scope First
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
