"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Download, Lock, Sparkles, ArrowUpRight } from "lucide-react";
import type { BrandsorFreeGift } from "@/lib/free-gifts-data";

export default function BrandsorGiftGateClient({ gift }: { gift: BrandsorFreeGift }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const triggerDownload = () => {
    const a = document.createElement("a");
    a.href = gift.downloadUrl;
    a.download = gift.downloadFilename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim()) {
      setError("Enter your email to unlock the instant download.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || "Brandsor Subscriber",
          email: email.trim(),
          source: `Free Gift (${gift.dmKeyword})`,
          message: `Downloaded ${gift.title} (${gift.downloadFilename}) from brandsor.xyz/free/${gift.slug}`,
          honeypot,
        }),
      });
      // Always unlock smoothly even if email delivery provider is not configured in preview
      if (res.status === 400 || res.status === 429) {
        const json = await res.json().catch(() => ({}));
        setError(json.error || "Please enter a valid email address.");
      } else {
        setUnlocked(true);
        triggerDownload();
      }
    } catch {
      setError("Network error—please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Preview Panel */}
      <div className="lg:col-span-7 apple-panel p-7 sm:p-9 space-y-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2A900]/15 border border-[#F2A900]/35 px-3 py-1 font-mono text-xs font-bold text-[#8A5A00]">
            <Sparkles className="w-3.5 h-3.5" />
            {gift.badge}
          </span>
          <span className="rounded-full bg-[#F5F5F7] border border-black/[0.08] px-3 py-1 font-mono text-xs font-semibold text-zinc-600">
            {gift.formatLabel} · {gift.readTime}
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#09090B] leading-tight">
            {gift.title}
          </h1>
          <p className="text-base text-zinc-600 leading-relaxed">{gift.shortDescription}</p>
        </div>

        <div className="pt-5 border-t border-black/[0.08] space-y-3">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500">
            Inside This Download
          </p>
          <ul className="space-y-3">
            {gift.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-[#09090B]">
                <CheckCircle2 className="w-5 h-5 text-[#D99600] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right Instant Email-Gated Download Panel */}
      <div className="lg:col-span-5 rounded-[28px] bg-[#09090B] text-white border border-white/12 p-7 sm:p-8 space-y-5">
        {unlocked ? (
          <div className="space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#F2A900]/20 text-[#F2A900] flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h2 className="font-display font-extrabold text-2xl text-white">
                Unlocked—Download Started!
              </h2>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Didn&apos;t save automatically? Tap the direct download button below.
              </p>
            </div>

            <a
              href={gift.downloadUrl}
              download={gift.downloadFilename}
              className="apple-btn-signal w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
            >
              <Download className="w-4 h-4" />
              Download {gift.downloadFilename}
            </a>

            <div className="pt-4 border-t border-white/12 flex flex-wrap gap-4 text-xs font-semibold">
              <Link
                href="/free-kit"
                className="inline-flex items-center gap-1 text-[#F2A900] hover:text-white"
              >
                Try Free Leak Grader &amp; 15 Hooks
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-zinc-300 hover:text-white"
              >
                Start a Project
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#F2A900]">
                <Lock className="w-3.5 h-3.5" />
                Instant On-Site Download
              </span>
              <h2 className="font-display font-extrabold text-2xl text-white">
                Get this kit free right now.
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Enter your email below and the file downloads immediately right here—zero spam.
              </p>
            </div>

            <input
              type="text"
              name="hp_bgift"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="space-y-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="First Name"
                className="w-full rounded-xl bg-black/50 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F2A900]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Best Email *"
                className="w-full rounded-xl bg-black/50 border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#F2A900]"
              />
            </div>

            {error && <p className="text-xs font-medium text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="apple-btn-signal w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold disabled:opacity-60"
            >
              <Download className="w-4 h-4" />
              {submitting ? "Unlocking..." : "Unlock & Download Free"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
