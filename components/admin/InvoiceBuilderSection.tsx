"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Trash2,
  Printer,
  Copy,
  Check,
  Save,
  FolderOpen,
  RotateCcw,
  FileText,
  Sparkles,
} from "lucide-react";

type DocType = "INVOICE" | "QUOTE" | "RECEIPT";
type DocStatus = "UNPAID" | "DEPOSIT DUE" | "PAID" | "DRAFT" | "ESTIMATE";
type CurrencyCode = "NGN" | "USD" | "GBP" | "EUR";

interface LineItem {
  id: string;
  title: string;
  description: string;
  qty: number;
  unitPrice: number;
}

interface SenderSettings {
  studioName: string;
  tagline: string;
  email: string;
  website: string;
  preparedBy: string;
  location: string;
  localBankDetails: string;
  foreignBankDetails: string;
  paymentLink: string;
  defaultTerms: string;
}

interface InvoiceRecord {
  id: string;
  savedAt: string;
  docType: DocType;
  status: DocStatus;
  docNumber: string;
  issueDate: string;
  dueDate: string;
  currency: CurrencyCode;
  projectTitle: string;
  clientName: string;
  clientCompany: string;
  clientEmail: string;
  clientAddress: string;
  items: LineItem[];
  discountPercent: number;
  taxPercent: number;
  depositPercent: number;
  useDepositSplit: boolean;
  notes: string;
  terms: string;
  sender: SenderSettings;
}

const SETTINGS_KEY = "brandsor_invoice_sender_defaults_v1";
const HISTORY_KEY = "brandsor_invoice_history_v1";

const DEFAULT_SENDER: SenderSettings = {
  studioName: "Brandsor",
  tagline: "Brand Design · Fast Websites · Paid Ads · AI Promo Videos",
  email: "hello@brandsor.xyz",
  website: "https://brandsor.xyz",
  preparedBy: "Marvellous Adepoju & Timothy Ajayi",
  location: "Global Remote Studio",
  localBankDetails: "Bank Name: [Add Bank]\nAccount Name: [Add Account Name]\nAccount Number: [Add 10-Digit NUBAN]",
  foreignBankDetails: "Provider: [Grey / Payoneer / Wise]\nAccount Name: [Add Name]\nAccount / IBAN / Routing: [Add Details]",
  paymentLink: "",
  defaultTerms:
    "50% upfront deposit locks your sprint slot and starts production; remaining 50% is due upon final approval before handover. Includes 2 focused revision rounds. Client retains 100% ownership of all code, design files, videos, and ad accounts upon full settlement.",
};

const SERVICE_PRESETS: { label: string; title: string; description: string; ngn: number; usd: number }[] = [
  {
    label: "Website Build",
    title: "Conversion Website Design & Engineering",
    description: "Custom mobile-first Next.js site, SEO/AI search setup, speed optimization & lead forms",
    ngn: 350000,
    usd: 950,
  },
  {
    label: "Brand Identity",
    title: "Brand Identity & Visual System",
    description: "Logo mark, typography & color rules, social avatars/banners, and ready brand kit",
    ngn: 180000,
    usd: 450,
  },
  {
    label: "AI Promo Videos",
    title: "AI Commercial & Promo Video Pack (3 Videos)",
    description: "Scripted hooks, 3 studio-grade vertical & widescreen promo edits mastered for ads/reels",
    ngn: 200000,
    usd: 500,
  },
  {
    label: "Paid Ads Launch",
    title: "Meta / Google Ads Setup & Creative Strategy",
    description: "Pixel/conversion tracking, audience structure, ad copy angles & launch campaign setup",
    ngn: 180000,
    usd: 500,
  },
  {
    label: "SEO & AI Search",
    title: "Technical SEO, Schema & AI Search (GEO) Setup",
    description: "Dedicated service pages, JSON-LD schema, llms.txt, Search Console & Bing IndexNow",
    ngn: 120000,
    usd: 350,
  },
  {
    label: "Growth Retainer",
    title: "Monthly Growth & Creative Retainer",
    description: "Ongoing website iterations, fresh ad creatives, AI promos & monthly conversion review",
    ngn: 300000,
    usd: 800,
  },
];

const CURRENCY_META: Record<CurrencyCode, { symbol: string; locale: string; decimals: number }> = {
  NGN: { symbol: "₦", locale: "en-NG", decimals: 0 },
  USD: { symbol: "$", locale: "en-US", decimals: 2 },
  GBP: { symbol: "£", locale: "en-GB", decimals: 2 },
  EUR: { symbol: "€", locale: "de-DE", decimals: 2 },
};

