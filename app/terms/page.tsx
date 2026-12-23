import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { STUDIO_CONTACT } from "@/lib/agency-data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Plain-English terms governing the use of brandsor.xyz, free video teardowns, and digital studio services provided by Brandsor.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Service | Brandsor",
    description:
      "Plain-English website and agency terms of service for Brandsor (brandsor.xyz).",
    url: "https://brandsor.xyz/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface-light text-obsidian">
      <Navbar />

      <main className="flex-1">
        {/* Dark Obsidian Header */}
        <section className="bg-obsidian text-white border-b border-white/[0.08]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-14 pb-14 sm:pt-20 sm:pb-16">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 hover:text-signal transition-colors mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Brandsor
            </Link>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight leading-[1.06] text-white">
              Terms of Service
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-300 max-w-2xl">
              Straightforward terms for browsing{" "}
              <span className="text-white font-medium">{STUDIO_CONTACT.domain}</span>, requesting a
              free video teardown, and scoping client engagements with Brandsor.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-zinc-400">
              <span>Effective: April 2026</span>
              <span>Contact: {STUDIO_CONTACT.email}</span>
            </div>
          </div>
        </section>

        {/* Stone Editorial Content */}
        <section className="bg-surface-light py-14 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <article className="rounded-[28px] bg-white border border-black/[0.08] p-6 sm:p-10 lg:p-12 space-y-9 text-sm sm:text-[15px] leading-relaxed text-zinc-700">
              <section className="space-y-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-obsidian">
                  1. Overview and acceptance
                </h2>
                <p>
                  By visiting or submitting a form on{" "}
                  <a
                    href="https://brandsor.xyz"
                    className="font-semibold text-obsidian underline decoration-black/25 hover:decoration-obsidian"
                  >
                    https://brandsor.xyz
                  </a>
                  , you agree to these Terms of Service and our{" "}
                  <Link
                    href="/privacy"
                    className="font-semibold text-obsidian underline decoration-black/25 hover:decoration-obsidian"
                  >
                    Privacy Policy
                  </Link>
                  . If you do not agree with these terms, please do not use this website.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-obsidian">
                  2. Website showcase and free video teardowns
                </h2>
                <p>
                  All information on {STUDIO_CONTACT.domain}, including package outlines and
                  clearly labeled Studio Concept blueprints, is provided for general informational
                  purposes to illustrate our craft and capabilities. Submitting a project inquiry
                  or requesting a Free 3-Minute Video Teardown does not create a binding client
                  contract or obligation for either party.
                </p>
                <p>
                  Free video teardowns share our honest design, messaging, video, and technical
                  opinions based on the public URL you submit. You are free to implement any
                  suggestion on your own at your discretion.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-obsidian">
                  3. Paid client engagements
                </h2>
                <p>
                  Every paid engagement with Brandsor—whether a Brand &amp; Website Sprint, an AI
                  Video &amp; Paid Ads Kit, or a Full Brandsor Growth Partner retainer—is governed
                  by a separate written proposal or statement of work agreed upon before kickoff.
                  That written agreement defines the exact deliverables, milestones, revision
                  rounds, timeline, and payment schedule. If there is any conflict between these
                  website terms and a signed client proposal, the signed proposal controls.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-obsidian">
                  4. Intellectual property and ownership
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <span className="font-semibold text-obsidian">Client deliverables:</span> Upon
                    full payment under a client agreement, you receive 100% ownership of the custom
                    website code, brand identity assets, AI promo videos, and ad account setups
                    created specifically for your project, subject to any standard third-party open
                    source or font licenses.
                  </li>
                  <li>
                    <span className="font-semibold text-obsidian">Brandsor website content:</span>{" "}
                    The Brandsor name, emblem, copy, layout, and Studio Concept mockups on{" "}
                    {STUDIO_CONTACT.domain} belong to Brandsor and may not be copied, resold, or
                    redistributed without written permission.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-obsidian">
                  5. Paid advertising accounts and client materials
                </h2>
                <p>
                  For paid acquisition projects, clients maintain direct ownership and billing
                  control of their Meta Ads and Google Ads accounts and pay platform ad spend
                  directly to those networks. Clients are responsible for ensuring that the
                  products, claims, trademarks, and materials they supply to Brandsor are lawful
                  and comply with Meta, Google, and other platform advertising policies.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-obsidian">
                  6. Acceptable use and disclaimers
                </h2>
                <p>
                  You agree not to misuse {STUDIO_CONTACT.domain}, attempt unauthorized access,
                  submit automated spam, or disrupt site availability. While we work hard to keep
                  this website accurate and reliable, it is provided &ldquo;as is&rdquo; without
                  warranties of any kind. Digital marketing, search rankings, and advertising
                  performance depend on market demand, offer quality, budget, and third-party
                  platforms, so Brandsor does not guarantee specific revenue or ad-return figures
                  on this website.
                </p>
                <p>
                  To the maximum extent permitted by applicable law, Brandsor is not liable for
                  indirect, incidental, or consequential damages arising from your use of this
                  website.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-obsidian">
                  7. Changes and contact
                </h2>
                <p>
                  We may update these Terms of Service from time to time by posting a revised
                  version on this page. For any questions regarding these terms or an upcoming
                  project, please contact us at{" "}
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="font-semibold text-obsidian underline decoration-black/25 hover:decoration-obsidian"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                  .
                </p>
              </section>

              <div className="pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-display font-bold text-base text-obsidian">
                    Need clarification before starting a sprint?
                  </p>
                  <p className="text-xs text-zinc-600">
                    Email our team anytime or share a 60-second project brief.
                  </p>
                </div>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-obsidian hover:bg-zinc-800 text-white px-5 py-2.5 text-xs font-bold transition-colors shrink-0"
                >
                  <Mail className="w-3.5 h-3.5 text-signal" />
                  {STUDIO_CONTACT.email}
                </a>
              </div>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
