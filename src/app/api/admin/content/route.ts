import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import { siteContent, projects, jobs } from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

export async function PATCH(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasRolePermission(admin.role, ["SUPER_ADMIN", "CONTENT_EDITOR"])) {
    return NextResponse.json(
      { error: "Insufficient permissions to modify website content." },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const target = body?.target;
  const now = new Date().toISOString();

  await ensureDatabaseInitialized();

  if (target === "site_content") {
    const key = typeof body?.key === "string" ? body.key : "";
    const value = typeof body?.value === "string" ? body.value.trim() : "";
    const isPlaceholder = Boolean(body?.isPlaceholder);

    if (!key || !value) {
      return NextResponse.json(
        { error: "Content key and non-empty value are required." },
        { status: 400 }
      );
    }

    await db
      .update(siteContent)
      .set({ value, isPlaceholder, updatedAt: now })
      .where(eq(siteContent.key, key));

    await recordAuditLog({
      userId: admin.id,
      actorEmail: admin.email,
      action: "SITE_CONTENT_UPDATED",
      entityType: "SITE_CONTENT",
      entityId: key,
      metadata: { isPlaceholder },
    });

    return NextResponse.json({ success: true });
  }

  if (target === "project") {
    const id = typeof body?.id === "string" ? body.id : "";
    if (!id) {
      return NextResponse.json({ error: "Project ID required." }, { status: 400 });
    }
    const updates: Record<string, unknown> = { updatedAt: now };
    if (typeof body?.title === "string" && body.title.trim()) {
      updates.title = body.title.trim();
    }
    if (typeof body?.summary === "string" && body.summary.trim()) {
      updates.summary = body.summary.trim();
    }
    if (typeof body?.location === "string" && body.location.trim()) {
      updates.location = body.location.trim();
    }
    if (typeof body?.isPlaceholder === "boolean") {
      updates.isPlaceholder = body.isPlaceholder;
    }
    if (body?.status === "PUBLISHED" || body?.status === "DRAFT") {
      updates.status = body.status;
    }

    await db.update(projects).set(updates).where(eq(projects.id, id));
    await recordAuditLog({
      userId: admin.id,
      actorEmail: admin.email,
      action: "PROJECT_UPDATED",
      entityType: "PROJECT",
      entityId: id,
    });
    return NextResponse.json({ success: true });
  }

  if (target === "job") {
    const id = typeof body?.id === "string" ? body.id : "";
    if (!id) {
      return NextResponse.json({ error: "Job ID required." }, { status: 400 });
    }
    const updates: Record<string, unknown> = { updatedAt: now };
    if (typeof body?.title === "string" && body.title.trim()) {
      updates.title = body.title.trim();
    }
    if (typeof body?.isPlaceholder === "boolean") {
      updates.isPlaceholder = body.isPlaceholder;
    }
    if (
      body?.status === "OPEN" ||
      body?.status === "CLOSED" ||
      body?.status === "DRAFT"
    ) {
      updates.status = body.status;
    }

    await db.update(jobs).set(updates).where(eq(jobs.id, id));
    await recordAuditLog({
      userId: admin.id,
      actorEmail: admin.email,
      action: "JOB_POSTING_UPDATED",
      entityType: "JOB",
      entityId: id,
    });
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Unknown content target." }, { status: 400 });
}
