import React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Users, RBAC & Audit Logs — Admin Portal",
};
import { desc } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import { users, auditLogs } from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { UsersAuditManager } from "@/components/admin/UsersAuditManager";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  const isSuper = hasRolePermission(admin.role, ["SUPER_ADMIN"]);
  await ensureDatabaseInitialized();

  const [usersList, logs] = isSuper
    ? await Promise.all([
        db
          .select({
            id: users.id,
            email: users.email,
            fullName: users.fullName,
            role: users.role,
            isActive: users.isActive,
            createdAt: users.createdAt,
          })
          .from(users)
          .orderBy(desc(users.createdAt)),
        db
          .select()
          .from(auditLogs)
          .orderBy(desc(auditLogs.createdAt))
          .limit(30),
      ])
    : [[], []];

  return (
    <AdminShell admin={admin}>
      <div className="space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
            Security & Access Governance
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-navy-950">
            Role-Based Access Control & Audit Logs
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Provision staff accounts with least-privilege roles and review
            immutable security logs.
          </p>
        </div>

        {!isSuper ? (
          <div className="rounded-sm border border-amber-300 bg-amber-50 p-6 text-sm text-amber-900">
            Only <strong>SUPER_ADMIN</strong> accounts can access User & Security
            Administration.
          </div>
        ) : (
          <>
            <UsersAuditManager
              usersList={usersList}
              currentAdminId={admin.id}
            />

            <div className="rounded-sm border border-navy-900/15 bg-white p-6 shadow-sm">
              <h2 className="font-serif text-xl font-bold text-navy-950">
                Security Audit Trail (Latest 30 Events)
              </h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-ivory-200 text-slate-500 uppercase">
                    <tr>
                      <th className="py-2 pr-4">Timestamp</th>
                      <th className="py-2 pr-4">Actor</th>
                      <th className="py-2 pr-4">Action</th>
                      <th className="py-2 pr-4">Entity</th>
                      <th className="py-2">Metadata</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ivory-100 text-slate-700">
                    {logs.map((log) => (
                      <tr key={log.id}>
                        <td className="py-2 pr-4 font-mono text-[11px]">
                          {new Date(log.createdAt).toLocaleString()}
                        </td>
                        <td className="py-2 pr-4 font-medium text-navy-950">
                          {log.actorEmail}
                        </td>
                        <td className="py-2 pr-4 font-semibold">{log.action}</td>
                        <td className="py-2 pr-4">{log.entityType}</td>
                        <td className="py-2 font-mono text-[11px] text-slate-500">
                          {log.metadataJson}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </AdminShell>
  );
}
