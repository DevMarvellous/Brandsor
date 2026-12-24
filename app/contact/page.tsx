import type { Metadata } from "next";
import Link from "next/link";
import {
  Mail,
  Clock,
  Globe,
  Sparkles,
  ArrowUpRight,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroMotionBackdrop from "@/components/HeroMotionBackdrop";
import ContactForm from "@/components/ContactForm";
import { STUDIO_CONTACT } from "@/lib/agency-data";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Share a 60-second project brief with Brandsor for brand design, custom websites, AI & motion video ads, paid ads, and Google & AI search.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Start a Project | Brandsor",
    description:
      "Scope your next brand, website, video ad, or paid ads project directly with Brandsor.",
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
    title: "Studio Review of Your Brief",
    detail:
      "Our team inspects your current brand, website, and growth goals together.",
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
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#09090B]">
      <Navbar />

      <main className="flex-1">
        {/* 1. DARK OBSIDIAN HEADER */}
        <section className="relative overflow-hidden bg-[#09090B] text-white border-b border-white/10">
          <HeroMotionBackdrop />
          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-14 sm:pt-32 sm:pb-16">
            <div className="max-w-3xl space-y-5">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[54px] tracking-tight leading-[1.04] text-white">
                Tell us what you are <span className="text-[#F2A900]">building.</span>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-2xl">
                Pick what you need and drop a few lines about your goals. You will hear directly
                from the Brandsor team—never an outsourced sales rep—
                {STUDIO_CONTACT.responseTime.toLowerCase()}.
              </p>
            </div>
          </div>
        </section>

        {/* 2. INTERACTIVE 60-SECOND BRIEF + DIRECT STUDIO INFO */}
        <section className="py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left 60-Second Brief Card */}
              <div className="lg:col-span-7">
                <div className="apple-panel p-6 sm:p-8 lg:p-9">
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
                      Send your deck, URL, or brief directly to our inbox and our team will review
                      it right away.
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
                            Brandsor Studio Team
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* What Happens Next Card */}
                <div className="apple-panel p-6 sm:p-7 space-y-5">
                  <h2 className="font-display font-bold text-xl text-[#09090B]">
                    What happens next
                  </h2>
                  <ol className="space-y-4">
                    {NEXT_STEPS.map((item) => (
                      <li key={item.step} className="flex items-start gap-3.5">
                        <span className="w-8 h-8 rounded-full bg-[#F2A900]/15 border border-[#F2A900]/35 font-mono text-sm font-bold tabular-nums text-[#8A5A00] flex items-center justify-center shrink-0 mt-0.5">
                          {item.step}
                        </span>
                        <div className="space-y-1">
                          <p className="font-display font-bold text-base text-[#09090B]">
                            {item.title}
                          </p>
                          <p className="text-sm sm:text-base leading-relaxed text-zinc-600">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Free Kit Nudge Card */}
                <div className="apple-panel p-6 sm:p-7 space-y-3">
                  <p className="font-display font-bold text-lg text-[#09090B] leading-snug">
                    Not ready to scope a full sprint yet?
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-zinc-600">
                    Run our 60-second Ad &amp; Website Leak Grader and grab 15 copy-paste 3-second
                    video hooks—zero login required.
                  </p>
                  <Link
                    href="/free-kit"
                    className="apple-btn-soft-light min-h-[44px] inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold mt-1"
                  >
                    <Sparkles className="w-4 h-4 text-[#D99600] shrink-0" />
                    Open Free Leak Grader &amp; Hooks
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
