import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { STUDIO_CONTACT } from "@/lib/agency-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Brandsor (brandsor.xyz) collects, uses, and protects information submitted through our contact and video teardown forms, plus cookie and advertising disclosures.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy | Brandsor",
    description:
      "Plain-English privacy policy for Brandsor (brandsor.xyz), covering inquiry forms, analytics, and advertising measurement.",
    url: "https://brandsor.xyz/privacy",
  },
};

export default function PrivacyPage() {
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
              Privacy Policy
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-300 max-w-2xl">
              Plain-English details on what information Brandsor collects on{" "}
              <span className="text-white font-medium">{STUDIO_CONTACT.domain}</span>, how we use
              it, and how you can ask us to update or delete your details at any time.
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
                  1. Who we are
                </h2>
                <p>
                  Brandsor operates the website{" "}
                  <a
                    href="https://brandsor.xyz"
                    className="font-semibold text-obsidian underline decoration-black/25 hover:decoration-obsidian"
                  >
                    https://brandsor.xyz
                  </a>{" "}
                  as a global remote digital studio providing brand and UI/UX design, custom
                  website engineering, AI promo video production, and paid digital advertising
                  services. If you have any privacy questions, email us directly at{" "}
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="font-semibold text-obsidian underline decoration-black/25 hover:decoration-obsidian"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                  .
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-obsidian">
                  2. Information you share with us
                </h2>
                <p>
                  We only collect personal information that you intentionally provide when you
                  submit a form or contact us directly:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <span className="font-semibold text-obsidian">Project inquiries:</span> Your
                    name, work email address, company name, website or social URL, desired project
                    scope, target timeline, and project brief submitted on{" "}
                    <Link
                      href="/contact"
                      className="font-semibold text-obsidian underline decoration-black/25 hover:decoration-obsidian"
                    >
                      /contact
                    </Link>
                    .
                  </li>
                  <li>
                    <span className="font-semibold text-obsidian">Free video teardowns:</span> Your
                    name, work email address, website or ad link, goal, and optional notes
                    submitted on{" "}
                    <Link
                      href="/teardown"
                      className="font-semibold text-obsidian underline decoration-black/25 hover:decoration-obsidian"
                    >
                      /teardown
                    </Link>
                    .
                  </li>
                  <li>
                    <span className="font-semibold text-obsidian">Direct email messages:</span> Any
                    details or attachments you send directly to {STUDIO_CONTACT.email}.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-obsidian">
                  3. How we use your information
                </h2>
                <p>We use the details you submit strictly for normal business communication:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>To review your inquiry and send you a clear reply or project proposal.</li>
                  <li>
                    To record and deliver the Free 3-Minute Video Teardown you specifically
                    requested.
                  </li>
                  <li>
                    To coordinate active client projects, schedules, deliverables, and billing if
                    you choose to work with us.
                  </li>
                  <li>To protect our forms from automated spam and abuse.</li>
                </ul>
                <p>
                  We never sell, rent, or trade your personal contact information to data brokers
                  or third-party mailing lists.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-obsidian">
                  4. Cookies, analytics, and advertising measurement
                </h2>
                <p>
                  To understand which pages are helpful and measure our own marketing campaigns,{" "}
                  {STUDIO_CONTACT.domain} may use standard web analytics and advertising
                  measurement tools, such as Google Analytics, Google Ads tags, or the Meta Pixel.
                  When active, these tools may place cookies or read basic device and browser data
                  (such as pages visited, referral source, and form submission events) so we can
                  measure ad performance and avoid showing irrelevant ads.
                </p>
                <p>
                  You can block or clear cookies at any time in your browser settings, and you can
                  manage personalized ad preferences directly through your Google or Meta account
                  privacy settings.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-obsidian">
                  5. Trusted infrastructure providers
                </h2>
                <p>
                  We rely on reputable cloud hosting, database storage, and email delivery
                  providers to keep {STUDIO_CONTACT.domain} fast, secure, and able to deliver your
                  inquiry to our inbox. Those providers process your submission data solely to
                  perform those technical functions on our behalf.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-obsidian">
                  6. Data retention and your rights
                </h2>
                <p>
                  We keep inquiry records only as long as needed to respond to your request, manage
                  an active client relationship, or satisfy basic accounting and legal obligations.
                  Regardless of where you are located, you may email{" "}
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="font-semibold text-obsidian underline decoration-black/25 hover:decoration-obsidian"
                  >
                    {STUDIO_CONTACT.email}
                  </a>{" "}
                  at any time to request a copy of the personal data you submitted to us, ask us to
                  correct inaccurate details, or ask us to permanently delete your inquiry record.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display font-bold text-xl sm:text-2xl tracking-tight text-obsidian">
                  7. Policy updates
                </h2>
                <p>
                  We may update this Privacy Policy occasionally as our services or tools evolve.
                  The effective date at the top of this page reflects the most recent revision.
                </p>
              </section>

              <div className="pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="font-display font-bold text-base text-obsidian">
                    Questions about your privacy?
                  </p>
                  <p className="text-xs text-zinc-600">
                    Reach our studio directly and we will respond promptly.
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
