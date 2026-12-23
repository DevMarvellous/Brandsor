import { NextResponse } from "next/server";
import { clearAdminSessionCookie } from "@/lib/server/admin-auth";

export async function POST() {
  const res = NextResponse.json({ success: true });
  res.cookies.set(clearAdminSessionCookie());
  return res;
}
