import React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Executive Admin Overview & Analytics",
};
import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import {
  BarChart3,
  Inbox,
  Users,
  FileText,
  Activity,
  ArrowUpRight,
} from "lucide-react";
import { db, ensureDatabaseInitialized } from "@/db";
import {
  analyticsEvents,
  enquiries,
  leads,
  blogPosts,
  auditLogs,
} from "@/db/schema";
import { getCurrentAdmin } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  await ensureDatabaseInitialized();

  const [allEvents, allEnquiries, allLeads, allPosts, recentAudits] =
    await Promise.all([
      db.select().from(analyticsEvents),
      db.select().from(enquiries).orderBy(desc(enquiries.createdAt)),
      db.select().from(leads),
      db
        .select()
        .from(blogPosts)
        .where(eq(blogPosts.status, "PUBLISHED")),
      db
        .select()
        .from(auditLogs)
        .orderBy(desc(auditLogs.createdAt))
        .limit(8),
    ]);

  const pageViews = allEvents.filter((e) => e.eventType === "PAGE_VIEW");

  // Top Pages breakdown
  const pageCountMap: Record<string, number> = {};
  const deviceCountMap: Record<string, number> = {
    desktop: 0,
    mobile: 0,
    tablet: 0,
  };
  for (const pv of pageViews) {
    pageCountMap[pv.path] = (pageCountMap[pv.path] || 0) + 1;
    deviceCountMap[pv.deviceType] = (deviceCountMap[pv.deviceType] || 0) + 1;
  }
  const topPages = Object.entries(pageCountMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  // Enquiries by type
  const enquiryByType: Record<string, number> = {
    AUTOMOBILE: 0,
    CONSULTANCY: 0,
    SOLAR: 0,
    IMPORT_EXPORT: 0,
    GENERAL: 0,
  };
  for (const enq of allEnquiries) {
    enquiryByType[enq.enquiryType] = (enquiryByType[enq.enquiryType] || 0) + 1;
  }

  return (
    <AdminShell admin={admin}>
      <div className="space-y-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
            Executive Command Center
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-navy-950">
            Operations & Website Analytics Overview
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Signed in as <strong>{admin.fullName}</strong> ({admin.role}).
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-sm border border-navy-900/12 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Recorded Page Views
              </span>
              <BarChart3 className="h-5 w-5 text-gold-600" />
            </div>
            <p className="mt-3 font-serif text-3xl font-bold text-navy-950">
              {pageViews.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              First-party privacy-safe telemetry
            </p>
          </div>

          <div className="rounded-sm border border-navy-900/12 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Enquiries
              </span>
              <Inbox className="h-5 w-5 text-gold-600" />
            </div>
            <p className="mt-3 font-serif text-3xl font-bold text-navy-950">
              {allEnquiries.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {allEnquiries.filter((e) => e.status === "NEW").length} awaiting
              initial triage
            </p>
          </div>

          <div className="rounded-sm border border-navy-900/12 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Customer Leads CRM
              </span>
              <Users className="h-5 w-5 text-gold-600" />
            </div>
            <p className="mt-3 font-serif text-3xl font-bold text-navy-950">
              {allLeads.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {
                allLeads.filter(
                  (l) => l.stage !== "LOST" && l.stage !== "WON"
                ).length
              }{" "}
              active pipeline opportunities
            </p>
          </div>

          <div className="rounded-sm border border-navy-900/12 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Published Articles
              </span>
              <FileText className="h-5 w-5 text-gold-600" />
            </div>
            <p className="mt-3 font-serif text-3xl font-bold text-navy-950">
              {allPosts.length}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Live in Blog & Insights
            </p>
          </div>
        </div>

        {/* Analytics Panels */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Top Visited Pages */}
          <div className="lg:col-span-6 rounded-sm border border-navy-900/12 bg-white p-6 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-navy-950">
              Top Visited Pages
            </h2>
            <p className="text-xs text-slate-500">
              Cumulative page views by public route
            </p>

            {topPages.length === 0 ? (
              <p className="mt-6 text-sm text-slate-500">
                Page view events will appear here as visitors browse public
                routes.
              </p>
            ) : (
              <div className="mt-5 space-y-3">
                {topPages.map(([routePath, views]) => {
                  const pct = Math.min(
                    100,
                    Math.round((views / Math.max(1, pageViews.length)) * 100)
                  );
                  return (
                    <div key={routePath} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-medium text-navy-900">
                          {routePath}
                        </span>
                        <span className="font-semibold text-slate-600">
                          {views} views ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-ivory-100 overflow-hidden">
                        <div
                          className="h-full bg-navy-900"
                          style={{ width: `${Math.max(6, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 border-t border-ivory-200 pt-4 flex flex-wrap gap-4 text-xs text-slate-600">
              <span>
                <strong>Desktop:</strong> {deviceCountMap.desktop || 0}
              </span>
              <span>
                <strong>Mobile:</strong> {deviceCountMap.mobile || 0}
              </span>
              <span>
                <strong>Tablet:</strong> {deviceCountMap.tablet || 0}
              </span>
            </div>
          </div>

          {/* Enquiries by Business Division */}
          <div className="lg:col-span-6 rounded-sm border border-navy-900/12 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl font-bold text-navy-950">
                  Enquiries by Commercial Desk
                </h2>
                <p className="text-xs text-slate-500">
                  Distribution across all five intake forms
                </p>
              </div>
              <Link
                href="/admin/enquiries"
                className="inline-flex items-center gap-1 text-xs font-semibold text-navy-950 hover:text-gold-700"
              >
                <span>Open Inbox</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-5 space-y-3">
              {Object.entries(enquiryByType).map(([type, total]) => (
                <div
                  key={type}
                  className="flex items-center justify-between rounded-sm border border-ivory-200 bg-ivory-50/60 px-4 py-2.5 text-xs"
                >
                  <span className="font-semibold text-navy-950">
                    {type.replace("_", " ")}
                  </span>
                  <span className="rounded-sm bg-navy-950 px-2.5 py-0.5 font-mono font-bold text-gold-300">
                    {total}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Security & Activity Audit Feed */}
        <div className="rounded-sm border border-navy-900/12 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-gold-600" />
            <h2 className="font-serif text-xl font-bold text-navy-950">
              Recent Administrative Audit Trail
            </h2>
          </div>

          {recentAudits.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">
              No administrative actions logged yet.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-ivory-200 text-slate-500 uppercase">
                  <tr>
                    <th className="py-2 pr-4">Timestamp</th>
                    <th className="py-2 pr-4">Actor</th>
                    <th className="py-2 pr-4">Action</th>
                    <th className="py-2">Entity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-100 text-slate-700">
                  {recentAudits.map((log) => (
                    <tr key={log.id}>
                      <td className="py-2.5 pr-4 font-mono text-[11px]">
                        {new Date(log.createdAt).toLocaleString()}
                      </td>
                      <td className="py-2.5 pr-4 font-medium text-navy-950">
                        {log.actorEmail}
                      </td>
                      <td className="py-2.5 pr-4">
                        <span className="rounded-sm bg-ivory-100 px-2 py-0.5 font-semibold text-navy-900">
                          {log.action}
                        </span>
                      </td>
                      <td className="py-2.5">{log.entityType}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