function formatCurrency(amount: number, currency: CurrencyCode): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const meta = CURRENCY_META[currency];
  const formatted = safe.toLocaleString(meta.locale, {
    minimumFractionDigits: meta.decimals,
    maximumFractionDigits: meta.decimals,
  });
  return `${meta.symbol}${formatted}`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function todayIso(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function formatReadableDate(iso: string): string {
  if (!iso) return "—";
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function makeItemId(): string {
  return `li-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export default function InvoiceBuilderSection() {
  const [sender, setSender] = useState<SenderSettings>(DEFAULT_SENDER);
  const [docType, setDocType] = useState<DocType>("INVOICE");
  const [status, setStatus] = useState<DocStatus>("DEPOSIT DUE");
  const [docNumber, setDocNumber] = useState("BR-2026-001");
  const [issueDate, setIssueDate] = useState(() => todayIso(0));
  const [dueDate, setDueDate] = useState(() => todayIso(7));
  const [currency, setCurrency] = useState<CurrencyCode>("NGN");
  const [projectTitle, setProjectTitle] = useState("Brand & Conversion Website Sprint");

  const [clientName, setClientName] = useState("");
  const [clientCompany, setClientCompany] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientAddress, setClientAddress] = useState("");

  const [items, setItems] = useState<LineItem[]>([
    {
      id: "init-1",
      title: SERVICE_PRESETS[0].title,
      description: SERVICE_PRESETS[0].description,
      qty: 1,
      unitPrice: SERVICE_PRESETS[0].ngn,
    },
  ]);

  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [taxPercent, setTaxPercent] = useState<number>(0);
  const [useDepositSplit, setUseDepositSplit] = useState<boolean>(true);
  const [depositPercent, setDepositPercent] = useState<number>(50);
  const [notes, setNotes] = useState("Thank you for trusting Brandsor. Reply anytime if you need any adjustment to the scope.");
  const [terms, setTerms] = useState(DEFAULT_SENDER.defaultTerms);

  const [savedHistory, setSavedHistory] = useState<InvoiceRecord[]>([]);
  const [showSenderEditor, setShowSenderEditor] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    try {
      const savedSender = localStorage.getItem(SETTINGS_KEY);
      if (savedSender) {
        const parsed = JSON.parse(savedSender) as Partial<SenderSettings>;
        setSender((prev) => ({ ...prev, ...parsed }));
        if (parsed.defaultTerms) setTerms(parsed.defaultTerms);
      }
      const savedHist = localStorage.getItem(HISTORY_KEY);
      if (savedHist) {
        const list = JSON.parse(savedHist) as InvoiceRecord[];
        setSavedHistory(list);
        if (list.length > 0) {
          setDocNumber(`BR-${new Date().getFullYear()}-${String(list.length + 1).padStart(3, "0")}`);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const flashToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const totals = useMemo(() => {
    const subtotal = items.reduce(
      (sum, item) => sum + Math.max(0, item.qty) * Math.max(0, item.unitPrice),
      0
    );
    const discountAmt = subtotal * (Math.min(100, Math.max(0, discountPercent)) / 100);
    const afterDiscount = Math.max(0, subtotal - discountAmt);
    const taxAmt = afterDiscount * (Math.min(100, Math.max(0, taxPercent)) / 100);
    const grandTotal = afterDiscount + taxAmt;
    const depositRatio = useDepositSplit ? Math.min(100, Math.max(0, depositPercent)) / 100 : 1;
    const amountDueNow = grandTotal * depositRatio;
    const balanceLater = Math.max(0, grandTotal - amountDueNow);
    return { subtotal, discountAmt, taxAmt, grandTotal, amountDueNow, balanceLater };
  }, [items, discountPercent, taxPercent, useDepositSplit, depositPercent]);

  const handleSaveSenderDefaults = () => {
    try {
      const nextSender = { ...sender, defaultTerms: terms };
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(nextSender));
      setSender(nextSender);
      flashToast("Saved your Brandsor sender & payment details as default.");
    } catch {
      flashToast("Could not save to browser storage.");
    }
  };

  const handleAddBlankItem = () => {
    setItems((prev) => [
      ...prev,
      { id: makeItemId(), title: "", description: "", qty: 1, unitPrice: 0 },
    ]);
  };

  const handleAddPreset = (preset: (typeof SERVICE_PRESETS)[number]) => {
    const price = currency === "NGN" ? preset.ngn : preset.usd;
    setItems((prev) => [
      ...prev,
      {
        id: makeItemId(),
        title: preset.title,
        description: preset.description,
        qty: 1,
        unitPrice: price,
      },
    ]);
  };

  const updateItem = (id: string, patch: Partial<LineItem>) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  };

  const removeItem = (id: string) => {
    setItems((prev) => (prev.length > 1 ? prev.filter((it) => it.id !== id) : prev));
  };

  const handleSaveToHistory = () => {
    const record: InvoiceRecord = {
      id: `inv-${Date.now()}`,
      savedAt: new Date().toISOString(),
      docType,
      status,
      docNumber,
      issueDate,
      dueDate,
      currency,
      projectTitle,
      clientName,
      clientCompany,
      clientEmail,
      clientAddress,
      items,
      discountPercent,
      taxPercent,
      depositPercent,
      useDepositSplit,
      notes,
      terms,
      sender,
    };
    const next = [record, ...savedHistory.filter((r) => r.docNumber !== docNumber)].slice(0, 40);
    setSavedHistory(next);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      flashToast(`Saved ${docNumber} to local history.`);
    } catch {
      flashToast("Saved in session (browser storage full).");
    }
  };

  const handleLoadRecord = (rec: InvoiceRecord) => {
    setDocType(rec.docType);
    setStatus(rec.status);
    setDocNumber(rec.docNumber);
    setIssueDate(rec.issueDate);
    setDueDate(rec.dueDate);
    setCurrency(rec.currency);
    setProjectTitle(rec.projectTitle);
    setClientName(rec.clientName);
    setClientCompany(rec.clientCompany);
    setClientEmail(rec.clientEmail);
    setClientAddress(rec.clientAddress);
    setItems(rec.items.length > 0 ? rec.items : items);
    setDiscountPercent(rec.discountPercent);
    setTaxPercent(rec.taxPercent);
    setDepositPercent(rec.depositPercent);
    setUseDepositSplit(rec.useDepositSplit);
    setNotes(rec.notes);
    setTerms(rec.terms);
    setSender(rec.sender);
    setShowHistory(false);
    flashToast(`Loaded ${rec.docNumber}.`);
  };

  const handleDeleteRecord = (id: string) => {
    const next = savedHistory.filter((r) => r.id !== id);
    setSavedHistory(next);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleNewBlank = () => {
    const nextNum = `BR-${new Date().getFullYear()}-${String(savedHistory.length + 1).padStart(3, "0")}`;
    setDocNumber(nextNum);
    setIssueDate(todayIso(0));
    setDueDate(todayIso(7));
    setClientName("");
    setClientCompany("");
    setClientEmail("");
    setClientAddress("");
    setStatus(docType === "QUOTE" ? "ESTIMATE" : "DEPOSIT DUE");
    flashToast(`Started fresh document ${nextNum}.`);
  };

  const plainSummaryText = useMemo(() => {
    const lines = items
      .filter((i) => i.title.trim())
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.title}${i.qty > 1 ? ` (x${i.qty})` : ""} — ${formatCurrency(
            i.qty * i.unitPrice,
            currency
          )}`
      )
      .join("\n");

    const paymentBlock =
      currency === "NGN" ? sender.localBankDetails : sender.foreignBankDetails;

    return `${sender.studioName.toUpperCase()} — ${docType} #${docNumber}
Project: ${projectTitle || "Digital Studio Sprint"}
Client: ${clientName || "[Client Name]"}${clientCompany ? ` (${clientCompany})` : ""}
Issued: ${formatReadableDate(issueDate)} | Due: ${formatReadableDate(dueDate)}

Items:
${lines || "• [Add services]"}

Total: ${formatCurrency(totals.grandTotal, currency)}${
      useDepositSplit && depositPercent < 100
        ? `\nDue Now (${depositPercent}% Deposit): ${formatCurrency(totals.amountDueNow, currency)}\nBalance on Delivery (${100 - depositPercent}%): ${formatCurrency(totals.balanceLater, currency)}`
        : ""
    }

Payment Details:
${paymentBlock}${sender.paymentLink ? `\nOnline Payment Link: ${sender.paymentLink}` : ""}

Contact: ${sender.email} | ${sender.website}`;
  }, [
    sender,
    docType,
    docNumber,
    projectTitle,
    clientName,
    clientCompany,
    issueDate,
    dueDate,
    items,
    currency,
    totals,
    useDepositSplit,
    depositPercent,
  ]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(plainSummaryText);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = plainSummaryText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const handlePrintPdf = () => {
    const win = window.open("", "_blank");
    if (!win) {
      flashToast("Pop-up blocked — allow pop-ups for this site to save PDF.");
      return;
    }

    const rowsHtml = items
      .map((item) => {
        const lineTotal = Math.max(0, item.qty) * Math.max(0, item.unitPrice);
        return `
        <tr>
          <td style="padding:14px 12px 14px 0;border-bottom:1px solid #E4E4E7;vertical-align:top;">
            <div style="font-weight:700;font-size:13.5px;color:#09090B;">${escapeHtml(item.title || "Studio Deliverable")}</div>
            ${
              item.description.trim()
                ? `<div style="margin-top:4px;font-size:12px;line-height:1.5;color:#52525B;">${escapeHtml(item.description)}</div>`
                : ""
            }
          </td>
          <td style="padding:14px 8px;border-bottom:1px solid #E4E4E7;text-align:right;font-family:ui-monospace,monospace;font-size:12.5px;color:#3F3F46;vertical-align:top;">${item.qty}</td>
          <td style="padding:14px 8px;border-bottom:1px solid #E4E4E7;text-align:right;font-family:ui-monospace,monospace;font-size:12.5px;color:#3F3F46;vertical-align:top;">${escapeHtml(formatCurrency(item.unitPrice, currency))}</td>
          <td style="padding:14px 0 14px 8px;border-bottom:1px solid #E4E4E7;text-align:right;font-family:ui-monospace,monospace;font-weight:700;font-size:13px;color:#09090B;vertical-align:top;">${escapeHtml(formatCurrency(lineTotal, currency))}</td>
        </tr>`;
      })
      .join("");

    const activePaymentDetails =
      currency === "NGN" ? sender.localBankDetails : sender.foreignBankDetails;

    const cubeMarkSvg = `<svg width="34" height="34" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="14" fill="#09090B"/>
      <polygon points="32,12 50,22 32,32 14,22" fill="#A3E635"/>
      <polygon points="14,22 32,32 32,52 14,42" fill="#FFFFFF"/>
      <polygon points="50,22 32,32 32,52 50,42" fill="#52525B"/>
    </svg>`;

    const statusBadgeBg =
      status === "PAID"
        ? "#ECFDF5;color:#047857;border-color:#A7F3D0"
        : status === "DEPOSIT DUE" || status === "UNPAID"
        ? "#FEFCE8;color:#A16207;border-color:#FDE047"
        : "#F4F4F5;color:#3F3F46;border-color:#D4D4D8";

    win.document.write(`<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(sender.studioName)} ${escapeHtml(docType)} ${escapeHtml(docNumber)}</title>
  <style>
    @page { size: A4; margin: 16mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, Helvetica, Arial, sans-serif;
      color: #09090B;
      background: #FFFFFF;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .sheet { max-width: 780px; margin: 0 auto; padding: 6px 0; }
    .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; padding-bottom: 22px; border-bottom: 2px solid #09090B; }
    .brand { display: flex; align-items: center; gap: 12px; }
    .brand-name { font-size: 22px; font-weight: 800; letter-spacing: -0.03em; color: #09090B; }
    .brand-sub { font-size: 11.5px; color: #52525B; margin-top: 3px; }
    .doc-meta { text-align: right; }
    .doc-type { font-size: 26px; font-weight: 900; letter-spacing: -0.03em; color: #09090B; line-height: 1; }
    .doc-num { margin-top: 6px; font-family: ui-monospace, monospace; font-size: 13px; font-weight: 700; color: #3F3F46; }
    .badge { display: inline-block; margin-top: 8px; padding: 4px 10px; border-radius: 999px; border: 1px solid; font-family: ui-monospace, monospace; font-size: 10.5px; font-weight: 700; letter-spacing: 0.04em; background:${statusBadgeBg}; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 22px; }
    .box-label { font-family: ui-monospace, monospace; font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #71717A; margin-bottom: 6px; }
    .party-name { font-size: 15px; font-weight: 700; color: #09090B; }
    .party-line { font-size: 12.5px; color: #3F3F46; line-height: 1.55; margin-top: 2px; }
    .meta-strip { margin-top: 20px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; background: #F8FAFC; border: 1px solid #E4E4E7; border-radius: 10px; padding: 12px 14px; }
    .meta-k { font-family: ui-monospace, monospace; font-size: 10px; text-transform: uppercase; color: #71717A; letter-spacing: 0.06em; }
    .meta-v { font-size: 13px; font-weight: 700; color: #09090B; margin-top: 3px; }
    table { width: 100%; border-collapse: collapse; margin-top: 22px; }
    th { text-align: left; font-family: ui-monospace, monospace; font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #71717A; padding: 10px 8px 10px 0; border-bottom: 1.5px solid #09090B; }
    th.r { text-align: right; }
    .summary-wrap { display: flex; justify-content: flex-end; margin-top: 18px; }
    .summary { width: 320px; }
    .sum-row { display: flex; justify-content: space-between; padding: 6px 0; font-size: 13px; color: #3F3F46; }
    .sum-row.total { border-top: 2px solid #09090B; margin-top: 6px; padding-top: 10px; font-size: 16px; font-weight: 800; color: #09090B; }
    .due-box { margin-top: 10px; background: #09090B; color: #FFFFFF; border-radius: 10px; padding: 12px 14px; display: flex; justify-content: space-between; align-items: center; }
    .due-label { font-size: 11.5px; font-family: ui-monospace, monospace; color: #A3E635; font-weight: 700; }
    .due-amt { font-size: 18px; font-weight: 800; font-family: ui-monospace, monospace; color: #FFFFFF; }
    .balance-note { margin-top: 6px; text-align: right; font-size: 11.5px; color: #52525B; }
    .pay-terms { margin-top: 26px; display: grid; grid-template-columns: 1fr 1fr; gap: 18px; padding-top: 18px; border-top: 1px solid #E4E4E7; }
    .panel { background: #FAFAFA; border: 1px solid #E4E4E7; border-radius: 10px; padding: 14px; }
    .pre { white-space: pre-wrap; font-size: 12px; line-height: 1.6; color: #27272A; font-family: inherit; }
    .footer { margin-top: 24px; padding-top: 12px; border-top: 1px solid #E4E4E7; display: flex; justify-content: space-between; font-size: 11px; color: #71717A; }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="top">
      <div class="brand">
        ${cubeMarkSvg}
        <div>
          <div class="brand-name">${escapeHtml(sender.studioName)}</div>
          <div class="brand-sub">${escapeHtml(sender.tagline)}</div>
        </div>
      </div>
      <div class="doc-meta">
        <div class="doc-type">${escapeHtml(docType)}</div>
        <div class="doc-num">#${escapeHtml(docNumber)}</div>
        <div class="badge">${escapeHtml(status)}</div>
      </div>
    </div>

    <div class="grid2">
      <div>
        <div class="box-label">From</div>
        <div class="party-name">${escapeHtml(sender.studioName)}</div>
        <div class="party-line">${escapeHtml(sender.preparedBy)}</div>
        <div class="party-line">${escapeHtml(sender.email)} · ${escapeHtml(sender.website)}</div>
        <div class="party-line">${escapeHtml(sender.location)}</div>
      </div>
      <div>
        <div class="box-label">Billed To</div>
        <div class="party-name">${escapeHtml(clientName || "Client Name")}</div>
        ${clientCompany ? `<div class="party-line" style="font-weight:600;">${escapeHtml(clientCompany)}</div>` : ""}
        ${clientEmail ? `<div class="party-line">${escapeHtml(clientEmail)}</div>` : ""}
        ${clientAddress ? `<div class="party-line">${escapeHtml(clientAddress)}</div>` : ""}
      </div>
    </div>

    <div class="meta-strip">
      <div>
        <div class="meta-k">Project / Scope</div>
        <div class="meta-v">${escapeHtml(projectTitle || "Studio Engagement")}</div>
      </div>
      <div>
        <div class="meta-k">Issue Date</div>
        <div class="meta-v">${escapeHtml(formatReadableDate(issueDate))}</div>
      </div>
      <div>
        <div class="meta-k">${docType === "QUOTE" ? "Valid Until" : "Payment Due"}</div>
        <div class="meta-v">${escapeHtml(formatReadableDate(dueDate))}</div>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th style="width:54%;">Deliverable / Description</th>
          <th class="r" style="width:10%;">Qty</th>
          <th class="r" style="width:18%;">Rate</th>
          <th class="r" style="width:18%;">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div class="summary-wrap">
      <div class="summary">
        <div class="sum-row"><span>Subtotal</span><span style="font-family:ui-monospace,monospace;">${escapeHtml(formatCurrency(totals.subtotal, currency))}</span></div>
        ${
          discountPercent > 0
            ? `<div class="sum-row"><span>Discount (${discountPercent}%)</span><span style="font-family:ui-monospace,monospace;color:#047857;">-${escapeHtml(formatCurrency(totals.discountAmt, currency))}</span></div>`
            : ""
        }
        ${
          taxPercent > 0
            ? `<div class="sum-row"><span>Tax / VAT (${taxPercent}%)</span><span style="font-family:ui-monospace,monospace;">${escapeHtml(formatCurrency(totals.taxAmt, currency))}</span></div>`
            : ""
        }
        <div class="sum-row total"><span>Total (${currency})</span><span style="font-family:ui-monospace,monospace;">${escapeHtml(formatCurrency(totals.grandTotal, currency))}</span></div>
        ${
          useDepositSplit && depositPercent < 100
            ? `<div class="due-box">
                <span class="due-label">DUE NOW (${depositPercent}% DEPOSIT)</span>
                <span class="due-amt">${escapeHtml(formatCurrency(totals.amountDueNow, currency))}</span>
              </div>
              <div class="balance-note">Remaining ${100 - depositPercent}% balance on final delivery: <strong>${escapeHtml(formatCurrency(totals.balanceLater, currency))}</strong></div>`
            : `<div class="due-box">
                <span class="due-label">${status === "PAID" ? "TOTAL PAID" : "AMOUNT DUE"}</span>
                <span class="due-amt">${escapeHtml(formatCurrency(totals.grandTotal, currency))}</span>
              </div>`
        }
      </div>
    </div>

    <div class="pay-terms">
      <div class="panel">
        <div class="box-label">Payment Instructions (${currency})</div>
        <div class="pre">${escapeHtml(activePaymentDetails)}</div>
        ${
          sender.paymentLink.trim()
            ? `<div style="margin-top:8px;font-size:11.5px;color:#09090B;"><strong>Pay Online:</strong> ${escapeHtml(sender.paymentLink)}</div>`
            : ""
        }
      </div>
      <div class="panel">
        <div class="box-label">Terms &amp; Notes</div>
        <div class="pre">${escapeHtml(terms)}</div>
        ${
          notes.trim()
            ? `<div style="margin-top:8px;font-size:11.5px;color:#52525B;">${escapeHtml(notes)}</div>`
            : ""
        }
      </div>
    </div>

    <div class="footer">
      <span>${escapeHtml(sender.studioName)} · ${escapeHtml(sender.email)}</span>
      <span>${escapeHtml(sender.website)} · Generated ${escapeHtml(formatReadableDate(todayIso(0)))}</span>
    </div>
  </div>
  <script>window.onload = () => setTimeout(() => window.print(), 250);</script>
</body>
</html>`);
    win.document.close();
  };

  return (
    <div className="space-y-6">
      {/* Header + Action Buttons */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-white">
            Customizable Invoice &amp; Quote Studio
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Every field is editable for Marvellous or Timothy. Export a crisp print-ready A4 PDF or copy a formatted payment summary in 1 tap.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHistory((v) => !v)}
            className="min-h-[42px] inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-surface-dark hover:border-white/35 px-4 py-2 text-xs font-semibold text-zinc-200 transition-colors"
          >
            <FolderOpen className="w-3.5 h-3.5 text-signal" />
            Saved ({savedHistory.length})
          </button>

          <button
            type="button"
            onClick={handleSaveToHistory}
            className="min-h-[42px] inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-surface-dark hover:border-signal/60 px-4 py-2 text-xs font-semibold text-white transition-colors"
          >
            <Save className="w-3.5 h-3.5 text-signal" />
            Save Draft
          </button>

          <button
            type="button"
            onClick={handleCopySummary}
            className={`min-h-[42px] inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
              copiedSummary
                ? "bg-emerald-500 text-obsidian"
                : "border border-white/20 bg-obsidian hover:border-white/45 text-white"
            }`}
          >
            {copiedSummary ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedSummary ? "Copied Summary!" : "Copy Text Summary"}
          </button>

          <button
            type="button"
            onClick={handlePrintPdf}
            className="min-h-[42px] inline-flex items-center gap-2 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-5 py-2 text-xs font-extrabold transition-colors"
          >
            <Printer className="w-4 h-4" />
            Print / Save A4 PDF
          </button>
        </div>
      </div>

      {toast && (
        <div className="rounded-2xl border border-signal/40 bg-signal/10 px-4 py-2.5 text-xs font-semibold text-signal">
          {toast}
        </div>
      )}

      {/* Saved History Drawer */}
      {showHistory && (
        <div className="rounded-3xl bg-surface-dark border border-white/15 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-base text-white">
              Saved Local Invoices &amp; Quotes ({savedHistory.length})
            </h2>
            <button
              type="button"
              onClick={handleNewBlank}
              className="inline-flex items-center gap-1.5 rounded-full bg-obsidian border border-white/15 hover:border-signal px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              <RotateCcw className="w-3.5 h-3.5 text-signal" />
              New Blank Number
            </button>
          </div>
          {savedHistory.length === 0 ? (
            <p className="text-xs text-zinc-400">
              No saved invoices yet. Fill out your document and click &ldquo;Save Draft&rdquo; to keep a local copy here.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {savedHistory.map((rec) => {
                const sub = rec.items.reduce((s, i) => s + i.qty * i.unitPrice, 0);
                return (
                  <div
                    key={rec.id}
                    className="rounded-2xl border border-white/10 bg-obsidian p-4 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-signal">{rec.docNumber}</span>
                        <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                          {rec.docType} · {rec.status}
                        </span>
                      </div>
                      <p className="mt-1.5 font-display font-bold text-sm text-white truncate">
                        {rec.clientCompany || rec.clientName || rec.projectTitle}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-zinc-400">
                        {formatCurrency(sub, rec.currency)} · {formatReadableDate(rec.issueDate)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleLoadRecord(rec)}
                        className="flex-1 rounded-full bg-white/10 hover:bg-signal hover:text-obsidian py-1.5 text-xs font-bold text-white transition-colors"
                      >
                        Load
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteRecord(rec.id)}
                        aria-label="Delete saved record"
                        className="rounded-full border border-white/15 hover:border-red-400 p-1.5 text-zinc-400 hover:text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Main Split: Left Editable Controls | Right Live White-Paper A4 Preview */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT: EDITOR CONTROLS */}
        <div className="xl:col-span-6 space-y-5">
          {/* 1. Document Type, Status & Currency */}
          <div className="rounded-3xl bg-surface-dark border border-white/10 p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1.5">Document Type</label>
                <div className="grid grid-cols-3 gap-1 rounded-xl bg-obsidian p-1 border border-white/10">
                  {(["INVOICE", "QUOTE", "RECEIPT"] as const).map((dt) => (
                    <button
                      key={dt}
                      type="button"
                      onClick={() => {
                        setDocType(dt);
                        if (dt === "QUOTE") setStatus("ESTIMATE");
                        if (dt === "RECEIPT") setStatus("PAID");
                        if (dt === "INVOICE" && (status === "ESTIMATE" || status === "PAID")) {
                          setStatus("DEPOSIT DUE");
                        }
                      }}
                      className={`min-h-[36px] rounded-lg text-[11px] font-bold transition-colors ${
                        docType === dt ? "bg-signal text-obsidian" : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {dt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1.5">Currency</label>
                <div className="grid grid-cols-4 gap-1 rounded-xl bg-obsidian p-1 border border-white/10">
                  {(["NGN", "USD", "GBP", "EUR"] as const).map((cur) => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setCurrency(cur)}
                      className={`min-h-[36px] rounded-lg text-xs font-bold transition-colors ${
                        currency === cur ? "bg-white text-obsidian" : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {CURRENCY_META[cur].symbol} {cur}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">Invoice #</label>
                <input
                  type="text"
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                  className="w-full min-h-[42px] rounded-xl border border-white/15 bg-obsidian px-3 text-sm font-mono text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">Issue Date</label>
                <input
                  type="date"
                  value={issueDate}
                  onChange={(e) => setIssueDate(e.target.value)}
                  className="w-full min-h-[42px] rounded-xl border border-white/15 bg-obsidian px-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">Due / Valid Until</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full min-h-[42px] rounded-xl border border-white/15 bg-obsidian px-3 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">Project / Sprint Title</label>
                <input
                  type="text"
                  value={projectTitle}
                  onChange={(e) => setProjectTitle(e.target.value)}
                  placeholder="e.g. Website Redesign & Ad Launch"
                  className="w-full min-h-[42px] rounded-xl border border-white/15 bg-obsidian px-3 text-sm text-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">Status Badge</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as DocStatus)}
                  className="w-full min-h-[42px] rounded-xl border border-white/15 bg-obsidian px-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                >
                  <option value="DEPOSIT DUE">50% DEPOSIT DUE</option>
                  <option value="UNPAID">UNPAID</option>
                  <option value="PAID">PAID</option>
                  <option value="ESTIMATE">ESTIMATE</option>
                  <option value="DRAFT">DRAFT</option>
                </select>
              </div>
            </div>
          </div>

          {/* 2. Client Details */}
          <div className="rounded-3xl bg-surface-dark border border-white/10 p-5 space-y-3">
            <h2 className="font-display font-bold text-sm text-white">Client Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Client Contact Name (e.g. Tunde Adeyemi)"
                className="w-full min-h-[42px] rounded-xl border border-white/15 bg-obsidian px-3 text-sm text-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
              />
              <input
                type="text"
                value={clientCompany}
                onChange={(e) => setClientCompany(e.target.value)}
                placeholder="Company / Brand Name"
                className="w-full min-h-[42px] rounded-xl border border-white/15 bg-obsidian px-3 text-sm text-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
              />
              <input
                type="email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="Client Email"
                className="w-full min-h-[42px] rounded-xl border border-white/15 bg-obsidian px-3 text-sm text-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
              />
              <input
                type="text"
                value={clientAddress}
                onChange={(e) => setClientAddress(e.target.value)}
                placeholder="City / Country (optional)"
                className="w-full min-h-[42px] rounded-xl border border-white/15 bg-obsidian px-3 text-sm text-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
              />
            </div>
          </div>

          {/* 3. Line Items + Quick-Add Service Presets */}
          <div className="rounded-3xl bg-surface-dark border border-white/10 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display font-bold text-sm text-white">Line Items &amp; Deliverables</h2>
              <button
                type="button"
                onClick={handleAddBlankItem}
                className="inline-flex items-center gap-1 rounded-full bg-obsidian border border-white/15 hover:border-signal px-3 py-1.5 text-xs font-bold text-signal"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Custom Row
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 mr-1">
                <Sparkles className="w-3 h-3 text-signal" />
                Quick Add:
              </span>
              {SERVICE_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => handleAddPreset(preset)}
                  className="rounded-full border border-white/10 bg-obsidian hover:border-signal/60 px-2.5 py-1 text-[11px] font-semibold text-zinc-200 transition-colors"
                >
                  + {preset.label}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-white/10 bg-obsidian p-3.5 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-zinc-500">Item #{idx + 1}</span>
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => updateItem(item.id, { title: e.target.value })}
                    placeholder="Service / Deliverable title"
                    className="w-full min-h-[40px] rounded-xl border border-white/15 bg-surface-dark px-3 text-sm font-semibold text-white placeholder:text-zinc-500"
                  />
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateItem(item.id, { description: e.target.value })}
                    placeholder="Short scope detail (what is included)"
                    className="w-full min-h-[38px] rounded-xl border border-white/10 bg-surface-dark px-3 text-xs text-zinc-300 placeholder:text-zinc-500"
                  />
                  <div className="grid grid-cols-3 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 mb-1">Qty</label>
                      <input
                        type="number"
                        min="1"
                        value={item.qty}
                        onChange={(e) => updateItem(item.id, { qty: Number(e.target.value) || 0 })}
                        className="w-full min-h-[38px] rounded-xl border border-white/15 bg-surface-dark px-2.5 text-sm font-mono text-white"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-[10px] font-mono text-zinc-500 mb-1">
                        Unit Price ({CURRENCY_META[currency].symbol})
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={item.unitPrice}
                        onChange={(e) =>
                          updateItem(item.id, { unitPrice: Number(e.target.value) || 0 })
                        }
                        className="w-full min-h-[38px] rounded-xl border border-white/15 bg-surface-dark px-2.5 text-sm font-mono text-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Discount, Tax & 50% Deposit Split */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-white/10">
              <div>
                <label className="block text-[11px] font-mono text-zinc-400 mb-1">Discount %</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(Number(e.target.value) || 0)}
                  className="w-full min-h-[40px] rounded-xl border border-white/15 bg-obsidian px-3 text-sm font-mono text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono text-zinc-400 mb-1">Tax / VAT %</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={taxPercent}
                  onChange={(e) => setTaxPercent(Number(e.target.value) || 0)}
                  className="w-full min-h-[40px] rounded-xl border border-white/15 bg-obsidian px-3 text-sm font-mono text-white"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-[11px] font-mono text-zinc-400 mb-1">
                  Upfront Deposit Split
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setUseDepositSplit((v) => !v)}
                    className={`min-h-[40px] px-3 rounded-xl text-xs font-bold border transition-colors ${
                      useDepositSplit
                        ? "bg-signal/15 border-signal text-signal"
                        : "bg-obsidian border-white/15 text-zinc-400"
                    }`}
                  >
                    {useDepositSplit ? "Split ON" : "Full 100%"}
                  </button>
                  {useDepositSplit && (
                    <input
                      type="number"
                      min="10"
                      max="90"
                      value={depositPercent}
                      onChange={(e) => setDepositPercent(Number(e.target.value) || 50)}
                      className="w-20 min-h-[40px] rounded-xl border border-white/15 bg-obsidian px-2.5 text-sm font-mono text-white"
                    />
                  )}
                  {useDepositSplit && <span className="text-xs text-zinc-400">% now</span>}
                </div>
              </div>
            </div>
          </div>

          {/* 4. Customizable Payment Instructions, Sender & Terms */}
          <div className="rounded-3xl bg-surface-dark border border-white/10 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display font-bold text-sm text-white">
                Payment Details, Studio Info &amp; Terms
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowSenderEditor((v) => !v)}
                  className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-zinc-300 hover:border-white/40 hover:text-white"
                >
                  {showSenderEditor ? "Hide Studio Header" : "Edit Studio Header"}
                </button>
                <button
                  type="button"
                  onClick={handleSaveSenderDefaults}
                  className="inline-flex items-center gap-1 rounded-full bg-signal/15 border border-signal/40 px-3 py-1 text-xs font-bold text-signal hover:bg-signal hover:text-obsidian transition-colors"
                >
                  <Save className="w-3 h-3" />
                  Save Defaults
                </button>
              </div>
            </div>

            {showSenderEditor && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-obsidian p-3.5">
                <input
                  type="text"
                  value={sender.studioName}
                  onChange={(e) => setSender({ ...sender, studioName: e.target.value })}
                  placeholder="Studio Name"
                  className="min-h-[40px] rounded-xl border border-white/15 bg-surface-dark px-3 text-sm text-white"
                />
                <input
                  type="text"
                  value={sender.email}
                  onChange={(e) => setSender({ ...sender, email: e.target.value })}
                  placeholder="Studio Email (hello@brandsor.xyz)"
                  className="min-h-[40px] rounded-xl border border-white/15 bg-surface-dark px-3 text-sm text-white"
                />
                <input
                  type="text"
                  value={sender.preparedBy}
                  onChange={(e) => setSender({ ...sender, preparedBy: e.target.value })}
                  placeholder="Prepared By (Marvellous / Timothy)"
                  className="min-h-[40px] rounded-xl border border-white/15 bg-surface-dark px-3 text-sm text-white"
                />
                <input
                  type="text"
                  value={sender.website}
                  onChange={(e) => setSender({ ...sender, website: e.target.value })}
                  placeholder="Website URL"
                  className="min-h-[40px] rounded-xl border border-white/15 bg-surface-dark px-3 text-sm text-white"
                />
                <div className="sm:col-span-2 flex items-center gap-2 text-[11px] text-zinc-400">
                  <span>Quick Email Switch:</span>
                  <button
                    type="button"
                    onClick={() => setSender({ ...sender, email: "hello@brandsor.xyz" })}
                    className="rounded-full border border-white/15 px-2.5 py-0.5 text-zinc-200 hover:border-signal"
                  >
                    hello@brandsor.xyz
                  </button>
                  <button
                    type="button"
                    onClick={() => setSender({ ...sender, email: "brandsorhq@gmail.com" })}
                    className="rounded-full border border-white/15 px-2.5 py-0.5 text-zinc-200 hover:border-signal"
                  >
                    brandsorhq@gmail.com (Backup)
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">
                  NGN Bank Transfer Details
                </label>
                <textarea
                  rows={3}
                  value={sender.localBankDetails}
                  onChange={(e) => setSender({ ...sender, localBankDetails: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-obsidian p-3 text-xs text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">
                  USD / GBP / EUR Account Details
                </label>
                <textarea
                  rows={3}
                  value={sender.foreignBankDetails}
                  onChange={(e) => setSender({ ...sender, foreignBankDetails: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-obsidian p-3 text-xs text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-400 mb-1">
                Optional Payment Link (Paystack / Selar / Stripe)
              </label>
              <input
                type="url"
                value={sender.paymentLink}
                onChange={(e) => setSender({ ...sender, paymentLink: e.target.value })}
                placeholder="https://paystack.shop/pay/..."
                className="w-full min-h-[40px] rounded-xl border border-white/15 bg-obsidian px-3 text-xs text-white placeholder:text-zinc-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">Payment Terms</label>
                <textarea
                  rows={3}
                  value={terms}
                  onChange={(e) => setTerms(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-obsidian p-3 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-zinc-400 mb-1">Client Note</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-obsidian p-3 text-xs text-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: LIVE WHITE-PAPER A4 STUDIO PREVIEW */}
        <div className="xl:col-span-6 space-y-3 xl:sticky xl:top-24">
          <div className="flex items-center justify-between px-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
              <FileText className="w-3.5 h-3.5 text-signal" />
              Live A4 Print Preview ({currency})
            </span>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="text-xs font-bold text-signal hover:underline"
            >
              Open Full Print / PDF →
            </button>
          </div>

          <div className="rounded-2xl bg-white text-zinc-950 p-6 sm:p-8 shadow-2xl border border-zinc-200 space-y-6">
            {/* Top Brand & Doc Meta */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-zinc-950 pb-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-zinc-950 flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 64 64" fill="none">
                    <polygon points="32,10 52,21 32,32 12,21" fill="#A3E635" />
                    <polygon points="12,21 32,32 32,54 12,43" fill="#FFFFFF" />
                    <polygon points="52,21 32,32 32,54 52,43" fill="#71717A" />
                  </svg>
                </div>
                <div>
                  <div className="font-display font-extrabold text-xl tracking-tight text-zinc-950">
                    {sender.studioName}
                  </div>
                  <div className="text-[11px] text-zinc-500">{sender.tagline}</div>
                </div>
              </div>

              <div className="text-right">
                <div className="font-display font-black text-2xl tracking-tight text-zinc-950 leading-none">
                  {docType}
                </div>
                <div className="mt-1 font-mono text-xs font-bold text-zinc-600">#{docNumber}</div>
                <span className="mt-1.5 inline-block rounded-full border border-zinc-300 bg-zinc-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-zinc-800">
                  {status}
                </span>
              </div>
            </div>

            {/* From / To */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 font-bold">
                  From
                </p>
                <p className="mt-1 font-bold text-sm text-zinc-950">{sender.studioName}</p>
                <p className="text-zinc-600">{sender.preparedBy}</p>
                <p className="text-zinc-600">
                  {sender.email} · {sender.website.replace(/^https?:\/\//, "")}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 font-bold">
                  Billed To
                </p>
                <p className="mt-1 font-bold text-sm text-zinc-950">
                  {clientName || "Client Name"}
                </p>
                {clientCompany && <p className="font-semibold text-zinc-700">{clientCompany}</p>}
                {clientEmail && <p className="text-zinc-600">{clientEmail}</p>}
                {clientAddress && <p className="text-zinc-600">{clientAddress}</p>}
              </div>
            </div>

            {/* Scope & Dates Strip */}
            <div className="grid grid-cols-3 gap-3 rounded-xl bg-zinc-50 border border-zinc-200 p-3 text-xs">
              <div>
                <p className="font-mono text-[10px] uppercase text-zinc-500">Project</p>
                <p className="mt-0.5 font-bold text-zinc-950 truncate">{projectTitle || "—"}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase text-zinc-500">Issued</p>
                <p className="mt-0.5 font-bold text-zinc-950">{formatReadableDate(issueDate)}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase text-zinc-500">Due</p>
                <p className="mt-0.5 font-bold text-zinc-950">{formatReadableDate(dueDate)}</p>
              </div>
            </div>

            {/* Line Items Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-zinc-950 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    <th className="py-2 pr-2">Deliverable</th>
                    <th className="py-2 px-2 text-right">Qty</th>
                    <th className="py-2 pl-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 text-xs">
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td className="py-3 pr-2">
                        <p className="font-bold text-zinc-950">{item.title || "Deliverable"}</p>
                        {item.description && (
                          <p className="mt-0.5 text-[11px] text-zinc-500">{item.description}</p>
                        )}
                      </td>
                      <td className="py-3 px-2 text-right font-mono text-zinc-600 align-top">
                        {item.qty}
                      </td>
                      <td className="py-3 pl-2 text-right font-mono font-bold text-zinc-950 align-top whitespace-nowrap">
                        {formatCurrency(item.qty * item.unitPrice, currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals Block */}
            <div className="flex justify-end">
              <div className="w-full sm:w-72 space-y-1.5 text-xs">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatCurrency(totals.subtotal, currency)}</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount ({discountPercent}%)</span>
                    <span className="font-mono">-{formatCurrency(totals.discountAmt, currency)}</span>
                  </div>
                )}
                {taxPercent > 0 && (
                  <div className="flex justify-between text-zinc-600">
                    <span>Tax / VAT ({taxPercent}%)</span>
                    <span className="font-mono">{formatCurrency(totals.taxAmt, currency)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t-2 border-zinc-950 pt-2 text-sm font-extrabold text-zinc-950">
                  <span>Total ({currency})</span>
                  <span className="font-mono">{formatCurrency(totals.grandTotal, currency)}</span>
                </div>

                {useDepositSplit && depositPercent < 100 ? (
                  <>
                    <div className="mt-2 rounded-xl bg-zinc-950 text-white px-3.5 py-2.5 flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-lime-400">
                        DUE NOW ({depositPercent}%)
                      </span>
                      <span className="font-mono text-base font-extrabold">
                        {formatCurrency(totals.amountDueNow, currency)}
                      </span>
                    </div>
                    <p className="text-right text-[11px] text-zinc-500">
                      Balance on delivery ({100 - depositPercent}%):{" "}
                      <strong className="text-zinc-800">
                        {formatCurrency(totals.balanceLater, currency)}
                      </strong>
                    </p>
                  </>
                ) : (
                  <div className="mt-2 rounded-xl bg-zinc-950 text-white px-3.5 py-2.5 flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-lime-400">
                      {status === "PAID" ? "TOTAL PAID" : "AMOUNT DUE"}
                    </span>
                    <span className="font-mono text-base font-extrabold">
                      {formatCurrency(totals.grandTotal, currency)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Payment + Terms Preview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-zinc-200 text-[11px]">
              <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider font-bold text-zinc-500 mb-1">
                  Payment Instructions ({currency})
                </p>
                <p className="whitespace-pre-wrap text-zinc-700 leading-relaxed">
                  {currency === "NGN" ? sender.localBankDetails : sender.foreignBankDetails}
                </p>
                {sender.paymentLink && (
                  <p className="mt-1.5 font-semibold text-zinc-950 break-all">
                    Pay Online: {sender.paymentLink}
                  </p>
                )}
              </div>
              <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider font-bold text-zinc-500 mb-1">
                  Terms &amp; Notes
                </p>
                <p className="whitespace-pre-wrap text-zinc-700 leading-relaxed">{terms}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
