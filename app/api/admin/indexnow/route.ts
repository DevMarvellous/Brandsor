import { NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/server/admin-auth";
import { BRANDSOR_SITE_URL, getIndexNowKey, pingIndexNow } from "@/lib/indexnow";

export const dynamic = "force-dynamic";

export async function POST() {
  const denied = requireAdminAuth();
  if (denied) return denied;

  const result = await pingIndexNow();
  const key = getIndexNowKey();

  return NextResponse.json(
    {
      ...result,
      keyLocation: `${BRANDSOR_SITE_URL}/${key}.txt`,
      pingedAt: new Date().toISOString(),
    },
    { status: result.ok ? 200 : 502 }
  );
}
