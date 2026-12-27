import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Gift, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroMotionBackdrop from "@/components/HeroMotionBackdrop";
import { BRANDSOR_FREE_GIFTS } from "@/lib/free-gifts-data";

export const metadata: Metadata = {
  title: "Free Video Ad, Meta Ads & Brand Kits",
  description:
    "Compact, practical free downloads from Brandsor: 72-Hour Video Ad Storyboard Kit, Meta Ads Fatigue Checklist, and 12 Visual Brand Trust Fixes.",
  alternates: { canonical: "/free" },
};

export default function BrandsorFreeHubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#09090B]">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#09090B] text-white border-b border-white/10">
          <HeroMotionBackdrop />
          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20">
            <div className="max-w-3xl space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F2A900]/35 bg-[#F2A900]/12 px-3.5 py-1 font-mono text-xs font-semibold text-[#F2A900]">
                <Gift className="w-3.5 h-3.5" />
                Free Studio Downloads · Instant Access
              </span>
              <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.04]">
                Compact kits for sharper{" "}
                <span className="text-[#F2A900]">video ads &amp; brand trust.</span>
              </h1>
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
                Pick any kit below, enter your email once, and download it right on the page.
              </p>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BRANDSOR_FREE_GIFTS.map((gift) => (
                <article
                  key={gift.slug}
                  className="group apple-panel p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#F2A900]/15 border border-[#F2A900]/35 px-3 py-1 font-mono text-[11px] font-bold text-[#8A5A00]">
                        {gift.badge}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">{gift.readTime}</span>
                    </div>
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-[#09090B]">
                      {gift.title}
                    </h2>
                    <p className="text-sm text-zinc-600 leading-relaxed">{gift.shortDescription}</p>
                  </div>

                  <Link
                    href={`/free/${gift.slug}`}
                    className="apple-btn-signal inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold"
                  >
                    Get Free Download
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </article>
              ))}
            </div>

            <div className="rounded-[28px] bg-[#09090B] text-white border border-white/10 p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl space-y-2">
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
                  Also try the Interactive Leak Grader + 15 Video Hooks
                </h2>
                <p className="text-sm sm:text-base text-zinc-300">
                  Score your website &amp; paid ads in 60 seconds with zero email required.
                </p>
              </div>
              <Link
                href="/free-kit"
                className="apple-btn-signal min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                Open Interactive Free Kit
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
