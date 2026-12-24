"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Activity,
  Inbox,
  MessageSquare,
  Image as ImageIcon,
  Calculator,
  LogOut,
  Download,
  Copy,
  Check,
  RefreshCw,
  Mail,
  Search,
  ExternalLink,
  Smartphone,
  CheckCircle2,
  XCircle,
  Zap,
  Loader2,
  AlertCircle,
  FileText,
} from "lucide-react";
import BrandMark from "@/components/BrandMark";
import InvoiceBuilderSection from "@/components/admin/InvoiceBuilderSection";
import {
  BRAND_KIT_ASSETS,
  DAY_ONE_CHECKLIST,
  QUOTE_PACKAGES,
  VAULT_ITEMS,
  type BrandAssetCategory,
  type VaultCategory,
} from "@/lib/admin-vault-data";

export interface AdminSystemHealth {
  hasAdminPassword: boolean;
  hasBrevo: boolean;
  hasResend: boolean;
  hasSupabase: boolean;
  adminEmail: string;
  indexNowKeyFile: string;
}

interface AdminLeadRow {
  id: string | number;
  name: string;
  email: string;
  message: string;
  created_at?: string | null;
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

type AdminTab = "overview" | "leads" | "vault" | "brandkit" | "quote" | "invoice";

const TABS: { id: AdminTab; label: string; Icon: typeof Activity }[] = [
  { id: "overview", label: "Overview & Health", Icon: Activity },
  { id: "leads", label: "Leads & Teardowns", Icon: Inbox },
  { id: "vault", label: "Outreach & Bios", Icon: MessageSquare },
  { id: "brandkit", label: "Brand Kit", Icon: ImageIcon },
  { id: "quote", label: "Quote Builder", Icon: Calculator },
  { id: "invoice", label: "Invoice & PDF", Icon: FileText },
];

const CHECKLIST_STORAGE_KEY = "brandsor_admin_day1_checklist_v1";

function formatMoney(currency: "NGN" | "USD", amount: number): string {
  const safe = Number.isFinite(amount) && amount >= 0 ? Math.round(amount) : 0;
  if (currency === "NGN") {
    return `₦${safe.toLocaleString("en-NG")}`;
  }
  return `$${safe.toLocaleString("en-US")}`;
}

export default function BrandsorAdminApp({ health }: { health: AdminSystemHealth }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  // PWA Install Prompt state
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalledPwa, setIsInstalledPwa] = useState(false);
  const [showIosGuide, setShowIosGuide] = useState(false);

  // Overview: IndexNow + Checklist
  const [pingingIndexNow, setPingingIndexNow] = useState(false);
  const [indexNowStatus, setIndexNowStatus] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [completedChecklist, setCompletedChecklist] = useState<Record<string, boolean>>({});

  // Leads tab
  const [leadsLoading, setLeadsLoading] = useState(false);
  const [leadsConfigured, setLeadsConfigured] = useState<boolean>(health.hasSupabase);
  const [leadsError, setLeadsError] = useState<string | null>(null);
  const [leads, setLeads] = useState<AdminLeadRow[]>([]);
  const [leadQuery, setLeadQuery] = useState("");
  const [leadsLoadedOnce, setLeadsLoadedOnce] = useState(false);

  // Outreach & Bios tab
  const [vaultFilter, setVaultFilter] = useState<"All" | VaultCategory>("All");
  const [vaultQuery, setVaultQuery] = useState("");

  // Brand Kit tab
  const [assetFilter, setAssetFilter] = useState<"All" | BrandAssetCategory>("All");

  // Quote Builder tab
  const [quotePkgId, setQuotePkgId] = useState<
    "brand-website" | "ai-video-ads" | "full-growth-partner"
  >("brand-website");
  const [quoteCurrency, setQuoteCurrency] = useState<"NGN" | "USD">("NGN");
  const [quoteAmount, setQuoteAmount] = useState<string>(
    String(QUOTE_PACKAGES[0].defaultNgn)
  );
  const [quoteClientName, setQuoteClientName] = useState("");
  const [quoteBusinessName, setQuoteBusinessName] = useState("");
  const [quoteTimeline, setQuoteTimeline] = useState(QUOTE_PACKAGES[0].defaultTimeline);
  const [quoteSender, setQuoteSender] = useState<"Marvellous" | "Timothy">("Marvellous");

