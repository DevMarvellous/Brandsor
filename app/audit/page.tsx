import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuditClient from "@/components/AuditClient";

export const metadata: Metadata = {
  title: "Free 2-Minute Brand & Website Trust Audit — Brandsor",
  description:
    "Score your website clarity, visual consistency, mobile experience, proof, and lead capture out of 100 in 2 minutes.",
};

export default function AuditPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory dark:bg-ink text-ink dark:text-ivory">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-12 sm:px-6 sm:py-16 space-y-10">
        <div className="page-hero-copy max-w-3xl">
          <span className="page-kicker">
            Free Interactive Tool
          </span>
          <h1 className="page-title mt-4 font-display font-extrabold tracking-tight">
            2-Minute Brand &amp; Website Trust Audit
          </h1>
          <p className="page-intro mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
            Find out in 10 quick questions why cold visitors hesitate — and the exact 3 visual or
            copy upgrades to fix first.
          </p>
        </div>

        <AuditClient />
      </main>
      <Footer />
    </div>
  );
}
