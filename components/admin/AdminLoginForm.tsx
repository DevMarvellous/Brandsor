"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import BrandMark from "@/components/BrandMark";

export default function AdminLoginForm({ isConfigured }: { isConfigured: boolean }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!password.trim()) {
      setError("Enter the Brandsor admin password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const payload = (await res.json().catch(() => null)) as
        | { success?: boolean; error?: { message?: string } | string }
        | null;

      if (!res.ok || !payload?.success) {
        const msg =
          typeof payload?.error === "object" && payload.error?.message
            ? payload.error.message
            : "Sign-in failed. Check your password and try again.";
        setError(msg);
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-obsidian text-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-surface-dark border border-white/15 flex items-center justify-center">
            <BrandMark className="w-9 h-9" />
          </div>
          <div>
            <h1 className="font-display font-extrabold text-2xl tracking-tight text-white">
              Brandsor HQ
            </h1>
            <p className="mt-1 font-mono text-xs text-zinc-400">
              Private founder workspace · brandsor.xyz
            </p>
          </div>
        </div>

        <div className="rounded-3xl bg-surface-dark border border-white/15 p-6 sm:p-8 space-y-6">
          {!isConfigured && (
            <div
              role="alert"
              className="rounded-2xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-200 flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-signal" />
              <span>
                <strong className="font-semibold text-white">ADMIN_PASSWORD is not set.</strong>{" "}
                Add <code className="font-mono text-signal">ADMIN_PASSWORD</code> in Vercel
                Environment Variables to unlock founder sign-in.
              </span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-2xl border border-red-400/35 bg-red-500/10 px-4 py-3 text-xs leading-relaxed text-red-200 flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="space-y-2">
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-zinc-200"
              >
                Admin Password
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-zinc-500">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  disabled={!isConfigured || isSubmitting}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter founder password"
                  className="w-full min-h-[48px] rounded-xl border border-white/15 bg-obsidian pl-10 pr-11 py-2.5 text-sm text-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:border-signal disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute inset-y-0 right-1.5 px-2.5 flex items-center text-zinc-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={!isConfigured || isSubmitting}
              className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover disabled:opacity-50 disabled:cursor-not-allowed text-obsidian px-6 py-3 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  Sign In to Brandsor HQ
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-signal" />
              Rate-limited · Signed cookie
            </span>
            <Link href="/" className="hover:text-white transition-colors">
              Back to site
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
