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
    "Share a 60-second project brief with Brandsor's 3-person senior pod for custom web development, brand and UI/UX design, paid ads, and SEO/AI search.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Start a Project | Brandsor",
    description:
      "Scope your next web engineering, brand design, or paid growth sprint directly with Brandsor's 3-person remote pod.",
    url: "https://brandsor.xyz/contact",
  },
};

const NEXT_STEPS = [
  {
    step: "01",
    title: "All 3 Leads Review Your Brief",
    detail:
      "Our Designer, Marketer, and Lead Engineer inspect your current presence and goals together.",
  },
  {
    step: "02",
    title: "Clear Scope & Sprint Proposal",
    detail:
      "Within 24 business hours, we reply with recommended deliverables, timeline, and fixed sprint pricing.",
  },
  {
    step: "03",
    title: "Focused Alignment Call & Kickoff",
    detail:
      "If the plan feels right, we hop on one crisp 20-minute alignment call and start shipping.",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-obsidian">
      <Navbar />

      <main className="flex-1">
        {/* 1. DARK OBSIDIAN HEADER */}
        <section className="relative bg-obsidian bg-studio-grid-dark text-white overflow-hidden border-b border-white/[0.08]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-obsidian-glow" />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-14 sm:pt-20 sm:pb-16">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-surface-dark/90 px-3.5 py-1.5">
                <span className="w-2 h-2 rounded-full bg-signal animate-pulse-dot" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-300">
                  Start a Project · Direct Senior Access
                </span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[52px] tracking-tight leading-[1.06] text-white">
                Tell us what you are building.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-zinc-300 max-w-2xl">
                Pick the disciplines you need and drop a few lines about your goals. You will hear
                directly from our 3-person senior pod—never an outsourced sales rep—
                {STUDIO_CONTACT.responseTime.toLowerCase()}.
              </p>
            </div>
          </div>
        </section>

        {/* 2. INTERACTIVE 60-SECOND BRIEF + DIRECT STUDIO INFO */}
        <section className="bg-alabaster bg-studio-grid-light py-14 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left 60-Second Brief Card */}
              <div className="lg:col-span-7">
                <div className="rounded-[28px] bg-white border border-black/[0.08] p-6 sm:p-8 lg:p-9 shadow-studio-md">
                  <ContactForm />
                </div>
              </div>

              {/* Right Direct Details & Process Sidebar */}
              <aside className="lg:col-span-5 space-y-6">
                {/* Direct Contact Card */}
                <div className="rounded-[28px] bg-obsidian text-white border border-white/10 p-6 sm:p-7 shadow-studio-dark space-y-6">
                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-signal">
                      Direct Studio Desk
                    </p>
                    <h2 className="font-display font-bold text-xl tracking-tight text-white">
                      Prefer email over a form?
                    </h2>
                    <p className="text-sm leading-relaxed text-zinc-400">
                      Send your deck, URL, or Loom directly to our inbox and we will review it with
                      the full pod.
                    </p>
                  </div>

                  <div className="space-y-3 pt-1">
                    <a
                      href={`mailto:${STUDIO_CONTACT.email}`}
                      className="w-full min-h-[48px] rounded-2xl border border-white/15 bg-surface-dark hover:border-signal px-4 py-3 flex items-center justify-between gap-3 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                    >
                      <span className="inline-flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-xl bg-obsidian border border-signal/35 text-signal flex items-center justify-center shrink-0">
                          <Mail className="w-4 h-4" />
                        </span>
                        <span className="truncate font-mono text-xs sm:text-sm text-white group-hover:text-signal transition-colors">
                          {STUDIO_CONTACT.email}
                        </span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-signal shrink-0" />
                    </a>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 pt-1">
                      <div className="rounded-2xl bg-surface-dark/80 border border-white/[0.08] px-4 py-3 flex items-center gap-3">
                        <Clock className="w-4 h-4 text-signal shrink-0" />
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                            Response Promise
                          </p>
                          <p className="text-xs font-semibold text-white">
                            {STUDIO_CONTACT.responseTime}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-surface-dark/80 border border-white/[0.08] px-4 py-3 flex items-center gap-3">
                        <Globe className="w-4 h-4 text-signal shrink-0" />
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                            Operating Coverage
                          </p>
                          <p className="text-xs font-semibold text-white">
                            {STUDIO_CONTACT.location}
                          </p>
                        </div>
                      </div>

                      <div className="rounded-2xl bg-surface-dark/80 border border-white/[0.08] px-4 py-3 flex items-center gap-3">
                        <Users className="w-4 h-4 text-signal shrink-0" />
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                            Who Replies
                          </p>
                          <p className="text-xs font-semibold text-white">
                            Designer, Marketer &amp; Lead Engineer
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* What Happens Next Card */}
                <div className="rounded-[28px] bg-white border border-black/[0.08] p-6 sm:p-7 shadow-studio-sm space-y-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-ink">
                    What Happens Next
                  </p>
                  <ol className="space-y-4">
                    {NEXT_STEPS.map((item) => (
                      <li key={item.step} className="flex items-start gap-3.5">
                        <span className="w-7 h-7 rounded-full bg-alabaster border border-black/10 font-mono text-[11px] font-bold text-amber-ink flex items-center justify-center shrink-0 mt-0.5">
                          {item.step}
                        </span>
                        <div className="space-y-0.5">
                          <p className="font-display font-bold text-sm text-obsidian">
                            {item.title}
                          </p>
                          <p className="text-xs leading-relaxed text-zinc-600">{item.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Free Teardown Nudge Card */}
                <div className="rounded-[28px] bg-white border border-black/[0.08] p-6 shadow-studio-sm space-y-3">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-ink">
                    Want Proof First?
                  </p>
                  <p className="font-display font-bold text-base text-obsidian leading-snug">
                    Not ready to scope a full sprint yet?
                  </p>
                  <p className="text-xs leading-relaxed text-zinc-600">
                    Send us your live website or ad link and we will record a free 3-minute video
                    teardown first—zero obligation.
                  </p>
                  <Link
                    href="/teardown"
                    className="min-h-[44px] inline-flex items-center gap-2 text-sm font-bold text-amber-ink hover:text-obsidian transition-colors pt-1"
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
