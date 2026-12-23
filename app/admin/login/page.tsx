import { redirect } from "next/navigation";
import { isAdminAuthenticated, isAdminPasswordConfigured } from "@/lib/server/admin-auth";
import AdminLoginForm from "@/components/admin/AdminLoginForm";

export const dynamic = "force-dynamic";

export default function AdminLoginPage() {
  if (isAdminAuthenticated()) {
    redirect("/admin");
  }

  return <AdminLoginForm isConfigured={isAdminPasswordConfigured()} />;
}
