import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WorkFilterClient from "@/components/WorkFilterClient";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Case Studies & Work — Brandsor Agency",
  description:
    "Explore client builds and studio identity systems engineered by Brandsor for fashion, logistics, hospitality, and real estate brands.",
};

export default function WorkPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory dark:bg-ink text-ink dark:text-ivory">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12 sm:px-6 sm:py-16 space-y-10">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
            Portfolio &amp; Concepts
          </span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
            Built to command authority and move real buyers.
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            We separate shipped <strong className="text-ink dark:text-white">Client Projects</strong>{" "}
            from internal <strong className="text-ink dark:text-white">Studio Concepts</strong> so
            you always see honest proof alongside our visual capability.
          </p>
        </div>

        <WorkFilterClient />

        <div className="rounded-3xl bg-ink text-ivory border border-zinc-800 p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Want this level of clarity on your own brand?
            </h2>
            <p className="mt-1.5 text-sm text-zinc-300">
              Estimate your project scope in 60 seconds or send us your current URL.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/estimate"
              className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-ink px-6 py-3 text-sm font-bold transition-colors"
            >
              Scope Estimator
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700 hover:border-primary px-6 py-3 text-sm font-bold transition-colors"
            >
              Book Discovery Call
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