  // Register admin-only service worker & listen for PWA install prompt
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalledPwa(true);
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/admin-sw.js", { scope: "/admin" })
        .catch((err) => {
          console.warn("Admin SW registration skipped:", err);
        });
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    const handleInstalled = () => {
      setIsInstalledPwa(true);
      setInstallPrompt(null);
      setShowIosGuide(false);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  // Load persisted Day-1 checklist from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, boolean>;
        if (parsed && typeof parsed === "object") {
          setCompletedChecklist(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const copyText = useCallback(async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Fallback textarea copy
      const el = document.createElement("textarea");
      el.value = text;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    }
  }, []);

  const fetchLeads = useCallback(async () => {
    setLeadsLoading(true);
    setLeadsError(null);
    try {
      const res = await fetch("/api/admin/leads", { cache: "no-store" });
      if (res.status === 401) {
        router.replace("/admin/login");
        return;
      }
      const data = (await res.json()) as {
        configured?: boolean;
        leads?: AdminLeadRow[];
        error?: string;
      };
      setLeadsConfigured(Boolean(data.configured));
      setLeads(Array.isArray(data.leads) ? data.leads : []);
      if (data.error) setLeadsError(data.error);
      setLeadsLoadedOnce(true);
    } catch {
      setLeadsError("Network error while fetching leads.");
    } finally {
      setLeadsLoading(false);
    }
  }, [router]);

  useEffect(() => {
    if (activeTab === "leads" && !leadsLoadedOnce) {
      fetchLeads();
    }
  }, [activeTab, leadsLoadedOnce, fetchLeads]);

  async function handleInstallClick() {
    if (installPrompt) {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setIsInstalledPwa(true);
        setInstallPrompt(null);
      }
      return;
    }
    setShowIosGuide((prev) => !prev);
  }

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      router.replace("/admin/login");
      router.refresh();
    }
  }

  async function handlePingIndexNow() {
    setPingingIndexNow(true);
    setIndexNowStatus(null);
    try {
      const res = await fetch("/api/admin/indexnow", { method: "POST" });
      if (res.status === 401) {
        router.replace("/admin/login");
        return;
      }
      const data = (await res.json()) as {
        ok?: boolean;
        submittedCount?: number;
        status?: number;
        error?: string;
      };
      if (res.ok && data.ok) {
        setIndexNowStatus({
          ok: true,
          text: `Pinged Bing / IndexNow cleanly (${data.submittedCount ?? 0} URLs submitted, HTTP ${data.status ?? 200}).`,
        });
      } else {
        setIndexNowStatus({
          ok: false,
          text: data.error || `IndexNow returned HTTP ${data.status ?? res.status}.`,
        });
      }
    } catch {
      setIndexNowStatus({
        ok: false,
        text: "Network error while pinging IndexNow.",
      });
    } finally {
      setPingingIndexNow(false);
    }
  }

  function toggleChecklist(id: string) {
    setCompletedChecklist((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage error
      }
      return next;
    });
  }

  function handleDownloadAllVaultCopy() {
    const sections = VAULT_ITEMS.map(
      (item) =>
        `==================================================\n[${item.category.toUpperCase()}] ${item.title}\nPlatform: ${item.platform}${item.note ? `\nNote: ${item.note}` : ""}\n--------------------------------------------------\n${item.content}\n`
    ).join("\n");

    const header = `BRANDSOR HQ — COMPLETE SOCIAL BIOS, LAUNCH POSTS & OUTREACH VAULT\nSite: https://brandsor.xyz | Email: hello@brandsor.xyz (backup: brandsorhq@gmail.com)\nFounders: Marvellous Adepoju & Timothy Ajayi\n\n`;
    const blob = new Blob([header + sections], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "brandsor-outreach-and-bios-vault.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function handleSelectQuotePackage(
    pkgId: "brand-website" | "ai-video-ads" | "full-growth-partner"
  ) {
    setQuotePkgId(pkgId);
    const pkg = QUOTE_PACKAGES.find((item) => item.id === pkgId);
    if (pkg) {
      setQuoteTimeline(pkg.defaultTimeline);
      setQuoteAmount(String(quoteCurrency === "NGN" ? pkg.defaultNgn : pkg.defaultUsd));
    }
  }

  function handleSelectQuoteCurrency(nextCurrency: "NGN" | "USD") {
    setQuoteCurrency(nextCurrency);
    const pkg = QUOTE_PACKAGES.find((item) => item.id === quotePkgId);
    if (pkg) {
      setQuoteAmount(String(nextCurrency === "NGN" ? pkg.defaultNgn : pkg.defaultUsd));
    }
  }

  const filteredLeads = useMemo(() => {
    const q = leadQuery.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter(
      (row) =>
        row.name.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.message.toLowerCase().includes(q)
    );
  }, [leads, leadQuery]);

  const filteredVault = useMemo(() => {
    const q = vaultQuery.trim().toLowerCase();
    return VAULT_ITEMS.filter((item) => {
      if (vaultFilter !== "All" && item.category !== vaultFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.platform.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q)
      );
    });
  }, [vaultFilter, vaultQuery]);

  const filteredAssets = useMemo(() => {
    if (assetFilter === "All") return BRAND_KIT_ASSETS;
    return BRAND_KIT_ASSETS.filter((asset) => asset.category === assetFilter);
  }, [assetFilter]);

  const selectedPackage = useMemo(
    () => QUOTE_PACKAGES.find((p) => p.id === quotePkgId) ?? QUOTE_PACKAGES[0],
    [quotePkgId]
  );

  const quoteNumericAmount = useMemo(() => {
    const cleaned = Number(quoteAmount.replace(/[^0-9.]/g, ""));
    return Number.isFinite(cleaned) && cleaned > 0 ? cleaned : 0;
  }, [quoteAmount]);

  const quoteHalfAmount = Math.round(quoteNumericAmount / 2);

  const generatedQuoteText = useMemo(() => {
    const client = quoteClientName.trim() || "[Client Name]";
    const biz = quoteBusinessName.trim() || "[Business Name]";
    const totalFormatted = formatMoney(quoteCurrency, quoteNumericAmount);
    const halfFormatted = formatMoney(quoteCurrency, quoteHalfAmount);
    const deliverablesBlock = selectedPackage.deliverables
      .map((line) => `• ${line}`)
      .join("\n");

    return `Hi ${client},

Thanks for chatting with us about ${biz}. Here is a clear scope and fixed quote from Brandsor:

Package: ${selectedPackage.name}
Estimated Timeline: ${quoteTimeline.trim() || selectedPackage.defaultTimeline}
Fixed Investment: ${totalFormatted}

Included Deliverables:
${deliverablesBlock}

Payment Terms (Simple 50 / 50 Split):
• 50% upfront to lock your sprint slot and kick off: ${halfFormatted}
• 50% on final delivery and full handover: ${halfFormatted}

Ownership Guarantee:
Upon completion, ${biz} keeps 100% ownership of all website code, design files, AI promo videos, and ad accounts.

Reply "Let's start" and we will send over the invoice and kickoff checklist right away.

Best,
${quoteSender} (with ${quoteSender === "Marvellous" ? "Timothy" : "Marvellous"})
Co-Founders, Brandsor
https://brandsor.xyz | hello@brandsor.xyz`;
  }, [
    quoteClientName,
    quoteBusinessName,
    quoteCurrency,
    quoteNumericAmount,
    quoteHalfAmount,
    selectedPackage,
    quoteTimeline,
    quoteSender,
  ]);

  const checklistDoneCount = DAY_ONE_CHECKLIST.filter((i) => completedChecklist[i.id]).length;

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-white">
      {/* Top Sticky Founder Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-surface-dark border border-white/15 flex items-center justify-center shrink-0">
              <BrandMark className="w-6 h-6" />
            </div>
            <div className="leading-tight">
              <p className="font-display font-bold text-base text-white tracking-tight">
                Brandsor HQ
              </p>
              <p className="font-mono text-[11px] text-zinc-400">
                Marvellous &amp; Timothy · Admin PWA
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isInstalledPwa && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-4 py-2 text-xs font-bold transition-colors"
              >
                <Smartphone className="w-3.5 h-3.5" />
                Install App (PWA)
              </button>
            )}

            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-surface-dark hover:border-white/35 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors"
            >
              Live Site
              <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-surface-dark hover:border-red-400/50 hover:text-red-200 px-3.5 py-2 text-xs font-semibold text-zinc-300 transition-colors disabled:opacity-50"
            >
              <LogOut className="w-3.5 h-3.5" />
              {loggingOut ? "..." : "Logout"}
            </button>
          </div>
        </div>

        {/* Optional iOS Safari Install Guide Banner */}
        {showIosGuide && !isInstalledPwa && (
          <div className="border-t border-white/10 bg-surface-dark">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-start justify-between gap-4 text-xs text-zinc-300">
              <p className="leading-relaxed">
                <strong className="text-signal">Install on Phone / Desktop:</strong> On iPhone
                Safari, tap <strong className="text-white">Share</strong> then{" "}
                <strong className="text-white">Add to Home Screen</strong>. On Android Chrome or
                desktop Chrome/Edge, open browser menu and tap{" "}
                <strong className="text-white">Install app</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIosGuide(false)}
                className="font-mono text-zinc-400 hover:text-white shrink-0"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* 5-Tab Bar (Scrollable on Mobile) */}
        <div className="border-t border-white/[0.08] bg-[#0D0D11]">
          <nav
            aria-label="Admin sections"
            className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto"
          >
            {TABS.map(({ id, label, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`min-h-[40px] inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? "bg-signal text-obsidian font-bold"
                      : "bg-surface-dark text-zinc-300 border border-white/10 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Active Tab Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* TAB 1: OVERVIEW & HEALTH */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-white">
                  System Health &amp; Launch Control
                </h1>
                <p className="mt-1 text-sm text-zinc-400">
                  Live configuration check for <span className="text-zinc-200">brandsor.xyz</span>{" "}
                  and leads destination{" "}
                  <span className="font-mono text-signal">{health.adminEmail}</span>.
                </p>
              </div>
            </div>

            {/* Live Environment Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  name: "Admin Auth",
                  env: "ADMIN_PASSWORD",
                  ok: health.hasAdminPassword,
                  okText: "Protected (Signed Cookie)",
                  offText: "Missing in Vercel",
                },
                {
                  name: "Brevo Email ($0 Free)",
                  env: "BREVO_API_KEY",
                  ok: health.hasBrevo,
                  okText: "Connected (300/day)",
                  offText: "Not set yet",
                },
                {
                  name: "Resend Fallback",
                  env: "RESEND_API_KEY",
                  ok: health.hasResend,
                  okText: "Connected",
                  offText: "Optional fallback",
                },
                {
                  name: "Supabase Leads DB",
                  env: "SUPABASE_SERVICE_ROLE_KEY",
                  ok: health.hasSupabase,
                  okText: "Connected",
                  offText: "Optional (Email only)",
                },
              ].map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl bg-surface-dark border border-white/10 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm text-white">{item.name}</span>
                    {item.ok ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-zinc-500 shrink-0" />
                    )}
                  </div>
                  <p className="font-mono text-[11px] text-zinc-400">{item.env}</p>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold ${
                      item.ok
                        ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/25"
                        : "bg-white/5 text-zinc-400 border border-white/10"
                    }`}
                  >
                    {item.ok ? item.okText : item.offText}
                  </span>
                </div>
              ))}
            </div>

            {!health.hasBrevo && !health.hasResend && !health.hasSupabase && (
              <div className="rounded-2xl border border-amber-400/35 bg-amber-500/10 p-5 flex items-start gap-3 text-sm text-amber-100">
                <AlertCircle className="w-5 h-5 text-signal shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Action needed: connect lead delivery</p>
                  <p className="mt-1 text-xs leading-relaxed text-amber-200/90">
                    None of <code className="font-mono">BREVO_API_KEY</code>,{" "}
                    <code className="font-mono">RESEND_API_KEY</code>, or Supabase are configured
                    yet. Add a free Brevo API key in Vercel Environment Variables so{" "}
                    <code className="font-mono">/contact</code> and{" "}
                    <code className="font-mono">/teardown</code> deliver straight to{" "}
                    <code className="font-mono">{health.adminEmail}</code>.
                  </p>
                </div>
              </div>
            )}

            {/* IndexNow 1-Click Card */}
            <div className="rounded-3xl bg-surface-dark border border-white/15 p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-signal" />
                  <h2 className="font-display font-bold text-lg text-white">
                    Bing &amp; AI Search IndexNow Ping
                  </h2>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Notify Bing, Yandex, and AI search crawlers immediately whenever you ship updates
                  to <code className="font-mono text-xs text-signal">brandsor.xyz</code>. Key file
                  hosted at{" "}
                  <a
                    href={health.indexNowKeyFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-zinc-200 underline decoration-white/30 hover:text-signal"
                  >
                    {health.indexNowKeyFile}
                  </a>
                  .
                </p>
                {indexNowStatus && (
                  <p
                    className={`font-mono text-xs pt-1 ${
                      indexNowStatus.ok ? "text-emerald-300" : "text-red-300"
                    }`}
                  >
                    {indexNowStatus.text}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handlePingIndexNow}
                disabled={pingingIndexNow}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover disabled:opacity-60 text-obsidian px-6 py-3 text-sm font-bold transition-colors whitespace-nowrap shrink-0"
              >
                {pingingIndexNow ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Pinging IndexNow...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    Ping Bing / IndexNow Now
                  </>
                )}
              </button>
            </div>

            {/* Day-1 Launch Checklist (localStorage persisted) */}
            <div className="rounded-3xl bg-surface-dark border border-white/10 p-6 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <h2 className="font-display font-bold text-lg text-white">
                    Day-1 Launch Checklist
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Progress is saved locally on this device so both founders can track launch ops.
                  </p>
                </div>
                <span className="rounded-full bg-obsidian border border-signal/35 px-3 py-1 font-mono text-xs font-semibold text-signal">
                  {checklistDoneCount} / {DAY_ONE_CHECKLIST.length} Done
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {DAY_ONE_CHECKLIST.map((item) => {
                  const done = Boolean(completedChecklist[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleChecklist(item.id)}
                      className={`text-left rounded-2xl border p-4 flex items-start gap-3.5 transition-colors ${
                        done
                          ? "bg-obsidian/60 border-emerald-400/30"
                          : "bg-obsidian border-white/10 hover:border-white/25"
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          done
                            ? "bg-signal border-signal text-obsidian"
                            : "border-white/25 bg-surface-dark text-transparent"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <div className="min-w-0 space-y-1">
                        <span className="font-mono text-[10px] text-zinc-400">{item.group}</span>
                        <p
                          className={`text-sm font-semibold leading-snug ${
                            done ? "text-zinc-400 line-through" : "text-white"
                          }`}
                        >
                          {item.label}
                        </p>
                        <p className="text-xs text-zinc-400 leading-relaxed">{item.hint}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LEADS & TEARDOWNS */}
        {activeTab === "leads" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-white">
                  Leads &amp; Video Teardowns
                </h1>
                <p className="mt-1 text-sm text-zinc-400">
                  Submissions from <code className="font-mono text-xs text-zinc-200">/contact</code>{" "}
                  and <code className="font-mono text-xs text-zinc-200">/teardown</code>.
                </p>
              </div>

              <button
                type="button"
                onClick={fetchLeads}
                disabled={leadsLoading}
                className="min-h-[42px] inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-surface-dark hover:border-signal text-xs font-semibold text-white px-4 py-2 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${leadsLoading ? "animate-spin" : ""}`} />
                Refresh Leads
              </button>
            </div>

            {!leadsConfigured && !leadsLoading ? (
              <div className="rounded-3xl bg-surface-dark border border-white/15 p-6 sm:p-8 space-y-4">
                <h2 className="font-display font-bold text-xl text-white">
                  Supabase lead history is not connected yet
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed max-w-2xl">
                  Your forms still deliver directly to{" "}
                  <span className="font-mono text-signal">{health.adminEmail}</span> via Brevo or
                  Resend when configured. To also archive and search every submission right inside
                  this dashboard, add{" "}
                  <code className="font-mono text-xs text-white">NEXT_PUBLIC_SUPABASE_URL</code>{" "}
                  and{" "}
                  <code className="font-mono text-xs text-white">SUPABASE_SERVICE_ROLE_KEY</code>{" "}
                  in Vercel with a <code className="font-mono text-xs text-white">feedback</code>{" "}
                  table (<code className="font-mono text-xs text-zinc-400">id, name, email, message, created_at</code>).
                </p>
                <a
                  href={`mailto:${health.adminEmail}`}
                  className="inline-flex items-center gap-2 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-5 py-2.5 text-xs font-bold transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Inbox: {health.adminEmail}
                </a>
              </div>
            ) : (
              <>
                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={leadQuery}
                    onChange={(e) => setLeadQuery(e.target.value)}
                    placeholder="Search leads by name, email, scope, or URL..."
                    className="w-full min-h-[46px] rounded-2xl border border-white/15 bg-surface-dark pl-11 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                  />
                </div>

                {leadsError && (
                  <div className="rounded-2xl border border-red-400/35 bg-red-500/10 px-4 py-3 text-xs text-red-200">
                    {leadsError}
                  </div>
                )}

                {leadsLoading ? (
                  <div className="rounded-3xl bg-surface-dark border border-white/10 p-10 text-center text-sm text-zinc-400">
                    Loading inquiries...
                  </div>
                ) : filteredLeads.length === 0 ? (
                  <div className="rounded-3xl bg-surface-dark border border-white/10 p-10 text-center space-y-2">
                    <p className="font-display font-bold text-base text-white">No leads found</p>
                    <p className="text-xs text-zinc-400">
                      {leadQuery
                        ? "Try clearing your search filter."
                        : "New submissions from /contact and /teardown will appear here."}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredLeads.map((lead) => {
                      const copyKey = `lead-${lead.id}`;
                      const formattedCopy = `${lead.name} <${lead.email}>\n${lead.created_at ? `Date: ${lead.created_at}\n` : ""}\n${lead.message}`;
                      return (
                        <article
                          key={lead.id}
                          className="rounded-3xl bg-surface-dark border border-white/10 p-5 sm:p-6 space-y-4"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
                            <div>
                              <h3 className="font-display font-bold text-lg text-white">
                                {lead.name}
                              </h3>
                              <p className="font-mono text-xs text-signal">{lead.email}</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                              {lead.created_at && (
                                <span className="font-mono text-[11px] text-zinc-400 mr-1">
                                  {new Date(lead.created_at).toLocaleString()}
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={() => copyText(copyKey, formattedCopy)}
                                className="min-h-[36px] inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian hover:border-signal px-3.5 py-1.5 text-xs font-semibold text-zinc-200 transition-colors"
                              >
                                {copiedId === copyKey ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                                    Copied
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    Copy
                                  </>
                                )}
                              </button>
                              <a
                                href={`mailto:${encodeURIComponent(lead.email)}?subject=${encodeURIComponent(`Re: Brandsor inquiry — ${lead.name}`)}`}
                                className="min-h-[36px] inline-flex items-center gap-1.5 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-3.5 py-1.5 text-xs font-bold transition-colors"
                              >
                                <Mail className="w-3.5 h-3.5" />
                                Reply
                              </a>
                            </div>
                          </div>
                          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-zinc-300 bg-obsidian rounded-2xl border border-white/[0.08] p-4">
                            {lead.message}
                          </pre>
                        </article>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* TAB 3: OUTREACH & BIOS */}
        {activeTab === "vault" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-white">
                  Outreach &amp; Social Bio Vault
                </h1>
                <p className="mt-1 text-sm text-zinc-400">
                  1-click copy for every Brandsor bio, launch post, cold outreach script,
                  follow-up, and teardown checklist.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadAllVaultCopy}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-5 py-2.5 text-xs font-bold transition-colors shrink-0"
              >
                <Download className="w-4 h-4" />
                Download All Copy (.txt)
              </button>
            </div>

            {/* Category Filters + Search */}
            <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    "All",
                    "Social Bios",
                    "Launch Posts",
                    "Cold Outreach",
                    "Follow-Ups",
                    "Teardown Guide",
                  ] as const
                ).map((cat) => {
                  const active = vaultFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setVaultFilter(cat)}
                      className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                        active
                          ? "bg-white text-obsidian border-white"
                          : "bg-surface-dark text-zinc-300 border-white/10 hover:border-white/30"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="relative md:w-72">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={vaultQuery}
                  onChange={(e) => setVaultQuery(e.target.value)}
                  placeholder="Filter scripts or bios..."
                  className="w-full min-h-[40px] rounded-full border border-white/15 bg-surface-dark pl-10 pr-4 py-1.5 text-xs text-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filteredVault.map((item) => {
                const isCopied = copiedId === item.id;
                return (
                  <article
                    key={item.id}
                    className="rounded-3xl bg-surface-dark border border-white/10 p-5 sm:p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <span className="font-mono text-[11px] text-signal">
                            {item.category} · {item.platform}
                          </span>
                          <h2 className="font-display font-bold text-lg text-white leading-snug">
                            {item.title}
                          </h2>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(item.id, item.content)}
                          className={`min-h-[38px] inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold shrink-0 transition-colors ${
                            isCopied
                              ? "bg-emerald-500 text-obsidian"
                              : "bg-signal hover:bg-signal-hover text-obsidian"
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>

                      {item.note && (
                        <p className="text-xs text-zinc-400 leading-relaxed">{item.note}</p>
                      )}

                      <pre className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] leading-relaxed text-zinc-200 bg-obsidian rounded-2xl border border-white/[0.08] p-4 max-h-72 overflow-y-auto">
                        {item.content}
                      </pre>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: BRAND KIT DOWNLOADS */}
        {activeTab === "brandkit" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-white">
                  Brand Kit Downloads
                </h1>
                <p className="mt-1 text-sm text-zinc-400">
                  All {BRAND_KIT_ASSETS.length} production Cube #06 promo flyers, SVGs, transparent
                  PNGs, avatars, social banners, and link previews ready for 1-click download.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  "All",
                  "Promo Flyers",
                  "Wordmarks",
                  "Cube & Icons",
                  "Social Avatars",
                  "Banners",
                  "Link Previews",
                ] as const
              ).map((cat) => {
                const active = assetFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setAssetFilter(cat)}
                    className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                      active
                        ? "bg-white text-obsidian border-white"
                        : "bg-surface-dark text-zinc-300 border-white/10 hover:border-white/30"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredAssets.map((asset) => {
                const previewBgClass =
                  asset.previewSurface === "light"
                    ? "bg-[#F4F5F7] border-black/10"
                    : asset.previewSurface === "checker"
                    ? "bg-[#18181F] border-white/15"
                    : "bg-obsidian border-white/10";

                return (
                  <article
                    key={asset.id}
                    className="rounded-3xl bg-surface-dark border border-white/10 p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-4">
                      <div
                        className={`${
                          asset.category === "Promo Flyers" ? "h-64 p-2.5" : "h-36 p-4"
                        } rounded-2xl border flex items-center justify-center overflow-hidden ${previewBgClass}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={asset.url}
                          alt={asset.name}
                          loading="lazy"
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] text-signal">
                            {asset.format} · {asset.dimensions}
                          </span>
                          <span className="font-mono text-[10px] text-zinc-400">
                            {asset.category}
                          </span>
                        </div>
                        <h2 className="font-display font-bold text-base text-white leading-snug">
                          {asset.name}
                        </h2>
                        <p className="text-xs leading-relaxed text-zinc-400">{asset.usage}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                      <a
                        href={asset.url}
                        download={asset.filename}
                        className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-4 py-2 text-xs font-bold transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download {asset.format}
                      </a>
                      <a
                        href={asset.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${asset.name} in new tab`}
                        className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full border border-white/15 bg-obsidian hover:border-white/35 text-zinc-300 hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 5: QUOTE BUILDER */}
        {activeTab === "quote" && (
          <div className="space-y-6">
            <div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-white">
                Fixed-Scope Quote Builder (₦ / $)
              </h1>
              <p className="mt-1 text-sm text-zinc-400">
                Generate a clean 50% upfront / 50% delivery scope message for WhatsApp, DM, or
                email in 15 seconds.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Controls */}
              <div className="lg:col-span-5 rounded-3xl bg-surface-dark border border-white/10 p-6 space-y-5">
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-zinc-400">Package</label>
                  <div className="space-y-2">
                    {QUOTE_PACKAGES.map((pkg) => {
                      const active = quotePkgId === pkg.id;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => handleSelectQuotePackage(pkg.id)}
                          className={`w-full text-left rounded-2xl border px-4 py-3 transition-colors ${
                            active
                              ? "bg-obsidian border-signal text-white"
                              : "bg-obsidian/50 border-white/10 text-zinc-300 hover:border-white/25"
                          }`}
                        >
                          <p className="font-display font-bold text-sm">{pkg.name}</p>
                          <p className="font-mono text-[11px] text-zinc-400 mt-0.5">
                            Typical timeline: {pkg.defaultTimeline}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-zinc-400">Currency</label>
                    <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-obsidian p-1 border border-white/10">
                      {(["NGN", "USD"] as const).map((cur) => (
                        <button
                          key={cur}
                          type="button"
                          onClick={() => handleSelectQuoteCurrency(cur)}
                          className={`min-h-[38px] rounded-lg text-xs font-bold transition-colors ${
                            quoteCurrency === cur
                              ? "bg-signal text-obsidian"
                              : "text-zinc-400 hover:text-white"
                          }`}
                        >
                          {cur === "NGN" ? "NGN ₦" : "USD $"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="quote-amount" className="block text-xs font-mono text-zinc-400">
                      Total Amount ({quoteCurrency === "NGN" ? "₦" : "$"})
                    </label>
                    <input
                      id="quote-amount"
                      type="number"
                      min="0"
                      step={quoteCurrency === "NGN" ? "50000" : "100"}
                      value={quoteAmount}
                      onChange={(e) => setQuoteAmount(e.target.value)}
                      className="w-full min-h-[46px] rounded-xl border border-white/15 bg-obsidian px-3.5 py-2 text-sm font-mono text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label htmlFor="quote-client" className="block text-xs font-mono text-zinc-400">
                      Client Name
                    </label>
                    <input
                      id="quote-client"
                      type="text"
                      value={quoteClientName}
                      onChange={(e) => setQuoteClientName(e.target.value)}
                      placeholder="e.g. Tunde / Sarah"
                      className="w-full min-h-[44px] rounded-xl border border-white/15 bg-obsidian px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="quote-biz" className="block text-xs font-mono text-zinc-400">
                      Business Name
                    </label>
                    <input
                      id="quote-biz"
                      type="text"
                      value={quoteBusinessName}
                      onChange={(e) => setQuoteBusinessName(e.target.value)}
                      placeholder="e.g. Apex Dental"
                      className="w-full min-h-[44px] rounded-xl border border-white/15 bg-obsidian px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="quote-timeline"
                      className="block text-xs font-mono text-zinc-400"
                    >
                      Timeline
                    </label>
                    <input
                      id="quote-timeline"
                      type="text"
                      value={quoteTimeline}
                      onChange={(e) => setQuoteTimeline(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl border border-white/15 bg-obsidian px-3.5 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-zinc-400">Signed By</label>
                    <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-obsidian p-1 border border-white/10">
                      {(["Marvellous", "Timothy"] as const).map((founder) => (
                        <button
                          key={founder}
                          type="button"
                          onClick={() => setQuoteSender(founder)}
                          className={`min-h-[36px] rounded-lg text-xs font-semibold transition-colors ${
                            quoteSender === founder
                              ? "bg-white text-obsidian font-bold"
                              : "text-zinc-400 hover:text-white"
                          }`}
                        >
                          {founder}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Live 50/50 Split Summary */}
                <div className="rounded-2xl bg-obsidian border border-signal/30 p-4 grid grid-cols-2 gap-3">
                  <div>
                    <p className="font-mono text-[11px] text-zinc-400">50% Upfront</p>
                    <p className="font-display font-extrabold text-lg text-signal tabular-nums mt-0.5">
                      {formatMoney(quoteCurrency, quoteHalfAmount)}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-zinc-400">50% On Delivery</p>
                    <p className="font-display font-extrabold text-lg text-white tabular-nums mt-0.5">
                      {formatMoney(quoteCurrency, quoteHalfAmount)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Live Generated Message */}
              <div className="lg:col-span-7 rounded-3xl bg-surface-dark border border-white/15 p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-display font-bold text-lg text-white">
                    Ready-to-Send Quote Message
                  </h2>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyText("quote-msg", generatedQuoteText)}
                      className={`min-h-[42px] inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition-colors ${
                        copiedId === "quote-msg"
                          ? "bg-emerald-500 text-obsidian"
                          : "bg-signal hover:bg-signal-hover text-obsidian"
                      }`}
                    >
                      {copiedId === "quote-msg" ? (
                        <>
                          <Check className="w-4 h-4" />
                          Copied Quote!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy for WhatsApp / Email
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:?subject=${encodeURIComponent(`Brandsor Proposal — ${selectedPackage.name}${quoteBusinessName.trim() ? ` (${quoteBusinessName.trim()})` : ""}`)}&body=${encodeURIComponent(generatedQuoteText)}`}
                      className="min-h-[42px] inline-flex items-center gap-1.5 rounded-full border border-white/20 hover:border-white/45 text-white px-4 py-2 text-xs font-semibold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Open Email
                    </a>
                  </div>
                </div>

                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-zinc-200 bg-obsidian rounded-2xl border border-white/10 p-5">
                  {generatedQuoteText}
                </pre>
              </div>
            </div>
          </div>
        )}
        {/* TAB 6: CUSTOMIZABLE INVOICE & PDF STUDIO */}
        {activeTab === "invoice" && <InvoiceBuilderSection />}
      </main>
    </div>
  );
}
