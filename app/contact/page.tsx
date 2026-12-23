import type { Metadata } from "next";
import Link from "next/link";
import {
  Mail,
  Clock,
  Globe,
  PlayCircle,
  ArrowUpRight,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { STUDIO_CONTACT } from "@/lib/agency-data";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Share a 60-second project brief with Brandsor founders Marvellous Adepoju and Timothy Ajayi for brand design, custom websites, AI promo videos, paid ads, and Google & AI search.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Start a Project | Brandsor",
    description:
      "Scope your next brand, website, AI promo video, or paid ads project directly with Brandsor's co-founders.",
    url: "https://brandsor.xyz/contact",
    images: [
      {
        url: "https://brandsor.xyz/og-banner-v2.png",
        secureUrl: "https://brandsor.xyz/og-banner-v2.png",
        width: 1200,
        height: 630,
        alt: "Start a Project | Brandsor",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://brandsor.xyz/og-banner-v2.png"],
  },
};

const NEXT_STEPS = [
  {
    step: "1",
    title: "Both Founders Review Your Brief",
    detail:
      "Marvellous and Timothy inspect your current brand, website, and acquisition goals together.",
  },
  {
    step: "2",
    title: "Clear Scope & Sprint Proposal",
    detail:
      "Within 24 business hours, we reply with recommended deliverables, timeline, and fixed sprint pricing.",
  },
  {
    step: "3",
    title: "Focused Alignment Call & Kickoff",
    detail:
      "If the plan feels right, we hop on one crisp 20-minute alignment call and start shipping.",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-light text-obsidian">
      <Navbar />

      <main className="flex-1">
        {/* 1. DARK OBSIDIAN HEADER */}
        <section className="bg-obsidian text-white border-b border-white/[0.08]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-14 sm:pt-20 sm:pb-16">
            <div className="max-w-3xl space-y-5">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[52px] tracking-tight leading-[1.06] text-white">
                Tell us what you are building.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-2xl">
                Pick what you need and drop a few lines about your goals. You will hear directly
                from co-founders Marvellous Adepoju and Timothy Ajayi—never an outsourced sales
                rep—{STUDIO_CONTACT.responseTime.toLowerCase()}.
              </p>
            </div>
          </div>
        </section>

        {/* 2. INTERACTIVE 60-SECOND BRIEF + DIRECT STUDIO INFO */}
        <section className="bg-surface-light py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left 60-Second Brief Card */}
              <div className="lg:col-span-7">
                <div className="rounded-[28px] bg-white border border-black/[0.08] p-6 sm:p-8 lg:p-9">
                  <ContactForm />
                </div>
              </div>

              {/* Right Direct Details & Process Sidebar */}
              <aside className="lg:col-span-5 space-y-6">
                {/* Direct Contact Card */}
                <div className="rounded-[28px] bg-obsidian text-white border border-white/10 p-6 sm:p-7 space-y-6">
                  <div className="space-y-1.5">
                    <h2 className="font-display font-bold text-xl tracking-tight text-white">
                      Prefer email over a form?
                    </h2>
                    <p className="text-base leading-relaxed text-zinc-300">
                      Send your deck, URL, or Loom directly to our inbox and both founders will
                      review it together.
                    </p>
                  </div>

                  <div className="space-y-3 pt-1">
                    <a
                      href={`mailto:${STUDIO_CONTACT.email}`}
                      className="w-full min-h-[52px] rounded-2xl border border-white/20 bg-surface-dark hover:border-signal px-4 py-3 flex items-center justify-between gap-3 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                    >
                      <span className="inline-flex items-center gap-3 min-w-0">
                        <span className="w-10 h-10 rounded-xl bg-obsidian border border-signal/35 text-signal flex items-center justify-center shrink-0">
                          <Mail className="w-4 h-4" />
                        </span>
                        <span className="truncate font-mono text-sm sm:text-base text-white group-hover:text-signal transition-colors">
                          {STUDIO_CONTACT.email}
                        </span>
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-signal shrink-0" />
                    </a>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 pt-1">
                      <div className="rounded-2xl bg-surface-dark border border-white/10 px-4 py-3.5 flex items-center gap-3.5">
                        <Clock className="w-5 h-5 text-signal shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm text-zinc-400">Response promise</p>
                          <p className="text-base font-semibold text-white">
                            {STUDIO_CONTACT.responseTime}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-surface-dark border border-white/10 px-4 py-3.5 flex items-center gap-3.5">
                        <Globe className="w-5 h-5 text-signal shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm text-zinc-400">Operating coverage</p>
                          <p className="text-base font-semibold text-white">
                            {STUDIO_CONTACT.location}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-surface-dark border border-white/10 px-4 py-3.5 flex items-center gap-3.5">
                        <Users className="w-5 h-5 text-signal shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm text-zinc-400">Who replies</p>
                          <p className="text-base font-semibold text-white">
                            Marvellous Adepoju &amp; Timothy Ajayi
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* What Happens Next Card */}
                <div className="rounded-[28px] bg-white border border-black/10 p-6 sm:p-7 space-y-5">
                  <h2 className="font-display font-bold text-xl text-obsidian">
                    What happens next
                  </h2>
                  <ol className="space-y-4">
                    {NEXT_STEPS.map((item) => (
                      <li key={item.step} className="flex items-start gap-3.5">
                        <span className="w-8 h-8 rounded-full bg-surface-light border border-black/15 font-mono text-sm font-bold tabular-nums text-obsidian flex items-center justify-center shrink-0 mt-0.5">
                          {item.step}
                        </span>
                        <div className="space-y-1">
                          <p className="font-display font-bold text-base text-obsidian">
                            {item.title}
                          </p>
                          <p className="text-sm sm:text-base leading-relaxed text-zinc-700">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Free Teardown Nudge Card */}
                <div className="rounded-[28px] bg-white border border-black/10 p-6 sm:p-7 space-y-3">
                  <p className="font-display font-bold text-lg text-obsidian leading-snug">
                    Not ready to scope a full sprint yet?
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-zinc-700">
                    Send us your live website or ad link and we will record a free 3-minute video
                    teardown first—zero obligation.
                  </p>
                  <Link
                    href="/teardown"
                    className="min-h-[44px] inline-flex items-center gap-2 text-base font-bold text-obsidian hover:text-zinc-600 transition-colors pt-1"
                  >
                    <PlayCircle className="w-4 h-4 shrink-0" />
                    Request a Free 3-Min Teardown
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
