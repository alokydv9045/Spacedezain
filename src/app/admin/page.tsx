import React, { Suspense } from "react";
import { io } from "next/cache";
import { redirect } from "next/navigation";
import { getAdminSessionUser } from "@/lib/admin-auth";
import { AdminConsole, type IntegrationHealth } from "@/components/admin/admin-console";

async function AdminGate() {
  await io();
  const operator = await getAdminSessionUser();
  if (!operator) {
    redirect("/admin/login");
  }

  const health: IntegrationHealth = {
    whatsappCallMeBot: Boolean(process.env.CALLMEBOT_PHONE && process.env.CALLMEBOT_API_KEY),
    emailResend: Boolean(process.env.RESEND_API_KEY && process.env.LEAD_NOTIFY_EMAIL),
    emailWeb3Forms: Boolean(process.env.WEB3FORMS_ACCESS_KEY),
    customAdminPassword: Boolean(process.env.ADMIN_USERNAME && process.env.ADMIN_PASSWORD),
  };

  return <AdminConsole operator={operator} health={health} />;
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center text-sm text-[var(--text-muted)]">
          Verifying admin session...
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}
