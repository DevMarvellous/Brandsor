import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { errorResponse } from "@/lib/apiErrors";
import { parseJsonBody } from "@/lib/parseJsonBody";
import {
  requiredString,
  normalizeOptionalString,
  isValidEmail,
} from "@/lib/apiValidation";
import { checkRateLimit } from "@/lib/rateLimit";

const BODY_MAX_BYTES = 16_384;
const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_MAX = 15;

const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 4000;

// Primary studio inbox (backup Gmail: brandsorhq@gmail.com — override anytime via ADMIN_NOTIFICATION_EMAIL)
const DEFAULT_ADMIN_EMAIL = "hello@brandsor.xyz";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  return Boolean(
    url &&
      key &&
      !url.includes("placeholder.supabase.co") &&
      key !== "placeholder-service-role-key"
  );
}

interface NotificationPayload {
  subject: string;
  name: string;
  email: string;
  formattedMessage: string;
}

function buildNotificationHtml({
  subject,
  name,
  email,
  formattedMessage,
}: NotificationPayload): string {
  return `
    <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#09090B;">
      <h2 style="margin:0 0 12px;">${escapeHtml(subject)}</h2>
      <p style="margin:0 0 8px;"><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
      <pre style="white-space:pre-wrap;background:#F4F5F7;border:1px solid #E4E4E7;padding:16px;border-radius:12px;font-family:sans-serif;font-size:14px;line-height:1.6;">${escapeHtml(formattedMessage)}</pre>
    </div>
  `;
}

async function tryNotifyViaBrevo(payload: NotificationPayload): Promise<boolean> {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) return false;

  const to = (process.env.ADMIN_NOTIFICATION_EMAIL || DEFAULT_ADMIN_EMAIL).trim();
  const senderEmail = (process.env.BREVO_SENDER_EMAIL || to).trim();
  const senderName = (process.env.BREVO_SENDER_NAME || "Brandsor Studio").trim();

  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: to, name: "Brandsor Founders" }],
        replyTo: { email: payload.email, name: payload.name },
        subject: payload.subject,
        htmlContent: buildNotificationHtml(payload),
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.warn(`Brevo notification failed (${res.status}):`, detail.slice(0, 300));
      return false;
    }

    return true;
  } catch (err) {
    console.warn("Brevo notification skipped (non-fatal):", err);
    return false;
  }
}

async function tryNotifyViaResend(payload: NotificationPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const to = (process.env.ADMIN_NOTIFICATION_EMAIL || DEFAULT_ADMIN_EMAIL).trim();
  const from = (process.env.EMAIL_FROM || "Brandsor <noreply@brandsor.xyz>").trim();

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: payload.email,
        subject: payload.subject,
        html: buildNotificationHtml(payload),
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.warn(`Resend notification failed (${res.status}):`, detail.slice(0, 300));
      return false;
    }

    return true;
  } catch (err) {
    console.warn("Resend notification skipped (non-fatal):", err);
    return false;
  }
}

function getVisitorLocation(req: Request): string {
  const country =
    req.headers.get("x-vercel-ip-country") ||
    req.headers.get("cf-ipcountry") ||
    "";
  const rawCity = req.headers.get("x-vercel-ip-city") || "";
  let city = "";
  if (rawCity) {
    try {
      city = decodeURIComponent(rawCity);
    } catch {
      city = rawCity;
    }
  }
  const region = req.headers.get("x-vercel-ip-country-region") || "";
  const parts = [city, region, country].filter((p) => p && p !== "unknown");
  return parts.length > 0 ? parts.join(", ") : "Unknown (local or VPN)";
}

