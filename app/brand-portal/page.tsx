"use client";

import { useState } from "react";
import Link from "next/link";
import { Copy, Check, ArrowUpRight, ShieldCheck, CheckCircle2, XCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DEMO_BRAND_PORTALS } from "@/lib/agency-data";

export default function BrandPortalDemoPage() {
  const [selectedSlug, setSelectedSlug] = useState(DEMO_BRAND_PORTALS[0].slug);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const portal =
    DEMO_BRAND_PORTALS.find((p) => p.slug === selectedSlug) || DEMO_BRAND_PORTALS[0];

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory dark:bg-ink text-ink dark:text-ivory">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-10 sm:px-6 sm:py-16 space-y-10">
        {/* Top Explainer + Portal Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-zinc-200 dark:border-zinc-800 pb-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
              <ShieldCheck className="w-4 h-4" />
              Client Deliverable Showcase
            </span>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              The Live Brand Portal your team actually uses.
            </h1>
            <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              Every Brandsor identity build wraps with a permanent web portal like the interactive
              demos below. Share one link with printers, designers, and social managers so nobody
              guesses hex codes or stretches your logo again.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            {DEMO_BRAND_PORTALS.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => setSelectedSlug(item.slug)}
                className={`rounded-full px-4 py-2.5 font-mono text-xs font-bold transition-colors ${
                  selectedSlug === item.slug
                    ? "bg-ink dark:bg-primary text-ivory dark:text-ink"
                    : "border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-primary"
                }`}
              >
                {item.brandName}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Brand Portal Preview Frame */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 shadow-xl overflow-hidden">
          {/* Simulated Browser Bar */}
          <div className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="ml-2 font-mono text-xs text-zinc-500">
                brandsor.xyz/b/{portal.slug}
              </span>
            </div>
            <span className="rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 px-3 py-0.5 font-mono text-[11px] font-bold">
              {portal.updatedAt}
            </span>
          </div>

          <div className="p-5 sm:p-8 lg:p-10 space-y-10">
            {/* Brand Hero Banner */}
            <div
              className="rounded-3xl p-6 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
              style={{ backgroundColor: portal.heroBg, color: portal.heroInk }}
            >
              <div className="space-y-2 max-w-xl">
                <p
                  className="font-mono text-xs font-bold uppercase tracking-widest"
                  style={{ color: portal.heroAccent }}
                >
                  {portal.industry}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
                  {portal.brandName}
                </h2>
                <p className="text-base opacity-90">{portal.tagline}</p>
                <p className="pt-2 text-xs leading-relaxed opacity-75">{portal.summary}</p>
              </div>

              {/* Dual Mark Lockup Box */}
              <div className="flex items-center gap-3 shrink-0">
                <div className="rounded-2xl bg-black/35 border border-white/15 p-4 text-center">
                  <div
                    className="w-16 h-16 mx-auto"
                    dangerouslySetInnerHTML={{ __html: portal.markSvg }}
                  />
                  <span className="mt-2 block font-mono text-[10px] opacity-75">Dark Lockup</span>
                </div>
                <div className="rounded-2xl bg-white p-4 text-center text-ink">
                  <div
                    className="w-16 h-16 mx-auto"
                    dangerouslySetInnerHTML={{ __html: portal.markSvg }}
                  />
                  <span className="mt-2 block font-mono text-[10px] text-zinc-600">
                    Light Lockup
                  </span>
                </div>
              </div>
            </div>

            {/* Color System with 1-Click Copy */}
            <section className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xl font-extrabold">
                  01 · Approved Brand Colors
                </h3>
                <span className="font-mono text-xs text-zinc-500">Tap any card to copy Hex</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {portal.colors.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => handleCopyHex(c.hex)}
                    className="text-left rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-ivory dark:bg-ink/70 overflow-hidden hover:border-primary transition-colors"
                  >
                    <div className="h-20 w-full relative" style={{ backgroundColor: c.hex }}>
                      <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                        {copiedHex === c.hex ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-300" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            {c.hex}
                          </>
                        )}
                      </span>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-sm">{c.name}</span>
                        <span className="font-mono text-[10px] uppercase text-primary-dark dark:text-primary font-bold">
                          {c.role}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {c.usage}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Typography & Voice */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-ivory dark:bg-ink/60 p-6 space-y-4">
                <h3 className="font-display text-xl font-extrabold">02 · Typography Specimen</h3>
                <div className="space-y-1 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  <p>DISPLAY: {portal.fonts.display}</p>
                  <p>BODY: {portal.fonts.body}</p>
                  <p>LABELS: {portal.fonts.mono}</p>
                </div>
                <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800">
                  <p className="font-display text-2xl font-extrabold">
                    {portal.fonts.sampleHeadline}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {portal.fonts.sampleBody}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-ivory dark:bg-ink/60 p-6 space-y-4">
                <h3 className="font-display text-xl font-extrabold">03 · Voice &amp; Copy Rules</h3>
                <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                  {portal.voiceRules.map((rule) => (
                    <li key={rule} className="flex items-start gap-2.5">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Visual Do's and Don'ts */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-6">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  Do This
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-zinc-800 dark:text-zinc-200">
                  {portal.dos.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-red-200 dark:border-red-900/60 bg-red-50/50 dark:bg-red-950/20 p-6">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-400">
                  Avoid This
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-zinc-800 dark:text-zinc-200">
                  {portal.donts.map((d) => (
                    <li key={d} className="flex items-start gap-2.5">
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>

        {/* Final Strip */}
        <div className="rounded-3xl bg-ink text-ivory border border-zinc-800 p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Get your own Live Brand Portal included with your rebrand.
            </h2>
            <p className="mt-1.5 text-sm text-zinc-300">
              Available on every Brand Foundation Sprint and Full Brand + Website engagement.
            </p>
          </div>
          <Link
            href="/contact?service=Brand%20Foundation%20Sprint"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-ink px-7 py-3.5 text-sm font-bold shrink-0 transition-colors"
          >
            Start Your Identity Build
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
