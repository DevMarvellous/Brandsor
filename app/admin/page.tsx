import { redirect } from "next/navigation";
import { isAdminAuthenticated, isAdminPasswordConfigured } from "@/lib/server/admin-auth";
import { getIndexNowKey } from "@/lib/indexnow";
import BrandsorAdminApp, { type AdminSystemHealth } from "@/components/admin/BrandsorAdminApp";

export const dynamic = "force-dynamic";

export default function AdminDashboardPage() {
  if (!isAdminAuthenticated()) {
    redirect("/admin/login");
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? "";

  // Strictly non-secret boolean health flags and public studio email
  const health: AdminSystemHealth = {
    hasAdminPassword: isAdminPasswordConfigured(),
    hasBrevo: Boolean(process.env.BREVO_API_KEY?.trim()),
    hasResend: Boolean(process.env.RESEND_API_KEY?.trim()),
    hasSupabase: Boolean(
      supabaseUrl &&
        supabaseKey &&
        !supabaseUrl.includes("placeholder.supabase.co") &&
        supabaseKey !== "placeholder-service-role-key"
    ),
    adminEmail: (process.env.ADMIN_NOTIFICATION_EMAIL || "brandsorhq@gmail.com").trim(),
    indexNowKeyFile: `/${getIndexNowKey()}.txt`,
  };

  return <BrandsorAdminApp health={health} />;
}
