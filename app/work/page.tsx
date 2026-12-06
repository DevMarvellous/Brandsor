import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WorkFilterClient from "@/components/WorkFilterClient";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "What We Build & Studio Concepts — Brandsor Global Digital Agency",
  description:
    "Honest capability blueprints and studio design concepts by Brandsor across web development, digital marketing funnels, SEO/GEO, and brand identity.",
};

export default function WorkPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory dark:bg-ink text-ink dark:text-ivory">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12 sm:px-6 sm:py-16 space-y-10">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
            Capabilities &amp; Studio Concepts
          </span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
            Honest blueprints of what we design, build &amp; grow.
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            We do not invent fake enterprise logos or fabricated testimonials. Below are transparent{" "}
            <strong className="text-ink dark:text-white">Core Service Blueprints</strong> and{" "}
            <strong className="text-ink dark:text-white">Studio Concepts</strong> showing our exact
            standard of execution — while we onboard our founding agency clients.
          </p>
        </div>

        <WorkFilterClient />

        <div className="rounded-3xl bg-ink text-ivory border border-zinc-800 p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
              Founding Client Program
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold">
              Want to become one of Brandsor&apos;s featured founding clients?
            </h2>
            <p className="mt-1.5 text-sm text-zinc-300 max-w-xl">
              We are partnering with select businesses globally on custom websites, digital
              marketing, and brand overhauls with flexible founding-partner terms.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/estimate"
              className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-black px-6 py-3 text-sm font-bold transition-colors"
            >
              Scope Planner
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700 hover:border-primary px-6 py-3 text-sm font-bold transition-colors"
            >
              Apply as Founding Client
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
