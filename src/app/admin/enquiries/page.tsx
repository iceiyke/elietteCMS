import React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Enquiries Inbox — Admin Portal",
};
import { desc } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import { enquiries } from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { EnquiriesManager } from "@/components/admin/EnquiriesManager";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  const canView = hasRolePermission(admin.role, [
    "SUPER_ADMIN",
    "SALES_MANAGER",
    "ANALYST",
  ]);

  await ensureDatabaseInitialized();
  const rows = canView
    ? await db.select().from(enquiries).orderBy(desc(enquiries.createdAt))
    : [];

  return (
    <AdminShell admin={admin}>
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
            Client Intake Desk
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-navy-950">
            Submitted Enquiries
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Inspect division-specific mandate specifications and triage
            submission statuses.
          </p>
        </div>

        {!canView ? (
          <div className="rounded-sm border border-amber-300 bg-amber-50 p-6 text-sm text-amber-900">
            Your role (<strong>{admin.role}</strong>) does not have permission
            to view commercial enquiries.
          </div>
        ) : (
          <EnquiriesManager
            initialEnquiries={rows}
            canEdit={hasRolePermission(admin.role, [
              "SUPER_ADMIN",
              "SALES_MANAGER",
            ])}
          />
        )}
      </div>
    </AdminShell>
  );
}
