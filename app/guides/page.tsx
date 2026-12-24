import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroMotionBackdrop from "@/components/HeroMotionBackdrop";
import { STUDIO_GUIDES } from "@/lib/guides-data";

export const metadata: Metadata = {
  title: "Guides & Playbooks",
  description:
    "Plain-English guides from Brandsor on AI product video ads, motion graphics launch reels, fixing Meta ad creative fatigue, and building fast SEO-ready websites.",
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: "Guides & Playbooks | Brandsor",
    description:
      "Practical playbooks on AI video ads, motion graphics, paid ad funnels, and high-speed websites.",
    url: "https://brandsor.xyz/guides",
    images: [
      {
        url: "https://brandsor.xyz/og-banner-v2.png",
        secureUrl: "https://brandsor.xyz/og-banner-v2.png",
        width: 1200,
        height: 630,
        alt: "Brandsor Guides & Playbooks",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://brandsor.xyz/og-banner-v2.png"],
  },
};

export default function GuidesIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#1D1D1F]">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-[#09090B] text-white border-b border-[#F2A900]/25">
          <HeroMotionBackdrop />
          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 sm:pt-36 sm:pb-22">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F2A900]/35 bg-[#F2A900]/10 px-3.5 py-1.5 backdrop-blur-md">
                <BookOpen className="w-3.5 h-3.5 text-[#F2A900]" />
                <span className="font-mono text-xs text-zinc-100">
                  Brandsor Field Guides · Zero Fluff
                </span>
              </div>

              <h1
                className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-white"
                style={{ fontSize: "clamp(2.2rem, 5.2vw, 4rem)" }}
              >
                Practical guides on{" "}
                <span className="text-[#F2A900]">video ads, design &amp; fast websites.</span>
              </h1>

              <p className="text-base sm:text-xl leading-relaxed text-zinc-300 max-w-2xl">
                Straightforward breakdowns built for business owners, founders, and marketers who
                want better creative performance and faster websites without agency jargon.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="apple-panel divide-y divide-black/[0.08] overflow-hidden">
              {STUDIO_GUIDES.map((guide) => (
                <article
                  key={guide.slug}
                  className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start hover:bg-[#FBFBFD] transition-colors"
                >
                  <div className="lg:col-span-3 space-y-2">
                    <span className="inline-block rounded-full bg-[#F2A900]/18 px-3 py-1 font-mono text-xs font-bold text-[#9A6700]">
                      {guide.category}
                    </span>
                    <div className="flex items-center gap-1.5 font-mono text-xs text-[#6E6E73]">
                      <Clock className="w-3.5 h-3.5" />
                      {guide.readTime}
                    </div>
                  </div>

                  <div className="lg:col-span-9 space-y-3">
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#1D1D1F] leading-snug">
                      <Link
                        href={`/guides/${guide.slug}`}
                        className="hover:text-[#9A6700] transition-colors"
                      >
                        {guide.title}
                      </Link>
                    </h2>
                    <p className="text-base leading-relaxed text-[#424245]">{guide.summary}</p>
                    <div className="pt-2">
                      <Link
                        href={`/guides/${guide.slug}`}
                        className="apple-btn-soft-light inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold"
                      >
                        Read Guide
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Free Gift Callout */}
            <div className="rounded-[24px] bg-[#09090B] text-white p-7 sm:p-10 border border-[#F2A900]/25 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <span className="font-mono text-xs font-bold text-[#F2A900]">FREE RESOURCE</span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">
                  Grab our Free 15 Video Ad Hooks + 60-Second Site Grader
                </h2>
                <p className="text-sm sm:text-base text-zinc-300">
                  Score your website &amp; ads in 60 seconds and copy 15 proven 3-second video hooks
                  instantly—no login required.
                </p>
              </div>
              <Link
                href="/free-kit"
                className="apple-btn-signal min-h-[50px] inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm sm:text-base font-bold shrink-0"
              >
                Open Free Kit
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