export async function POST(req: Request) {
  try {
    const limited = checkRateLimit(req, "feedback", RATE_MAX, RATE_WINDOW_MS);
    if (!limited.allowed) {
      return errorResponse(
        "RATE_LIMITED",
        "Too many inquiries sent. Please wait a bit before submitting again.",
        429,
        { "Retry-After": "3600" }
      );
    }

    const parsed = await parseJsonBody<{
      name?: unknown;
      email?: unknown;
      message?: unknown;
      source?: unknown;
      company?: unknown;
      whatsapp?: unknown;
      service?: unknown;
      budget?: unknown;
      auditScore?: unknown;
      honeypot?: unknown;
    }>(req, BODY_MAX_BYTES);
    if (!parsed.ok) return parsed.response;

    // Silent honeypot drop for bots
    if (typeof parsed.data.honeypot === "string" && parsed.data.honeypot.trim().length > 0) {
      return NextResponse.json({ success: true });
    }

    const name = requiredString(parsed.data.name, MAX_NAME);
    const email = requiredString(parsed.data.email, MAX_EMAIL);
    const rawMessage = requiredString(parsed.data.message, MAX_MESSAGE);

    if (!name || !email || !rawMessage) {
      return errorResponse(
        "BAD_REQUEST",
        "Missing or invalid fields. Please complete your name, email, and project note.",
        400
      );
    }

    if (!isValidEmail(email)) {
      return errorResponse("BAD_REQUEST", "Please enter a valid email address.", 400);
    }

    const source = normalizeOptionalString(parsed.data.source, 60);
    const company = normalizeOptionalString(parsed.data.company, 120);
    const whatsapp = normalizeOptionalString(parsed.data.whatsapp, 40);
    const service = normalizeOptionalString(parsed.data.service, 120);
    const budget = normalizeOptionalString(parsed.data.budget, 80);
    const auditScore =
      typeof parsed.data.auditScore === "number" && Number.isFinite(parsed.data.auditScore)
        ? `${Math.round(parsed.data.auditScore)}/100`
        : "";

    const visitorLocation = getVisitorLocation(req);
    const metaLines: string[] = [];
    if (source) metaLines.push(`Source: ${source}`);
    metaLines.push(`Location: ${visitorLocation}`);
    if (company) metaLines.push(`Company: ${company}`);
    if (whatsapp) metaLines.push(`WhatsApp: ${whatsapp}`);
    if (service) metaLines.push(`Service: ${service}`);
    if (budget) metaLines.push(`Budget: ${budget}`);
    if (auditScore) metaLines.push(`Audit Score: ${auditScore}`);

    const formattedMessage =
      metaLines.length > 0
        ? `[${metaLines.join(" | ")}]\n\n${rawMessage}`
        : rawMessage;

    // 1. Optional Supabase persistence (safely guarded so missing env vars never block email delivery)
    let savedId: string | number | null = null;
    let dbSaved = false;

    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabaseAdmin
          .from("feedback")
          .insert({ name, email, message: formattedMessage })
          .select("id")
          .single();

        if (error) {
          console.warn("Supabase feedback insert failed (non-fatal):", error.message);
        } else {
          dbSaved = true;
          savedId = data?.id ?? null;
        }
      } catch (dbError) {
        console.warn("Supabase feedback insert threw (non-fatal):", dbError);
      }
    } else {
      console.warn("Supabase env vars not configured; relying on email notification.");
    }

    // 2. Direct email notification (Brevo free tier preferred, Resend fallback)
    const sheetsWebhook = process.env.GOOGLE_SHEETS_LEADS_WEBHOOK_URL?.trim();
    if (sheetsWebhook) {
      try {
        await fetch(sheetsWebhook, {
          method: "POST",
          redirect: "follow",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            brand: "Brandsor",
            timestamp: new Date().toISOString(),
            name,
            email,
            source: source || "Agency Inquiry",
            location: visitorLocation,
            note: rawMessage,
          }),
        });
      } catch (sheetErr) {
        console.warn("Google Sheets webhook sync skipped (non-fatal):", sheetErr);
      }
    }

    const emailPayload: NotificationPayload = {
      subject: `Brandsor ${source || "Agency Inquiry"} — ${name}${company ? ` (${company})` : ""}`,
      name,
      email,
      formattedMessage,
    };

    const emailSent =
      (await tryNotifyViaBrevo(emailPayload)) || (await tryNotifyViaResend(emailPayload));

    if (!dbSaved && !emailSent) {
      return errorResponse(
        "UPSTREAM_ERROR",
        "We could not deliver your inquiry right now. Please email hello@brandsor.xyz directly.",
        503
      );
    }

    // 3. Clean, spam-safe scenario-aware confirmation email to the visitor via Resend
    const resendKey = process.env.RESEND_API_KEY?.trim();
    if (resendKey) {
      try {
        const srcLower = (source || "").toLowerCase();
        const fromHeader = (process.env.EMAIL_FROM || "Brandsor <noreply@mail.brandsor.xyz>").trim();
        const replyToAddr = (process.env.ADMIN_NOTIFICATION_EMAIL || DEFAULT_ADMIN_EMAIL).trim();

        let autoSubject = "We received your Brandsor project brief";
        let autoBody =
          "Thanks for reaching out to Brandsor. Our team has received your project details and will reply within 24 business hours with a clear scope, timeline, and fixed quote.";

        if (srcLower.includes("free gift")) {
          autoSubject = "Your free Brandsor studio kit is unlocked";
          autoBody =
            "Thanks for grabbing our free Brandsor kit! You can revisit all studio downloads anytime at https://brandsor.xyz/free or try our interactive Leak Grader & 15 Video Hooks at https://brandsor.xyz/free-kit.";
        } else if (srcLower.includes("hook kit") || srcLower.includes("free-kit")) {
          autoSubject = "Got your Leak Grader score — custom hooks coming up";
          autoBody =
            "Thanks for running the Brandsor Ad & Website Leak Grader. Our studio team received your score and will send over 2 custom video hook ideas tailored to your brand within 24 business hours.";
        } else if (srcLower.includes("teardown")) {
          autoSubject = "We received your Brandsor teardown request";
          autoBody =
            "Thanks for sending your link. Our team will review your site/ads and send back clear, practical fixes within 48 business hours.";
        }

        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: fromHeader,
            to: email,
            reply_to: replyToAddr,
            subject: autoSubject,
            html: `
              <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#09090B;line-height:1.6;">
                <p style="margin:0 0 12px;">Hi ${escapeHtml(name)},</p>
                <p style="margin:0 0 14px;">${autoBody}</p>
                <p style="margin:0 0 16px;">If you want to add anything else, just hit Reply—it goes straight to our studio inbox.</p>
                <p style="margin:0;color:#52525B;font-size:13px;">Best,<br/><strong>Brandsor Digital Studio</strong><br/><a href="https://brandsor.xyz" style="color:#09090B;">brandsor.xyz</a> · hello@brandsor.xyz</p>
              </div>
            `,
          }),
        });
      } catch (confirmErr) {
        console.warn("Brandsor visitor auto-confirmation skipped (non-fatal):", confirmErr);
      }
    }

    return NextResponse.json({ success: true, id: savedId });
  } catch (error) {
    console.error("Error saving agency inquiry:", error);
    return errorResponse("INTERNAL_ERROR", "Internal Server Error", 500);
  }
}
