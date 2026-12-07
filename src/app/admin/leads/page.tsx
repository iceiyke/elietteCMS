import React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Customer Leads CRM — Admin Portal",
};
import { desc } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import { leads } from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { LeadsManager } from "@/components/admin/LeadsManager";

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  const canView = hasRolePermission(admin.role, [
    "SUPER_ADMIN",
    "SALES_MANAGER",
    "ANALYST",
  ]);

  await ensureDatabaseInitialized();
  const rows = canView
    ? await db.select().from(leads).orderBy(desc(leads.updatedAt))
    : [];

  return (
    <AdminShell admin={admin}>
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
            Commercial Pipeline
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-navy-950">
            Customer Leads CRM
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track commercial opportunities from initial contact through proposal
            and deal closure.
          </p>
        </div>

        {!canView ? (
          <div className="rounded-sm border border-amber-300 bg-amber-50 p-6 text-sm text-amber-900">
            Your role (<strong>{admin.role}</strong>) does not have access to
            the Customer Leads pipeline.
          </div>
        ) : (
          <LeadsManager
            initialLeads={rows}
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
