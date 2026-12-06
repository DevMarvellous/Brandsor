"use client";

import { useState, useMemo } from "react";
import { Check, Send, Loader2, CheckCircle2, MessageSquare } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ESTIMATOR_ADDONS,
  ESTIMATOR_BASE_OPTIONS,
  ESTIMATOR_TIMELINES,
} from "@/lib/agency-data";

export default function EstimatePage() {
  const [baseId, setBaseId] = useState<string>(ESTIMATOR_BASE_OPTIONS[2].id);
  const [addonIds, setAddonIds] = useState<string[]>([]);
  const [timelineId, setTimelineId] = useState<string>(ESTIMATOR_TIMELINES[0].id);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  const toggleAddon = (id: string) => {
    setAddonIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const calculation = useMemo(() => {
    const base =
      ESTIMATOR_BASE_OPTIONS.find((b) => b.id === baseId) || ESTIMATOR_BASE_OPTIONS[0];
    const selectedAddons = ESTIMATOR_ADDONS.filter((a) => addonIds.includes(a.id));
    const pace = ESTIMATOR_TIMELINES.find((t) => t.id === timelineId) || ESTIMATOR_TIMELINES[0];

    const addonMin = selectedAddons.reduce((s, a) => s + a.addUsd, 0);
    const addonWeeks = selectedAddons.reduce((s, a) => s + a.addWeeks, 0);

    const minUsd = Math.round(((base.minUsd + addonMin) * pace.multiplier) / 50) * 50;
    const maxUsd = Math.round(((base.maxUsd + addonMin) * pace.multiplier) / 50) * 50;
    const weeks = Math.max(2, base.weeks + addonWeeks + pace.weekDelta);

    const minNgnM = ((minUsd * 1500) / 1_000_000).toFixed(1);
    const maxNgnM = ((maxUsd * 1500) / 1_000_000).toFixed(1);

    const scopeText = [
      `Engagement: ${base.name}`,
      `Add-ons: ${selectedAddons.length > 0 ? selectedAddons.map((a) => a.label).join(", ") : "None"}`,
      `Timeline Pace: ${pace.label}`,
      `Estimated Investment: $${minUsd.toLocaleString()} – $${maxUsd.toLocaleString()} (~₦${minNgnM}M – ₦${maxNgnM}M)`,
      `Estimated Turnaround: ~${weeks} weeks`,
    ].join("\n");

    return { base, selectedAddons, pace, minUsd, maxUsd, weeks, minNgnM, maxNgnM, scopeText };
  }, [baseId, addonIds, timelineId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorText("");

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          whatsapp,
          source: "Scope Estimator",
          service: calculation.base.name,
          budget: `$${calculation.minUsd.toLocaleString()} - $${calculation.maxUsd.toLocaleString()}`,
          message: `${calculation.scopeText}\n\nNotes:\n${notes || "Requesting formal kickoff proposal."}`,
          honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error?.message || "Failed to send scope estimate.");
      }
      setStatus("sent");
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : "Error sending estimate");
      setStatus("error");
    }
  };

  const whatsappHref = `https://wa.me/2349030891731?text=${encodeURIComponent(
    `Hi Brandsor, I just ran the Scope Estimator:\n${calculation.scopeText}\n\nLet's discuss exact fit.`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-ivory dark:bg-ink text-ink dark:text-ivory">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-10 sm:px-6 sm:py-16 space-y-10">
        <div className="max-w-3xl">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
            Interactive Scope &amp; Budget Planner
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Estimate your timeline &amp; investment in 60 seconds.
          </h1>
          <p className="mt-3 text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            Select your core need and optional deliverables below for an honest starting range
            before hopping on a call.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Configurator */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Core Package */}
            <section className="space-y-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                01 · What Are We Building?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ESTIMATOR_BASE_OPTIONS.map((opt) => {
                  const selected = baseId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setBaseId(opt.id)}
                      className={`text-left rounded-2xl p-5 border transition-all ${
                        selected
                          ? "border-2 border-primary bg-ink text-ivory shadow-md"
                          : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-primary"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-display font-bold text-base">{opt.name}</span>
                        {selected && (
                          <span className="w-5 h-5 shrink-0 rounded-full bg-primary text-ink flex items-center justify-center">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                      <p
                        className={`mt-2 text-xs leading-relaxed ${
                          selected ? "text-zinc-300" : "text-zinc-600 dark:text-zinc-400"
                        }`}
                      >
                        {opt.desc}
                      </p>
                      <div className="mt-3 font-mono text-xs font-bold text-primary">
                        From ${opt.minUsd.toLocaleString()}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 2: Add-ons */}
            <section className="space-y-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                02 · Optional Scope Upgrades
              </h2>
              <div className="space-y-2.5">
                {ESTIMATOR_ADDONS.map((addon) => {
                  const checked = addonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`w-full text-left rounded-2xl p-4 border flex items-center justify-between gap-4 transition-all ${
                        checked
                          ? "border-primary bg-primary/10 dark:bg-primary/15"
                          : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-primary"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-5 h-5 shrink-0 rounded-md border flex items-center justify-center ${
                            checked
                              ? "bg-primary border-primary text-ink"
                              : "border-zinc-400 dark:border-zinc-600"
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5" />}
                        </span>
                        <span className="text-sm font-semibold">{addon.label}</span>
                      </div>
                      <span className="font-mono text-xs font-bold shrink-0 text-primary-dark dark:text-primary">
                        +${addon.addUsd}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 3: Pace */}
            <section className="space-y-3">
              <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                03 · Delivery Pace
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ESTIMATOR_TIMELINES.map((pace) => {
                  const active = timelineId === pace.id;
                  return (
                    <button
                      key={pace.id}
                      type="button"
                      onClick={() => setTimelineId(pace.id)}
                      className={`rounded-2xl p-4 border text-left transition-all ${
                        active
                          ? "border-2 border-primary bg-ink text-ivory"
                          : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-primary"
                      }`}
                    >
                      <div className="font-display font-bold text-sm">{pace.label}</div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Live Summary & Lock-in Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl bg-ink text-ivory border border-zinc-800 p-6 sm:p-7 space-y-6 shadow-xl">
            <div className="border-b border-zinc-800 pb-5">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                Estimated Project Range
              </span>
              <div className="mt-2 font-display text-3xl sm:text-4xl font-black text-white">
                ${calculation.minUsd.toLocaleString()} – ${calculation.maxUsd.toLocaleString()}
              </div>
              <div className="mt-1 font-mono text-xs text-zinc-400">
                Approx. ₦{calculation.minNgnM}M – ₦{calculation.maxNgnM}M · Est.{" "}
                <strong className="text-primary">{calculation.weeks} weeks</strong> turnaround
              </div>
            </div>

            <div className="space-y-2 text-xs text-zinc-300">
              <div className="font-mono font-bold uppercase tracking-wider text-zinc-400">
                Included In Estimate
              </div>
              <p className="font-semibold text-white">• {calculation.base.name}</p>
              {calculation.selectedAddons.map((a) => (
                <p key={a.id}>• {a.label}</p>
              ))}
              <p>• Dedicated Live Client Brand Portal handoff</p>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-zinc-700 hover:border-primary px-5 py-3 text-xs font-bold transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-primary" />
              Send This Scope Directly on WhatsApp
            </a>

            {status === "sent" ? (
              <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <p className="font-display font-bold text-base text-white">Scope Brief Received</p>
                <p className="text-xs text-zinc-300">
                  We have logged your selections and will reply within 24 hours with a concrete
                  roadmap.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 pt-4 border-t border-zinc-800">
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Send This Scope For A Formal Quote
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
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  className="w-full rounded-xl border border-zinc-700 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-primary"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work Email *"
                  className="w-full rounded-xl border border-zinc-700 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-primary"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Brand / Company"
                    className="w-full rounded-xl border border-zinc-700 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-primary"
                  />
                  <input
                    type="text"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="WhatsApp (optional)"
                    className="w-full rounded-xl border border-zinc-700 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-primary"
                  />
                </div>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Anything else we should know?"
                  className="w-full rounded-xl border border-zinc-700 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-primary resize-none"
                />

                {status === "error" && (
                  <p className="text-xs font-semibold text-red-400">{errorText}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-ink px-6 py-3.5 text-sm font-bold transition-colors disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  {status === "loading" ? "Sending Scope..." : "Request Fixed Proposal"}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
