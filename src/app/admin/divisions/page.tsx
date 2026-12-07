import React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Business Divisions Manager — Admin Portal",
};
import { asc } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import { businessDivisions } from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { DivisionsManager } from "@/components/admin/DivisionsManager";

export const dynamic = "force-dynamic";

export default async function AdminDivisionsPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  const isSuper = hasRolePermission(admin.role, ["SUPER_ADMIN"]);
  await ensureDatabaseInitialized();
  const rows = isSuper
    ? await db
        .select()
        .from(businessDivisions)
        .orderBy(asc(businessDivisions.sortOrder))
    : [];

  return (
    <AdminShell admin={admin}>
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
            Operating Structure
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-navy-950">
            Business Divisions Configuration
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage narratives, positioning, and publication status of Eliette
            Company Limited&apos;s operating divisions.
          </p>
        </div>

        {!isSuper ? (
          <div className="rounded-sm border border-amber-300 bg-amber-50 p-6 text-sm text-amber-900">
            Only <strong>SUPER_ADMIN</strong> accounts can modify Business
            Divisions configuration.
          </div>
        ) : (
          <DivisionsManager initialDivisions={rows} />
        )}
      </div>
    </AdminShell>
  );
}
