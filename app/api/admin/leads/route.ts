import { NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/server/admin-auth";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export interface AdminLeadRow {
  id: string | number;
  name: string;
  email: string;
  message: string;
  created_at?: string | null;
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

export async function GET() {
  const denied = requireAdminAuth();
  if (denied) return denied;

  if (!isSupabaseConfigured()) {
    return NextResponse.json({
      configured: false,
      leads: [] as AdminLeadRow[],
    });
  }

  try {
    const { data, error } = await supabaseAdmin
      .from("feedback")
      .select("id, name, email, message, created_at")
      .order("created_at", { ascending: false })
      .limit(50);

    if (error) {
      console.warn("Admin leads query failed:", error.message);
      return NextResponse.json({
        configured: true,
        leads: [] as AdminLeadRow[],
        error: "Could not load leads from Supabase right now.",
      });
    }

    return NextResponse.json({
      configured: true,
      leads: (data ?? []) as AdminLeadRow[],
    });
  } catch (err) {
    console.warn("Admin leads query threw:", err);
    return NextResponse.json({
      configured: true,
      leads: [] as AdminLeadRow[],
      error: "Unexpected error querying Supabase.",
    });
  }
}
