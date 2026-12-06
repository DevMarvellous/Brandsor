import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  X,
  ShieldCheck,
  Layers,
  Gauge,
  Compass,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaseStudyCard from "@/components/CaseStudyCard";
import AgencyFaq from "@/components/AgencyFaq";
import {
  AGENCY_CASE_STUDIES,
  AGENCY_PACKAGES,
  AGENCY_PROCESS,
} from "@/lib/agency-data";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory dark:bg-ink text-ink dark:text-ivory">
      <Navbar />

      <main className="flex-1">
        {/* 1. Outcome-Focused Hero */}
        <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80 bg-editorial-grid">
          <div className="max-w-6xl mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/90 px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink dark:text-primary shadow-xs">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Brand Identity &amp; Web Design Agency
              </div>

              <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06] text-ink dark:text-ivory">
                Brand identities and websites that make serious buyers trust you in{" "}
                <span className="underline decoration-primary decoration-4 underline-offset-8">
                  5 seconds.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-xl leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-2xl">
                Most growing businesses lose high-ticket buyers before the first conversation because
                their website looks thrown together or takes too long to explain what they do. We
                build cohesive visual systems, fast conversion websites, and a permanent Live Brand
                Portal your whole team can run with.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-ink px-7 py-4 text-sm sm:text-base font-bold shadow-sm transition-colors"
                >
                  Book a Discovery Call
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/audit"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-primary text-ink dark:text-ivory px-7 py-4 text-sm sm:text-base font-bold transition-colors"
                >
                  Run Free 2-Min Brand Audit
                </Link>
              </div>
            </div>

            {/* Honest Capability Strip */}
            <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3.5 pt-8 border-t border-zinc-200/90 dark:border-zinc-800/90">
              {[
                { label: "Typical Turnaround", value: "2–6 Weeks" },
                { label: "Handoff Standard", value: "Live Brand Portal" },
                { label: "Web Engineering", value: "Mobile-First Speed" },
                { label: "Asset Ownership", value: "100% Client-Owned" },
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

        {/* 2. Before vs After Trust Comparison */}
        <section className="max-w-6xl mx-auto px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
              Why Visual Trust Matters
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Your quality might be world-class. Make your storefront prove it immediately.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-red-500/10 text-red-700 dark:text-red-400 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
                Before Brandsor
              </div>
              <ul className="mt-5 space-y-3.5 text-sm sm:text-base text-zinc-700 dark:text-zinc-300">
                {[
                  "Social feed, website, and proposals each use mismatched colors and random fonts",
                  "Cold buyers hit 'DM for price' walls or generic forms and leave overnight",
                  "Slow template websites stall on average mobile data before headlines load",
                  "Logos and brand files sit lost inside expired email threads or messy Drive folders",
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
              <div className="inline-flex items-center gap-2 rounded-full bg-primary text-ink px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
                After Brandsor
              </div>
              <ul className="mt-5 space-y-3.5 text-sm sm:text-base text-zinc-200">
                {[
                  "One unmistakable visual identity applied consistently across web, decks, and social",
                  "Clear above-the-fold promise, verifiable proof, and frictionless mobile inquiry flow",
                  "Sub-second Next.js storefront engineered cleanly for mobile shoppers and search engines",
                  "Every logo variation, hex code, and typography rule lives at one Live Brand Portal link",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-primary text-ink flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3. Selected Work & Studio Case Studies */}
        <section className="max-w-6xl mx-auto px-4 py-14 sm:px-6 sm:py-20 border-t border-zinc-200/80 dark:border-zinc-800/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
                Selected Work
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                Real client builds &amp; studio identity systems
              </h2>
              <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl">
                Every showcase is labeled honestly between shipped Client Projects and internal Studio
                Concepts — focused on problem, strategy, and measurable execution.
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink dark:text-primary hover:underline shrink-0"
            >
              Explore All Work
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {AGENCY_CASE_STUDIES.map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </section>

        {/* 4. Signature Differentiator: Live Client Brand Portals */}
        <section className="bg-ink text-ivory border-y border-zinc-800 py-16 sm:py-22">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/15 border border-primary/40 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-primary">
                <Layers className="w-3.5 h-3.5" />
                Included With Every Brand Build
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Stop losing your logos in messy Google Drive links.
              </h2>
              <p className="text-base leading-relaxed text-zinc-300">
                Typical design agencies hand over a giant zip folder nobody opens again. Every
                Brandsor identity ships with a permanent, interactive{" "}
                <strong className="text-white">Live Brand Portal</strong> (`brandsor.xyz/b/yourbrand`)
                where your marketing team, designers, and printers copy exact hex codes, fonts, voice
                rules, and approved marks in seconds.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/brand-portal"
                  className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-ink px-6 py-3.5 text-sm font-bold transition-colors"
                >
                  Inspect Live Client Portal Demo
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Interactive Preview Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-zinc-800 bg-[#14141B] p-5 sm:p-6 shadow-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/75" />
                    <span className="w-3 h-3 rounded-full bg-amber-400/75" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/75" />
                    <span className="ml-2 font-mono text-xs text-zinc-400">
                      brandsor.xyz/b/solara-roasters
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 text-emerald-300 px-2.5 py-0.5 font-mono text-[10px] font-bold">
                    LIVE KIT
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#1F140E] p-4 border border-white/10">
                    <div className="w-10 h-10 rounded-xl bg-[#E07A38] text-[#1F140E] font-display font-black flex items-center justify-center">
                      S
                    </div>
                    <p className="mt-3 font-display font-bold text-sm text-[#FFF9F2]">
                      Solara Roasters
                    </p>
                    <p className="text-xs text-zinc-400">Primary Dark Lockup</p>
                  </div>
                  <div className="rounded-2xl bg-[#FFF9F2] p-4 text-[#1F140E]">
                    <div className="grid grid-cols-2 gap-1.5">
                      {["#1F140E", "#E07A38", "#A88B73", "#FFF9F2"].map((hex) => (
                        <div key={hex} className="flex items-center gap-1.5">
                          <span
                            className="w-4 h-4 rounded border border-black/15 shrink-0"
                            style={{ backgroundColor: hex }}
                          />
                          <span className="font-mono text-[10px] font-bold">{hex}</span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 font-display font-bold text-xs">
                      1-Click Color &amp; Font Specs
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-black/40 border border-zinc-800 p-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-primary">
                      Team Alignment Built In
                    </div>
                    <div className="mt-0.5 text-xs text-zinc-300">
                      Approved SVG logos, contrast Do&apos;s &amp; Don&apos;ts, and voice rules in one bookmark.
                    </div>
                  </div>
                  <ShieldCheck className="w-6 h-6 text-primary shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Service Packages */}
        <section className="max-w-6xl mx-auto px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
              Services &amp; Engagement Models
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Clear scopes. Clear starting tiers.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              No vague custom quotes before knowing roughly what things cost. Pick a starting fit or
              configure your scope in our interactive estimator.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {AGENCY_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all ${
                  pkg.badge
                    ? "bg-ink text-ivory border-2 border-primary shadow-xl"
                    : "bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-bold uppercase tracking-wider ${
                        pkg.badge ? "text-primary" : "text-zinc-500 dark:text-zinc-400"
                      }`}
                    >
                      {pkg.timeline}
                    </span>
                    {pkg.badge && (
                      <span className="rounded-full bg-primary text-ink px-3 py-0.5 font-mono text-[11px] font-bold">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-extrabold">{pkg.name}</h3>
                  <div className="mt-3 flex items-baseline gap-2.5">
                    <span className="font-display text-3xl font-extrabold text-primary">
                      {pkg.priceUsd}
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        pkg.badge ? "text-zinc-400" : "text-zinc-500"
                      }`}
                    >
                      ({pkg.priceNgn})
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      pkg.badge ? "text-zinc-300" : "text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {pkg.summary}
                  </p>

                  <p
                    className={`mt-4 rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      pkg.badge
                        ? "bg-white/5 text-zinc-200 border border-white/10"
                        : "bg-ivory dark:bg-ink/60 text-zinc-700 dark:text-zinc-300"
                    }`}
                  >
                    <strong className={pkg.badge ? "text-white" : "text-ink dark:text-white"}>
                      Best for:{" "}
                    </strong>
                    {pkg.bestFor}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-primary" />
                        <span className={pkg.badge ? "text-zinc-200" : "text-zinc-700 dark:text-zinc-300"}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-5 border-t border-white/10 dark:border-zinc-800">
                  <Link
                    href={`/contact?service=${encodeURIComponent(pkg.name)}`}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors ${
                      pkg.badge
                        ? "bg-primary hover:bg-primary-dark text-ink"
                        : "bg-ink dark:bg-ivory text-ivory dark:text-ink hover:opacity-90"
                    }`}
                  >
                    Inquire About This Tier
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Interactive Client Tools Strip */}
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
                Free 2-Minute Brand &amp; Website Trust Audit
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Answer 10 honest questions to get your instant 0–100 trust score and pinpoint the top
                3 conversion leaks costing you buyers right now.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-primary-dark dark:text-primary group-hover:translate-x-1 transition-transform">
                Score Your Brand Now
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              href="/estimate"
              className="group rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-6 sm:p-8 hover:border-primary transition-all"
            >
              <div className="w-11 h-11 rounded-2xl bg-ink dark:bg-primary text-primary dark:text-ink flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold">
                Interactive Project Scope &amp; Budget Estimator
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                Select what you need (identity, conversion site, or retainer), add optional extras,
                and preview your realistic timeline and investment tier immediately.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink dark:text-primary group-hover:translate-x-1 transition-transform">
                Build Your Estimate
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </section>

        {/* 7. Process Roadmap */}
        <section className="max-w-6xl mx-auto px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
              How We Work
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              No disappearing acts. Clear weekly progress.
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

        {/* 8. Honest FAQ */}
        <section className="max-w-4xl mx-auto px-4 py-12 sm:px-6 sm:py-16">
          <div className="text-center mb-8">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
              Honest Answers
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Common Questions Before Starting
            </h2>
          </div>

          <AgencyFaq />
        </section>

        {/* 9. Final CTA Banner */}
        <section className="max-w-6xl mx-auto px-4 pt-6 pb-8 sm:px-6">
          <div className="rounded-3xl bg-ink text-ivory border border-zinc-800 p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-primary">
                <Sparkles className="w-3.5 h-3.5" />
                Ready To Look As Serious As Your Work?
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                Tell us what you are building — get an honest scope within 24 hours.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-300">
                Not sure whether you need a full website or just an identity refresh first? Run the
                2-minute Trust Audit or drop a quick note and we will tell you straight.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-ink px-7 py-4 text-sm font-bold transition-colors"
              >
                Start Your Project
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/estimate"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-700 hover:border-primary text-ivory px-7 py-3.5 text-sm font-bold transition-colors"
              >
                Calculate Scope First
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
