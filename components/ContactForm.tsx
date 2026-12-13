"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Send,
  RotateCcw,
} from "lucide-react";

const SCOPE_OPTIONS = [
  "Web Development",
  "Brand & UI/UX Design",
  "Digital Marketing & Ads",
  "SEO / AI Search",
  "Full 3-Person Pod",
] as const;

type ScopeOption = (typeof SCOPE_OPTIONS)[number];

const TIMELINE_OPTIONS = [
  "ASAP / 2-4 Weeks",
  "1-2 Months",
  "Exploring",
] as const;

type TimelineOption = (typeof TIMELINE_OPTIONS)[number];

const SPRINT_PRESETS: Record<string, ScopeOption[]> = {
  "brand-website": ["Brand & UI/UX Design", "Web Development"],
  "paid-ads-engine": ["Digital Marketing & Ads", "Web Development"],
  "full-growth-pod": ["Full 3-Person Pod"],
};

interface FormErrors {
  scopes?: string;
  name?: string;
  email?: string;
  message?: string;
}

function normalizeOptionalUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export default function ContactForm() {
  const [selectedScopes, setSelectedScopes] = useState<ScopeOption[]>(["Web Development"]);
  const [timeline, setTimeline] = useState<TimelineOption>("ASAP / 2-4 Weeks");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [brief, setBrief] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Sync optional ?sprint= preset from Homepage sprint CTAs while keeping /contact statically rendered
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sprintKey = params.get("sprint");
    if (sprintKey && SPRINT_PRESETS[sprintKey]) {
      setSelectedScopes(SPRINT_PRESETS[sprintKey]);
    }
  }, []);

  function toggleScope(scope: ScopeOption) {
    setSelectedScopes((prev) => {
      if (prev.includes(scope)) {
        return prev.filter((item) => item !== scope);
      }
      return [...prev, scope];
    });
    if (errors.scopes) {
      setErrors((prev) => ({ ...prev, scopes: undefined }));
    }
  }

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (selectedScopes.length === 0) {
      next.scopes = "Select at least one area you would like help with.";
    }
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid work email address.";
    }
    if (!brief.trim() || brief.trim().length < 10) {
      next.message = "Share a couple of sentences about your goals so our pod can respond usefully.";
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

    const cleanUrl = normalizeOptionalUrl(websiteUrl);
    const scopeSummary = selectedScopes.join(", ").slice(0, 120);
    const composedMessage = [
      `Selected Scope: ${selectedScopes.join(", ")}`,
      `Target Timeline: ${timeline}`,
      cleanUrl ? `Website / Social URL: ${cleanUrl}` : "Website / Social URL: Not provided",
      "",
      brief.trim(),
    ].join("\n");

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim() || undefined,
          service: scopeSummary,
          budget: `Timeline: ${timeline}`,
          source: "Start a Project Brief",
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
            "We could not deliver your project brief right now. Please try again or email hello@brandsor.xyz directly."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setServerError(
        "Network error while sending your brief. Please check your connection or email hello@brandsor.xyz."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setSubmitted(false);
    setSelectedScopes(["Web Development"]);
    setTimeline("ASAP / 2-4 Weeks");
    setName("");
    setEmail("");
    setCompany("");
    setWebsiteUrl("");
    setBrief("");
    setErrors({});
    setServerError(null);
  }

  if (submitted) {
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
              Brief Received
            </p>
            <h2 className="font-display font-extrabold text-2xl tracking-tight text-obsidian">
              Thank you, {name.trim().split(" ")[0]}. Our pod has your brief.
            </h2>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-zinc-700">
          Our Designer, Marketer, and Lead Engineer will review your scope (
          <span className="font-semibold text-obsidian">{selectedScopes.join(", ")}</span>) and
          reply to <span className="font-semibold text-obsidian">{email}</span> within 24 business
          hours with concrete next steps and a clear sprint plan.
        </p>

        <div className="rounded-2xl bg-white border border-black/[0.08] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Timeline Selected
            </p>
            <p className="mt-1 font-semibold text-obsidian">{timeline}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Response Guarantee
            </p>
            <p className="mt-1 font-semibold text-obsidian">Within 24 business hours</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/work"
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-full bg-obsidian hover:bg-zinc-800 text-white px-5 py-2.5 text-sm font-bold transition-colors"
          >
            Browse Selected Craft
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] inline-flex items-center gap-1.5 rounded-full border border-black/15 hover:border-black/35 bg-white text-obsidian px-4 py-2.5 text-xs font-semibold transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Send another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Silent honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-office-ext">Leave blank</label>
        <input
          id="contact-office-ext"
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
          60-Second Interactive Brief
        </p>
        <h2 className="font-display font-bold text-2xl tracking-tight text-obsidian">
          Select your scope and share the essentials.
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

      {/* 1. Multi-Select Scope Pills */}
      <fieldset className="space-y-2.5">
        <legend className="text-xs font-semibold uppercase tracking-wider text-zinc-700">
          What do you need built or improved? <span className="text-amber-ink">*</span>{" "}
          <span className="font-normal normal-case text-zinc-500">(Select all that apply)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {SCOPE_OPTIONS.map((scope) => {
            const active = selectedScopes.includes(scope);
            return (
              <button
                key={scope}
                type="button"
                aria-pressed={active}
                onClick={() => toggleScope(scope)}
                className={`min-h-[44px] inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-1 ${
                  active
                    ? "bg-obsidian text-white border-obsidian shadow-studio-sm"
                    : "bg-alabaster text-zinc-700 border-black/15 hover:border-obsidian hover:text-obsidian"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                    active
                      ? "bg-signal border-signal text-obsidian"
                      : "border-black/20 bg-white text-transparent"
                  }`}
                >
                  <Check className="w-2.5 h-2.5" />
                </span>
                {scope}
              </button>
            );
          })}
        </div>
        {errors.scopes && <p className="text-xs text-red-600">{errors.scopes}</p>}
      </fieldset>

      {/* 2. Target Timeline Single-Select Pills */}
      <fieldset className="space-y-2.5">
        <legend className="text-xs font-semibold uppercase tracking-wider text-zinc-700">
          Target Timeline
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {TIMELINE_OPTIONS.map((option) => {
            const active = timeline === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => setTimeline(option)}
                className={`min-h-[44px] rounded-xl px-4 py-2.5 text-xs font-semibold border text-center transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-1 ${
                  active
                    ? "bg-obsidian text-signal border-obsidian shadow-studio-sm"
                    : "bg-alabaster text-zinc-700 border-black/15 hover:border-obsidian hover:text-obsidian"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* 3. Name + Work Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wider text-zinc-700"
          >
            Your Name <span className="text-amber-ink">*</span>
          </label>
          <input
            id="contact-name"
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
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`w-full min-h-[46px] rounded-xl border bg-alabaster/70 px-3.5 py-2.5 text-sm text-obsidian placeholder:text-zinc-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:border-obsidian ${
              errors.name ? "border-red-500" : "border-black/15 hover:border-black/30"
            }`}
          />
          {errors.name && (
            <p id="contact-name-error" className="text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-zinc-700"
          >
            Work Email <span className="text-amber-ink">*</span>
          </label>
          <input
            id="contact-email"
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
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`w-full min-h-[46px] rounded-xl border bg-alabaster/70 px-3.5 py-2.5 text-sm text-obsidian placeholder:text-zinc-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:border-obsidian ${
              errors.email ? "border-red-500" : "border-black/15 hover:border-black/30"
            }`}
          />
          {errors.email && (
            <p id="contact-email-error" className="text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* 4. Company + Website URL */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-company"
            className="block text-xs font-semibold uppercase tracking-wider text-zinc-700"
          >
            Company / Brand{" "}
            <span className="font-normal normal-case text-zinc-500">(Optional)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Northstar Labs"
            className="w-full min-h-[46px] rounded-xl border border-black/15 hover:border-black/30 bg-alabaster/70 px-3.5 py-2.5 text-sm text-obsidian placeholder:text-zinc-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:border-obsidian"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-url"
            className="block text-xs font-semibold uppercase tracking-wider text-zinc-700"
          >
            Website or Social URL{" "}
            <span className="font-normal normal-case text-zinc-500">(Optional)</span>
          </label>
          <input
            id="contact-url"
            name="websiteUrl"
            type="url"
            inputMode="url"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            placeholder="https://yourcompany.com"
            className="w-full min-h-[46px] rounded-xl border border-black/15 hover:border-black/30 bg-alabaster/70 px-3.5 py-2.5 text-sm text-obsidian placeholder:text-zinc-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:border-obsidian"
          />
        </div>
      </div>

      {/* 5. Message / Project Brief */}
      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-zinc-700"
        >
          Project Brief &amp; Goals <span className="text-amber-ink">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={brief}
          onChange={(e) => {
            setBrief(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder="Tell us what you are launching or fixing, your target customers, and what a strong result looks like."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`w-full rounded-xl border bg-alabaster/70 px-3.5 py-3 text-sm text-obsidian placeholder:text-zinc-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:border-obsidian resize-y ${
            errors.message ? "border-red-500" : "border-black/15 hover:border-black/30"
          }`}
        />
        {errors.message && (
          <p id="contact-message-error" className="text-xs text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit CTA */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover disabled:opacity-65 disabled:cursor-not-allowed text-obsidian px-6 py-3.5 text-sm font-bold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian focus-visible:ring-offset-2"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending Project Brief...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Send Project Brief to the Pod
            <ArrowUpRight className="w-4 h-4" />
          </>
        )}
      </button>

      <p className="text-[11px] text-center text-zinc-500 leading-relaxed">
        Direct reply from our senior pod within 24 business hours · Fixed-scope sprint proposals.
      </p>
    </form>
  );
}
