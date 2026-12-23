import type { Metadata } from "next";
import Link from "next/link";
import {
  Megaphone,
  Code2,
  Clock,
  ShieldCheck,
  Video,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TeardownForm from "@/components/TeardownForm";

export const metadata: Metadata = {
  title: "Free 3-Minute Video Teardown",
  description:
    "Get a custom 3-minute video teardown from Brandsor co-founders Marvellous Adepoju and Timothy Ajayi covering brand design, mobile speed, AI video ads, and paid funnel conversion.",
  alternates: {
    canonical: "/teardown",
  },
  openGraph: {
    title: "Free 3-Minute Video Teardown | Brandsor",
    description:
      "Share your website or active ad link. Both Brandsor founders record a crisp 3-minute walkthrough of the highest-impact fixes.",
    url: "https://brandsor.xyz/teardown",
    images: [
      {
        url: "https://brandsor.xyz/og-banner-v2.png",
        secureUrl: "https://brandsor.xyz/og-banner-v2.png",
        width: 1200,
        height: 630,
        alt: "Free 3-Minute Video Teardown | Brandsor",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://brandsor.xyz/og-banner-v2.png"],
  },
};

const FOUNDER_LENSES = [
  {
    role: "Marvellous Adepoju · Co-Founder",
    focus: "Brand/UI Design, Web Speed, SEO & AI Video",
    detail:
      "Reviews above-the-fold visual trust, mobile load speed, Google & AI search setup, conversion tracking, and where AI promo videos can sharpen your offer.",
    Icon: Code2,
  },
  {
    role: "Timothy Ajayi · Co-Founder",
    focus: "Offer Positioning, Messaging & Paid Ads",
    detail:
      "Diagnoses headline clarity, CTA friction, proof placement, and ad-to-landing-page alignment so Meta and Google clicks turn into real inquiries.",
    Icon: Megaphone,
  },
];

const VIDEO_CHAPTERS = [
  {
    time: "0:00 – 1:00",
    discipline: "Design & First Impression",
    title: "What a first-time buyer judges in five seconds",
    detail:
      "We highlight the exact layout, typography, and mobile-screen friction points lowering perceived authority before visitors even scroll.",
  },
  {
    time: "1:00 – 2:00",
    discipline: "Offer & Conversion Path",
    title: "Where qualified clicks hesitate or drop off",
    detail:
      "We map your headline hook, proof cues, and call-to-action against buyer intent—showing how to tighten your offer and paid acquisition angle.",
  },
  {
    time: "2:00 – 3:00",
    discipline: "Engineering & Discoverability",
    title: "Speed, tracking, and search quick wins",
    detail:
      "We call out technical speed drags, broken or missing conversion events, and structured-data gaps across Google and AI assistants.",
  },
];

export default function TeardownPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-light text-obsidian">
      <Navbar />

      <main className="flex-1">
        {/* 1. DARK OBSIDIAN SPLIT HERO + FORM */}
        <section className="bg-obsidian text-white border-b border-white/[0.08]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-18 sm:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Promise & 3-Specialist Breakdown */}
              <div className="lg:col-span-6 space-y-8">
                <div className="space-y-5">
                  <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight leading-[1.06] text-white">
                    Both founders on your site and funnel—
                    <span className="text-signal">delivered in 48 hours.</span>
                  </h1>

                  <p className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-xl">
                    Skip automated grade-checkers and generic PDF checklists. Share your website,
                    landing page, or active ad URL and Marvellous and Timothy will record a
                    tailored 3-minute screen-share showing the top fixes to lift conversion
                    immediately.
                  </p>
                </div>

                {/* 2 Founder Lens Cards */}
                <div className="space-y-3">
                  {FOUNDER_LENSES.map(({ role, focus, detail, Icon }) => (
                    <div
                      key={role}
                      className="rounded-2xl border border-white/10 bg-surface-dark p-4 sm:p-5 flex items-start gap-4"
                    >
                      <span className="w-10 h-10 rounded-xl bg-obsidian border border-signal/35 text-signal flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0 space-y-1">
                        <span className="font-mono text-xs font-medium text-signal">
                          {role}
                        </span>
                        <p className="font-display font-bold text-sm sm:text-base text-white">
                          {focus}
                        </p>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-400">
                          {detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Compact Trust Strip */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 border-t border-white/10 text-xs font-mono text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Video className="w-3.5 h-3.5 text-signal" />
                    Recorded by both founders
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-signal" />
                    Delivered within 48h
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Private link, zero obligation
                  </span>
                </div>
              </div>

              {/* Right Interactive Teardown Form Card */}
              <div className="lg:col-span-6">
                <div className="rounded-[28px] bg-white text-obsidian border border-white/20 p-6 sm:p-8 shadow-studio-dark">
                  <TeardownForm />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. TIMESTAMPED VIDEO CHAPTER BREAKDOWN */}
        <section className="bg-surface-light py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-obsidian max-w-xl">
                Every minute is built around actionable fixes.
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 max-w-md leading-relaxed">
                Hand the recording to your internal team to execute immediately, or ask Marvellous
                and Timothy to scope and ship the upgrades in a focused sprint.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VIDEO_CHAPTERS.map((chapter) => (
                <article
                  key={chapter.time}
                  className="rounded-3xl bg-white border border-black/[0.08] p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/[0.08]">
                      <span className="rounded-full bg-obsidian text-signal font-mono text-xs font-bold tabular-nums px-3 py-1">
                        {chapter.time}
                      </span>
                      <span className="font-mono text-xs font-medium text-zinc-600">
                        {chapter.discipline}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl tracking-tight text-obsidian leading-snug">
                      {chapter.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-zinc-600">{chapter.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            {/* Secondary Path for Ready Founders */}
            <div className="mt-10 rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1">
                <p className="font-display font-bold text-lg sm:text-xl text-obsidian">
                  Already know your scope? Share a 60-second project brief instead.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="min-h-[46px] inline-flex items-center gap-2 rounded-full bg-obsidian hover:bg-zinc-800 text-white px-6 py-3 text-sm font-bold transition-colors"
                >
                  Start a Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/work"
                  className="min-h-[46px] inline-flex items-center gap-1.5 rounded-full border border-black/15 hover:border-obsidian px-5 py-3 text-sm font-semibold text-obsidian transition-colors"
                >
                  View Craft
                  <ArrowUpRight className="w-4 h-4" />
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
