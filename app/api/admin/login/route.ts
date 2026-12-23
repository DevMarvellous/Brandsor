import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rateLimit";
import { parseJsonBody } from "@/lib/parseJsonBody";
import { errorResponse } from "@/lib/apiErrors";
import {
  createAdminSessionCookie,
  isAdminPasswordConfigured,
  verifyAdminPassword,
} from "@/lib/server/admin-auth";

const LOGIN_RATE_MAX = 5;
const LOGIN_RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const BODY_MAX_BYTES = 2048;

export async function POST(req: Request) {
  const limited = checkRateLimit(req, "admin-login", LOGIN_RATE_MAX, LOGIN_RATE_WINDOW_MS);
  if (!limited.allowed) {
    return errorResponse(
      "RATE_LIMITED",
      "Too many sign-in attempts. Please wait 15 minutes before trying again.",
      429,
      { "Retry-After": "900" }
    );
  }

  if (!isAdminPasswordConfigured()) {
    return errorResponse(
      "UPSTREAM_ERROR",
      "Admin sign-in is disabled until ADMIN_PASSWORD is configured in your environment.",
      503
    );
  }

  const parsed = await parseJsonBody<{ password?: unknown }>(req, BODY_MAX_BYTES);
  if (!parsed.ok) return parsed.response;

  const password = typeof parsed.data.password === "string" ? parsed.data.password : "";
  if (!verifyAdminPassword(password)) {
    return errorResponse("UNAUTHORIZED", "Incorrect admin password.", 401);
  }

  const res = NextResponse.json({ success: true });
  res.cookies.set(createAdminSessionCookie());
  return res;
}
