import React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { asc } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import {
  siteContent,
  projects,
  jobs,
  businessDivisions,
} from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { ContentManager } from "@/components/admin/ContentManager";

export const metadata: Metadata = {
  title: "Website Content Manager — Admin Portal",
};

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  const canManage = hasRolePermission(admin.role, [
    "SUPER_ADMIN",
    "CONTENT_EDITOR",
  ]);

  await ensureDatabaseInitialized();
  const [rows, divisionRows, projectRows, jobRows] = canManage
    ? await Promise.all([
        db.select().from(siteContent).orderBy(asc(siteContent.section)),
        db
          .select()
          .from(businessDivisions)
          .orderBy(asc(businessDivisions.sortOrder)),
        db.select().from(projects).orderBy(asc(projects.divisionSlug)),
        db.select().from(jobs).orderBy(asc(jobs.title)),
      ])
    : [[], [], [], []];

  return (
    <AdminShell admin={admin}>
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
            100% Dynamic Enterprise CMS
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-navy-950">
            Website Content &amp; Section Manager
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Edit, format, toggle visibility, upload images, or clear any text
            block across every page of the Eliette Company Limited website—zero
            hardcoded static copy.
          </p>
        </div>

        {!canManage ? (
          <div className="rounded-sm border border-amber-300 bg-amber-50 p-6 text-sm text-amber-900">
            Your role (<strong>{admin.role}</strong>) does not have permission
            to modify website content.
          </div>
        ) : (
          <ContentManager
            items={rows}
            initialDivisions={divisionRows}
            initialProjects={projectRows}
            initialJobs={jobRows}
          />
        )}
      </div>
    </AdminShell>
  );
}
