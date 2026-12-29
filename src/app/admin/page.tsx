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
        <div
          className="min-h-screen bg-[var(--bg)] py-8 px-4 sm:px-6 lg:px-8"
          role="status"
          aria-label="Loading admin dashboard"
        >
          <div className="mx-auto max-w-7xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="h-10 w-60 rounded-xl bg-[var(--surface)] border border-[var(--border)] animate-pulse" />
              <div className="h-10 w-36 rounded-xl bg-[var(--plum-100)]/60 animate-pulse" />
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-24 rounded-2xl border border-[var(--border)] bg-[var(--surface)] animate-pulse"
                />
              ))}
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
              <div className="h-9 w-full max-w-md rounded-xl bg-[var(--bg)] animate-pulse" />
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="h-12 w-full rounded-xl bg-[var(--bg)] animate-pulse" />
              ))}
            </div>
          </div>
        </div>
      }
    >
      <AdminGate />
    </Suspense>
  );
}
