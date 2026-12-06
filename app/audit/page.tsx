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
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
            Free Interactive Tool
          </span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
            2-Minute Brand &amp; Website Trust Audit
          </h1>
          <p className="mt-3 text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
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
