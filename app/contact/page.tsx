"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Send,
  Loader2,
  CheckCircle2,
  MessageSquare,
  Clock,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SOCIAL_LINKS } from "@/components/SocialIcons";

const SERVICE_OPTIONS = [
  "Web Development & Conversion Sites",
  "Digital Marketing, Paid Ads & SEO / GEO",
  "Brand Identity, UI/UX & Creative Design",
  "Full Website + Marketing Growth Package",
  "Not sure yet — tell me what fits",
];

const BUDGET_OPTIONS = [
  "Early-Stage / Lean Startup Budget",
  "Growing Business Budget",
  "Full Scale Website + Marketing Campaign",
  "Monthly Marketing / Creative Retainer",
  "Prefer to discuss budget on a quick call",
];

function ContactFormClient() {
  const searchParams = useSearchParams();
  const initialService = searchParams?.get("service") || SERVICE_OPTIONS[0];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [service, setService] = useState(initialService);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  useEffect(() => {
    const param = searchParams?.get("service");
    if (param) setService(param);
  }, [searchParams]);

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
          service,
          budget,
          source: "Contact Brief",
          message,
          honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg =
          (data?.error && typeof data.error === "object" && data.error.message) ||
          "Failed to submit brief";
        throw new Error(msg);
      }

      setStatus("success");
      setName("");
      setEmail("");
      setCompany("");
      setWhatsapp("");
      setMessage("");
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : "Error sending inquiry");
      setStatus("error");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Qualification Form */}
      <div className="lg:col-span-7">
        {status === "success" ? (
          <div className="rounded-3xl border border-emerald-200 dark:border-emerald-900 bg-white dark:bg-zinc-900 p-8 sm:p-10 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              Project Brief Received
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 max-w-md mx-auto">
              Thank you. We have logged your brief securely and will reply within 24 hours with
              honest feedback and next steps.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="rounded-full border border-zinc-300 dark:border-zinc-700 px-5 py-2.5 text-xs font-bold hover:border-primary"
              >
                Send Another Inquiry
              </button>
              <a
                href="https://wa.me/2349030891731"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-primary text-ink px-5 py-2.5 text-xs font-bold"
              >
                Ping Us on WhatsApp Now
              </a>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-6 sm:p-8 shadow-sm space-y-5"
          >
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tunde Adeyemi"
                  className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-ivory dark:bg-ink px-4 py-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tunde@company.com"
                  className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-ivory dark:bg-ink px-4 py-3 text-sm outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  Company / Brand Name
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme Logistics"
                  className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-ivory dark:bg-ink px-4 py-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  WhatsApp Number
                </label>
                <input
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="+234 800 000 0000"
                  className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-ivory dark:bg-ink px-4 py-3 text-sm outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  Primary Need
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-ivory dark:bg-ink px-4 py-3 text-sm outline-none focus:border-primary"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                  {!SERVICE_OPTIONS.includes(service) && (
                    <option value={service}>{service}</option>
                  )}
                </select>
              </div>

              <div>
                <label className="block font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  Project Stage / Budget Comfort
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-ivory dark:bg-ink px-4 py-3 text-sm outline-none focus:border-primary"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                Tell Us About The Business &amp; Current Website / Social Link *
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What does your company sell, what feels broken right now, and when are you hoping to launch?"
                className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-ivory dark:bg-ink px-4 py-3 text-sm outline-none focus:border-primary resize-none"
              />
            </div>

            {status === "error" && (
              <p className="text-sm font-semibold text-red-500">{errorText}</p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-ink px-6 py-4 text-sm font-bold transition-colors disabled:opacity-60"
            >
              {status === "loading" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              {status === "loading" ? "Submitting Brief..." : "Submit Project Brief"}
            </button>
          </form>
        )}
      </div>

      {/* Right Direct Channels & Trust Notes */}
      <div className="lg:col-span-5 space-y-5">
        <div className="rounded-3xl bg-ink text-ivory border border-zinc-800 p-6 space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-primary">
            <Clock className="w-4 h-4" />
            Direct Fast Response
          </div>
          <h2 className="font-display text-2xl font-extrabold">Prefer WhatsApp?</h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            Send your current website or Instagram link directly and tell us what you want upgraded.
          </p>
          <a
            href="https://wa.me/2349030891731?text=Hi%20Brandsor%2C%20I%27d%20like%20to%20discuss%20upgrading%20our%20brand%20and%20website."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-dark text-ink px-5 py-3 text-sm font-bold transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
            Message on WhatsApp (+234 903 089 1731)
          </a>
        </div>

        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-zinc-500">
            <ShieldCheck className="w-4 h-4 text-primary" />
            Not Ready To Talk Scope Yet?
          </div>
          <div className="space-y-2.5 pt-1">
            <Link
              href="/audit"
              className="flex items-center justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5 text-sm font-semibold hover:border-primary transition-colors"
            >
              <span>Run Free 2-Min Trust Audit</span>
              <ArrowUpRight className="w-4 h-4 text-primary" />
            </Link>
            <Link
              href="/estimate"
              className="flex items-center justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 p-3.5 text-sm font-semibold hover:border-primary transition-colors"
            >
              <span>Calculate Scope &amp; Budget</span>
              <ArrowUpRight className="w-4 h-4 text-primary" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {SOCIAL_LINKS.map(({ label, handle, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-3.5 flex items-center gap-3 hover:border-primary transition-colors min-w-0"
            >
              <Icon className="w-4 h-4 shrink-0 text-primary" />
              <div className="min-w-0">
                <div className="font-bold text-xs">{label}</div>
                <div className="text-[11px] text-zinc-500 truncate">{handle}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory dark:bg-ink text-ink dark:text-ivory">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-10 sm:px-6 sm:py-16 space-y-10">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">
            Start A Conversation
          </span>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Tell us what we are building together.
          </h1>
          <p className="mt-3 text-base sm:text-lg text-zinc-600 dark:text-zinc-300">
            Share a bit about your business and what feels weak right now. You will hear directly
            from us within 24 hours.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 text-sm text-zinc-500">
              Loading project brief form...
            </div>
          }
        >
          <ContactFormClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
