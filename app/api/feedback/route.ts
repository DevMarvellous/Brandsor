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

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function tryNotifyViaResend({
  subject,
  name,
  email,
  formattedMessage,
}: {
  subject: string;
  name: string;
  email: string;
  formattedMessage: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const to = (process.env.ADMIN_NOTIFICATION_EMAIL || "marveldevelops@gmail.com").trim();
  const from = (process.env.EMAIL_FROM || "Brandsor Agency <hello@brandsor.xyz>").trim();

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
        reply_to: email,
        subject,
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#0B0B0F;">
            <h2 style="margin:0 0 12px;">${escapeHtml(subject)}</h2>
            <p style="margin:0 0 8px;"><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
            <pre style="white-space:pre-wrap;background:#FAF9F6;border:1px solid #E5E7EB;padding:16px;border-radius:12px;font-family:sans-serif;font-size:14px;line-height:1.6;">${escapeHtml(formattedMessage)}</pre>
          </div>
        `,
      }),
    });
    return res.ok;
  } catch (err) {
    console.warn("Resend notification skipped (non-fatal):", err);
    return false;
  }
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

    const metaLines: string[] = [];
    if (source) metaLines.push(`Source: ${source}`);
    if (company) metaLines.push(`Company: ${company}`);
    if (whatsapp) metaLines.push(`WhatsApp: ${whatsapp}`);
    if (service) metaLines.push(`Service: ${service}`);
    if (budget) metaLines.push(`Budget: ${budget}`);
    if (auditScore) metaLines.push(`Audit Score: ${auditScore}`);

    const formattedMessage =
      metaLines.length > 0
        ? `[${metaLines.join(" | ")}]\n\n${rawMessage}`
        : rawMessage;

    const { data, error } = await supabaseAdmin
      .from("feedback")
      .insert({ name, email, message: formattedMessage })
      .select("id")
      .single();

    const emailSent = await tryNotifyViaResend({
      subject: `Brandsor ${source || "Agency Inquiry"} — ${name}${company ? ` (${company})` : ""}`,
      name,
      email,
      formattedMessage,
    });

    if (error && !emailSent) {
      throw error;
    }

    return NextResponse.json({ success: true, id: data?.id ?? null });
  } catch (error) {
    console.error("Error saving agency inquiry:", error);
    return errorResponse("INTERNAL_ERROR", "Internal Server Error", 500);
  }
}
