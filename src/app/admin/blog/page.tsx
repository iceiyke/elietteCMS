import React from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Blog & Publishing CMS — Admin Portal",
};
import { desc, asc } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import { blogPosts, blogCategories } from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { AdminShell } from "@/components/admin/AdminShell";
import { BlogManager } from "@/components/admin/BlogManager";

export const dynamic = "force-dynamic";

export default async function AdminBlogPage() {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");

  const canManage = hasRolePermission(admin.role, [
    "SUPER_ADMIN",
    "CONTENT_EDITOR",
  ]);

  await ensureDatabaseInitialized();
  const [posts, categories] = canManage
    ? await Promise.all([
        db.select().from(blogPosts).orderBy(desc(blogPosts.updatedAt)),
        db.select().from(blogCategories).orderBy(asc(blogCategories.name)),
      ])
    : [[], []];

  return (
    <AdminShell admin={admin}>
      <div className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
            Editorial Management
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-navy-950">
            Blog & Insights Publishing
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Compose, edit, configure SEO metadata, and publish corporate
            articles.
          </p>
        </div>

        {!canManage ? (
          <div className="rounded-sm border border-amber-300 bg-amber-50 p-6 text-sm text-amber-900">
            Your role (<strong>{admin.role}</strong>) does not have editorial
            publishing privileges.
          </div>
        ) : (
          <BlogManager
            initialPosts={posts}
            categories={categories}
            defaultAuthorName={admin.fullName}
          />
        )}
      </div>
    </AdminShell>
  );
}
