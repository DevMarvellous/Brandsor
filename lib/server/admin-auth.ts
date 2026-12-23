import crypto from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const ADMIN_COOKIE_NAME = "brandsor-admin-session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() ?? "";
}

function getAuthSecret(): string {
  const secret = process.env.ADMIN_AUTH_SECRET?.trim() || getAdminPassword();
  return secret;
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

function signPayload(payload: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(payload, "utf8").digest("hex");
}

export function isAdminPasswordConfigured(): boolean {
  return getAdminPassword().length > 0;
}

/**
 * Constant-time verification against process.env.ADMIN_PASSWORD.
 * Fails closed when ADMIN_PASSWORD is unset or empty.
 */
export function verifyAdminPassword(candidate: string): boolean {
  const expected = getAdminPassword();
  if (!expected || typeof candidate !== "string" || candidate.length === 0) {
    return false;
  }

  const candidateHash = sha256Buffer(candidate);
  const expectedHash = sha256Buffer(expected);
  return crypto.timingSafeEqual(candidateHash, expectedHash);
}

function createSignedToken(): string {
  const secret = getAuthSecret();
  if (!secret || !isAdminPasswordConfigured()) {
    throw new Error("ADMIN_PASSWORD is not configured.");
  }

  const issuedAt = Date.now().toString();
  const nonce = crypto.randomBytes(16).toString("hex");
  const payload = `${issuedAt}.${nonce}`;
  const signature = signPayload(payload, secret);
  return `${payload}.${signature}`;
}

function verifySignedToken(token: string | undefined): boolean {
  if (!token || !isAdminPasswordConfigured()) {
    return false;
  }

  const secret = getAuthSecret();
  if (!secret) {
    return false;
  }

  const parts = token.split(".");
  if (parts.length !== 3) {
    return false;
  }

  const [issuedAtRaw, nonce, providedSig] = parts;
  if (!issuedAtRaw || !nonce || !providedSig) {
    return false;
  }

  const issuedAt = Number(issuedAtRaw);
  if (!Number.isFinite(issuedAt)) {
    return false;
  }

  const now = Date.now();
  const maxAgeMs = SESSION_MAX_AGE_SECONDS * 1000;
  if (issuedAt > now + 60_000 || now - issuedAt > maxAgeMs) {
    return false;
  }

  const payload = `${issuedAtRaw}.${nonce}`;
  const expectedSig = signPayload(payload, secret);

  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(providedBuf, expectedBuf);
}

export function createAdminSessionCookie() {
  return {
    name: ADMIN_COOKIE_NAME,
    value: createSignedToken(),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export function clearAdminSessionCookie() {
  return {
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge: 0,
  };
}

export function isAdminAuthenticated(): boolean {
  if (!isAdminPasswordConfigured()) {
    return false;
  }

  try {
    const token = cookies().get(ADMIN_COOKIE_NAME)?.value;
    return verifySignedToken(token);
  } catch {
    return false;
  }
}

/**
 * Guard for protected /api/admin/* endpoints.
 * Returns a 401 JSON Response when unauthenticated, or null when authorized.
 */
export function requireAdminAuth(): NextResponse | null {
  if (!isAdminAuthenticated()) {
    return NextResponse.json(
      {
        error: {
          code: "UNAUTHORIZED",
          message: "Admin authentication required.",
        },
      },
      { status: 401 }
    );
  }

  return null;
}
