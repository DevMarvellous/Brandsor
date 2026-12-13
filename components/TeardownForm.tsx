"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  AlertCircle,
  PlayCircle,
  RotateCcw,
} from "lucide-react";

const GOAL_OPTIONS = [
  "Convert More Visitors",
  "Fix Paid Ads & Funnel",
  "Elevate Brand & UI",
  "Speed, SEO & AI Search",
  "Launch Something New",
] as const;

type GoalOption = (typeof GOAL_OPTIONS)[number];

interface FormErrors {
  name?: string;
  email?: string;
  url?: string;
}

function normalizeUrlInput(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export default function TeardownForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [url, setUrl] = useState("");
  const [goal, setGoal] = useState<GoalOption>("Convert More Visitors");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid work email address.";
    }
    if (!url.trim() || url.trim().length < 4 || !url.trim().includes(".")) {
      next.url = "Please enter a website, landing page, or social/ad URL.";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setServerError(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const cleanUrl = normalizeUrlInput(url);
    const composedMessage = [
      `Target URL: ${cleanUrl}`,
      `Biggest Goal: ${goal}`,
      notes.trim() ? `Additional Context: ${notes.trim()}` : "Additional Context: None provided",
    ].join("\n");

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: cleanUrl.slice(0, 120),
          service: goal,
          source: "Free 3-Min Video Teardown",
          message: composedMessage,
          honeypot,
        }),
      });

      const payload = (await res.json().catch(() => null)) as
        | { success?: boolean; error?: string; message?: string }
        | null;

      if (!res.ok || !payload?.success) {
        setServerError(
          payload?.message ||
            "We could not submit your teardown request right now. Please try again or email hello@brandsor.xyz."
        );
        return;
      }

      setSubmittedUrl(cleanUrl);
    } catch {
      setServerError(
        "Network error while sending your request. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setSubmittedUrl(null);
    setName("");
    setEmail("");
    setUrl("");
    setNotes("");
    setGoal("Convert More Visitors");
    setErrors({});
    setServerError(null);
  }

  if (submittedUrl) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[24px] bg-alabaster border border-black/[0.08] p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-start gap-3.5">
          <span className="w-11 h-11 rounded-2xl bg-obsidian text-signal flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </span>
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-ink">
              Teardown Queued
            </p>
            <h3 className="font-display font-extrabold text-2xl tracking-tight text-obsidian">
              Your 3-minute video is on our pod&apos;s board.
            </h3>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-zinc-700">
          Our Designer, Marketer, and Lead Engineer will review{" "}
          <span className="font-mono text-xs font-semibold text-obsidian break-all">
            {submittedUrl}
          </span>{" "}
          and send a private video link straight to{" "}
          <span className="font-semibold text-obsidian">{email}</span> within 48 business hours.
        </p>

        <div className="rounded-2xl bg-white border border-black/[0.08] p-4 space-y-2.5 text-xs text-zinc-600">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-obsidian">
            What Happens Next
          </p>
          <p>1. All three leads audit your visual trust, offer funnel, and mobile speed.</p>
          <p>2. We record one focused 3-minute walkthrough with concrete next steps.</p>
          <p>3. You keep the video with zero obligation or sales pressure.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/work"
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-full bg-obsidian hover:bg-zinc-800 text-white px-5 py-2.5 text-sm font-bold transition-colors"
          >
            Explore Studio Concepts
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-full border border-black/15 hover:border-black/35 bg-white text-obsidian px-4 py-2.5 text-xs font-semibold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Submit another URL
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Silent honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="teardown-company-website">Leave blank</label>
        <input
          id="teardown-company-website"
          name="honeypot"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="space-y-1.5 pb-2 border-b border-black/[0.08]">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-ink">
          Request Your Video · Takes 30 Seconds
        </p>
        <h2 className="font-display font-bold text-2xl tracking-tight text-obsidian">
          Where should we send your teardown?
        </h2>
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Name + Work Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="teardown-name"
            className="block text-xs font-semibold uppercase tracking-wider text-zinc-700"
          >
            Your Name <span className="text-amber-ink">*</span>
          </label>
          <input
            id="teardown-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Alex Morgan"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "teardown-name-error" : undefined}
            className={`w-full min-h-[46px] rounded-xl border bg-alabaster/70 px-3.5 py-2.5 text-sm text-obsidian placeholder:text-zinc-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:border-obsidian ${
              errors.name ? "border-red-500" : "border-black/15 hover:border-black/30"
            }`}
          />
          {errors.name && (
            <p id="teardown-name-error" className="text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="teardown-email"
            className="block text-xs font-semibold uppercase tracking-wider text-zinc-700"
          >
            Work Email <span className="text-amber-ink">*</span>
          </label>
          <input
            id="teardown-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="alex@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "teardown-email-error" : undefined}
            className={`w-full min-h-[46px] rounded-xl border bg-alabaster/70 px-3.5 py-2.5 text-sm text-obsidian placeholder:text-zinc-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:border-obsidian ${
              errors.email ? "border-red-500" : "border-black/15 hover:border-black/30"
            }`}
          />
          {errors.email && (
            <p id="teardown-email-error" className="text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Website or Social/Ad URL */}
      <div className="space-y-1.5">
        <label
          htmlFor="teardown-url"
          className="block text-xs font-semibold uppercase tracking-wider text-zinc-700"
        >
          Website, Landing Page, or Social/Ad URL <span className="text-amber-ink">*</span>
        </label>
        <input
          id="teardown-url"
          name="url"
          type="url"
          inputMode="url"
          required
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            if (errors.url) setErrors((prev) => ({ ...prev, url: undefined }));
          }}
          placeholder="https://yourcompany.com"
          aria-invalid={Boolean(errors.url)}
          aria-describedby={errors.url ? "teardown-url-error" : "teardown-url-hint"}
          className={`w-full min-h-[46px] rounded-xl border bg-alabaster/70 px-3.5 py-2.5 text-sm text-obsidian placeholder:text-zinc-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:border-obsidian ${
            errors.url ? "border-red-500" : "border-black/15 hover:border-black/30"
          }`}
        />
        {errors.url ? (
          <p id="teardown-url-error" className="text-xs text-red-600">
            {errors.url}
          </p>
        ) : (
          <p id="teardown-url-hint" className="text-xs text-zinc-500">
            Homepage, campaign lander, Instagram/LinkedIn profile, or active ad library link.
          </p>
        )}
      </div>

      {/* Biggest Goal Selector Pills */}
      <fieldset className="space-y-2.5">
        <legend className="text-xs font-semibold uppercase tracking-wider text-zinc-700">
          Biggest Goal Right Now
        </legend>
        <div className="flex flex-wrap gap-2">
          {GOAL_OPTIONS.map((option) => {
            const selected = goal === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => setGoal(option)}
                className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-1 ${
                  selected
                    ? "bg-obsidian text-white border-obsidian shadow-studio-sm"
                    : "bg-alabaster text-zinc-700 border-black/15 hover:border-obsidian hover:text-obsidian"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Optional Note */}
      <div className="space-y-1.5">
        <label
          htmlFor="teardown-notes"
          className="block text-xs font-semibold uppercase tracking-wider text-zinc-700"
        >
          Specific Context <span className="font-normal normal-case text-zinc-500">(Optional)</span>
        </label>
        <textarea
          id="teardown-notes"
          name="notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Running Meta ads to a landing page? Launching a new offer? Tell us where to focus."
          className="w-full rounded-xl border border-black/15 hover:border-black/30 bg-alabaster/70 px-3.5 py-2.5 text-sm text-obsidian placeholder:text-zinc-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:border-obsidian resize-y"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover disabled:opacity-65 disabled:cursor-not-allowed text-obsidian px-6 py-3.5 text-sm font-bold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian focus-visible:ring-offset-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending to the Pod...
          </>
        ) : (
          <>
            <PlayCircle className="w-4 h-4" />
            Send My Free 3-Min Video Teardown
            <ArrowUpRight className="w-4 h-4" />
          </>
        )}
      </button>

      <p className="text-[11px] text-center text-zinc-500 leading-relaxed">
        Recorded privately by our 3-person pod · Delivered within 48 business hours · Zero spam.
      </p>
    </form>
  );
}
