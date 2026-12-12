"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Printer,
  RotateCcw,
  Send,
  Loader2,
  ArrowUpRight,
  AlertTriangle,
} from "lucide-react";
import { AUDIT_QUESTIONS, type AuditQuestion } from "@/lib/agency-data";

type AnswerValue = 10 | 5 | 0;

export default function AuditClient() {
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitState, setSubmitState] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [submitError, setSubmitError] = useState("");

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === AUDIT_QUESTIONS.length;

  const totalScore = useMemo(() => {
    return AUDIT_QUESTIONS.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0);
  }, [answers]);

  const categoryScores = useMemo(() => {
    const categories: AuditQuestion["category"][] = [
      "Clarity",
      "Visual Trust",
      "Mobile Speed",
      "SEO & Marketing",
      "Lead Capture",
    ];
    return categories.map((cat) => {
      const qs = AUDIT_QUESTIONS.filter((q) => q.category === cat);
      const earned = qs.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0);
      const max = qs.length * 10;
      const pct = max > 0 ? Math.round((earned / max) * 100) : 0;
      return { category: cat, earned, max, pct };
    });
  }, [answers]);

  const topFixes = useMemo(() => {
    return AUDIT_QUESTIONS.filter((q) => (answers[q.id] ?? 0) < 10)
      .sort((a, b) => (answers[a.id] ?? 0) - (answers[b.id] ?? 0))
      .slice(0, 3);
  }, [answers]);

  const scoreVerdict =
    totalScore >= 85
      ? {
          title: "Strong Buyer Trust Foundation",
          note: "Your visuals and conversion flow are ahead of most competitors. Focus on refining speed and case study depth.",
          color: "text-emerald-600 dark:text-emerald-400",
        }
      : totalScore >= 60
      ? {
          title: "Solid Potential — Quiet Leaks Costing Sales",
          note: "Buyers see promise, yet inconsistent visuals or unclear conversion steps are likely dropping warm prospects.",
          color: "text-primary-dark dark:text-primary",
        }
      : {
          title: "High Buyer Friction Detected",
          note: "First-time visitors are likely hesitating within 5 seconds. Fixing the 3 priority leaks below will immediately boost credibility.",
          color: "text-red-600 dark:text-red-400",
        };

  const handleRequestWalkthrough = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitState("loading");
    setSubmitError("");
    try {
      const fixList = topFixes.map((f, i) => `${i + 1}. [${f.category}] ${f.fixHint}`).join("\n");
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          source: "Brand Trust Audit",
          company: websiteUrl || undefined,
          auditScore: totalScore,
          honeypot,
          message: `Completed 2-Min Brand Trust Audit (${totalScore}/100).\nWebsite/Social URL: ${
            websiteUrl || "Not provided"
          }\n\nTop Priority Leaks:\n${fixList || "None — strong score"}`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg =
          (data?.error && typeof data.error === "object" && data.error.message) ||
          "Could not submit request";
        throw new Error(msg);
      }
      setSubmitState("sent");
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to submit");
      setSubmitState("error");
    }
  };

  return (
    <div className="space-y-8">
      {/* Progress Banner */}
      <div className="audit-progress rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500">
              Diagnostic Progress
            </span>
            <p className="font-display font-bold text-lg">
              {answeredCount} of {AUDIT_QUESTIONS.length} checks answered
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-ink dark:bg-primary text-ivory dark:text-ink px-4 py-1.5 font-mono text-xs font-bold">
              Live Score: {totalScore} / 100
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setSubmitState("idle");
                }}
                className="inline-flex items-center gap-1 rounded-full border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 font-mono text-xs font-bold hover:border-primary"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>
        <div className="mt-4 h-2.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${(answeredCount / AUDIT_QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* 10 Practical Questions */}
      <div className="space-y-4">
        {AUDIT_QUESTIONS.map((item, idx) => {
          const val = answers[item.id];
          return (
            <div
              key={item.id}
              className="audit-question rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-primary/15 text-primary-dark dark:text-primary px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider">
                  {String(idx + 1).padStart(2, "0")} · {item.category}
                </span>
              </div>

              <h2 className="mt-3 font-display font-bold text-base sm:text-lg leading-snug">
                {item.question}
              </h2>

              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {(
                  [
                    { label: "Yes", score: 10 },
                    { label: "Partially", score: 5 },
                    { label: "No", score: 0 },
                  ] as const
                ).map((opt) => {
                  const selected = val === opt.score;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [item.id]: opt.score }))
                      }
                      aria-pressed={selected}
                      className={`audit-answer rounded-2xl py-2.5 px-3 font-mono text-xs sm:text-sm font-bold border transition-all ${
                        selected
                          ? "bg-ink dark:bg-primary text-ivory dark:text-ink border-ink dark:border-primary shadow-sm"
                          : "border-zinc-300 dark:border-zinc-700 bg-ivory dark:bg-ink/50 text-zinc-700 dark:text-zinc-300 hover:border-primary"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Results Breakdown Panel */}
      <section className="audit-results rounded-3xl border-2 border-primary bg-white dark:bg-zinc-900/80 p-6 sm:p-8 shadow-lg space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-zinc-500">
              {allAnswered ? "Final Brand & Website Trust Score" : "Preliminary Score (Answer All 10 For Full Accuracy)"}
            </span>
            <h2 className={`mt-1 font-display text-2xl sm:text-3xl font-extrabold ${scoreVerdict.color}`}>
              {totalScore} / 100 — {scoreVerdict.title}
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300 max-w-2xl">
              {scoreVerdict.note}
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 px-4 py-2.5 font-mono text-xs font-bold hover:border-primary shrink-0"
          >
            <Printer className="w-4 h-4" />
            Save / Print Report
          </button>
        </div>

        {/* Category Bars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {categoryScores.map((cat) => (
            <div
              key={cat.category}
              className="rounded-2xl bg-ivory dark:bg-ink/70 border border-zinc-200 dark:border-zinc-800 p-4"
            >
              <div className="font-mono text-[11px] font-bold uppercase text-zinc-500">
                {cat.category}
              </div>
              <div className="mt-1 font-display text-xl font-extrabold">{cat.pct}%</div>
              <div className="mt-2 h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-primary transition-all"
                  style={{ width: `${cat.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Top 3 Priority Fixes */}
        {topFixes.length > 0 && (
          <div className="rounded-2xl bg-ink text-ivory p-5 sm:p-6 space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-primary">
              <AlertTriangle className="w-4 h-4" />
              Top {topFixes.length} Priority Fixes For Your Brand
            </div>
            <ul className="space-y-2.5 text-sm text-zinc-200">
              {topFixes.map((fix, i) => (
                <li key={fix.id} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-primary mt-0.5">
                    0{i + 1}
                  </span>
                  <div>
                    <strong className="text-white">{fix.category}: </strong>
                    {fix.fixHint}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Optional Personalized Tear-Down Request */}
        <div className="no-print border-t border-zinc-200 dark:border-zinc-800 pt-6">
          {submitState === "sent" ? (
            <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-5 flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
              <div>
                <h3 className="font-display font-bold text-base">Audit Notes Sent to Brandsor</h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                  We received your {totalScore}/100 score and link. Expect practical notes on your
                  top quick wins within 24 hours.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleRequestWalkthrough} className="space-y-4">
              <div>
                <h3 className="font-display font-bold text-lg">
                  Want a free human second look at your website or Instagram?
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Drop your link and email below — we will send 3 specific design &amp; conversion
                  notes tailored to your actual page.
                </p>
              </div>

              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-ivory dark:bg-ink px-4 py-3 text-sm outline-none focus:border-primary"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-ivory dark:bg-ink px-4 py-3 text-sm outline-none focus:border-primary"
                />
                <input
                  type="text"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  placeholder="Website or @handle (optional)"
                  className="rounded-xl border border-zinc-300 dark:border-zinc-700 bg-ivory dark:bg-ink px-4 py-3 text-sm outline-none focus:border-primary"
                />
              </div>

              {submitState === "error" && (
                <p className="text-sm text-red-500 font-medium">{submitError}</p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitState === "loading"}
                  className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-ink px-6 py-3 text-sm font-bold transition-colors disabled:opacity-60"
                >
                  {submitState === "loading" ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  Request Free Human Teardown
                </button>
                <Link
                  href="/estimate"
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 dark:border-zinc-700 px-5 py-3 text-sm font-bold hover:border-primary transition-colors"
                >
                  Estimate Rebrand Scope
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
