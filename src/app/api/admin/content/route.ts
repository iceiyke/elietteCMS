import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import { siteContent, projects, jobs } from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";
import type { LeadershipProfile } from "@/lib/leadership";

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
    if (typeof body?.coverImageUrl === "string" && body.coverImageUrl.trim()) {
      updates.coverImageUrl = body.coverImageUrl.trim();
    }
    if (typeof body?.challenge === "string" && body.challenge.trim()) {
      updates.challenge = body.challenge.trim();
    }
    if (typeof body?.solution === "string" && body.solution.trim()) {
      updates.solution = body.solution.trim();
    }
    if (typeof body?.outcome === "string" && body.outcome.trim()) {
      updates.outcome = body.outcome.trim();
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

  if (target === "leadership_section") {
    const visibility = body?.visibility === "HIDDEN" ? "HIDDEN" : "VISIBLE";
    const notice = typeof body?.notice === "string" ? body.notice.trim() : "";
    const showPlaceholderBanner = Boolean(body?.showPlaceholderBanner);
    const rawProfiles = Array.isArray(body?.profiles) ? body.profiles : [];

    const sanitizedProfiles: LeadershipProfile[] = rawProfiles
      .filter((p: unknown) => p && typeof p === "object")
      .map((p: Record<string, unknown>, idx: number) => ({
        id:
          typeof p.id === "string" && p.id.trim()
            ? p.id.trim()
            : `exec-${Date.now()}-${idx}`,
        fullName: typeof p.fullName === "string" ? p.fullName.trim() : "",
        roleTitle: typeof p.roleTitle === "string" ? p.roleTitle.trim() : "",
        bio: typeof p.bio === "string" ? p.bio.trim() : "",
        imageUrl: typeof p.imageUrl === "string" ? p.imageUrl.trim() : "",
        isPlaceholder: Boolean(p.isPlaceholder),
      }))
      .filter((p: LeadershipProfile) => p.roleTitle.length > 0 || p.fullName.length > 0);

    const anyProfilePlaceholder = sanitizedProfiles.some((p) => p.isPlaceholder);

    const entries = [
      {
        key: "about.leadership_visibility",
        section: "About Us",
        label: "Executive Leadership Section Visibility",
        value: visibility,
        isPlaceholder: false,
        updatedAt: now,
      },
      {
        key: "about.leadership_notice",
        section: "About Us",
        label: "Executive Leadership Intro Text",
        value: notice,
        isPlaceholder: showPlaceholderBanner,
        updatedAt: now,
      },
      {
        key: "about.leadership_profiles",
        section: "About Us",
        label: "Executive Leadership & Directorate Profiles",
        value: JSON.stringify(sanitizedProfiles),
        isPlaceholder: anyProfilePlaceholder,
        updatedAt: now,
      },
    ];

    for (const entry of entries) {
      await db
        .insert(siteContent)
        .values(entry)
        .onConflictDoUpdate({
          target: siteContent.key,
          set: {
            value: entry.value,
            isPlaceholder: entry.isPlaceholder,
            updatedAt: now,
          },
        });
    }

    await recordAuditLog({
      userId: admin.id,
      actorEmail: admin.email,
      action: "LEADERSHIP_SECTION_UPDATED",
      entityType: "SITE_CONTENT",
      entityId: "about.leadership",
      metadata: {
        visibility,
        profileCount: sanitizedProfiles.length,
        showPlaceholderBanner,
      },
    });

    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Unknown content target." }, { status: 400 });
}
