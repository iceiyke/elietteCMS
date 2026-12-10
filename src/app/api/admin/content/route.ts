import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import {
  siteContent,
  projects,
  jobs,
  businessDivisions,
} from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";
import type { LeadershipProfile } from "@/lib/leadership";
import { CMS_DEFAULTS_MAP } from "@/lib/cms-schema";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

async function requireEditor() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return {
      admin: null,
      errorResponse: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  if (!hasRolePermission(admin.role, ["SUPER_ADMIN", "CONTENT_EDITOR"])) {
    return {
      admin: null,
      errorResponse: NextResponse.json(
        { error: "Insufficient permissions to modify website content." },
        { status: 403 }
      ),
    };
  }
  return { admin, errorResponse: null };
}

export async function POST(request: NextRequest) {
  const { admin, errorResponse } = await requireEditor();
  if (!admin) return errorResponse!;

  const body = await request.json().catch(() => null);
  const target = body?.target;
  const now = new Date().toISOString();

  await ensureDatabaseInitialized();

  if (target === "project_create") {
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    if (!title) {
      return NextResponse.json(
        { error: "Project title is required." },
        { status: 400 }
      );
    }
    const divisionSlug =
      typeof body?.divisionSlug === "string" && body.divisionSlug.trim()
        ? body.divisionSlug.trim()
        : "automobile";
    const id = `proj-${crypto.randomUUID().slice(0, 8)}`;
    const slug = `${slugify(title) || "project"}-${crypto
      .randomBytes(2)
      .toString("hex")}`;

    const newProject = {
      id,
      slug,
      title,
      divisionId: null,
      divisionSlug,
      location:
        typeof body?.location === "string" && body.location.trim()
          ? body.location.trim()
          : "Nigeria / International",
      isPlaceholder: Boolean(body?.isPlaceholder),
      summary:
        typeof body?.summary === "string" && body.summary.trim()
          ? body.summary.trim()
          : "Executive project summary.",
      challenge:
        typeof body?.challenge === "string" && body.challenge.trim()
          ? body.challenge.trim()
          : "Mandate context and operational requirements.",
      solution:
        typeof body?.solution === "string" && body.solution.trim()
          ? body.solution.trim()
          : "Structured execution methodology.",
      outcome:
        typeof body?.outcome === "string" && body.outcome.trim()
          ? body.outcome.trim()
          : "Verified commercial deliverables.",
      coverImageUrl:
        typeof body?.coverImageUrl === "string" && body.coverImageUrl.trim()
          ? body.coverImageUrl.trim()
          : "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
      status: body?.status === "DRAFT" ? "DRAFT" : "PUBLISHED",
      updatedAt: now,
    };

    await db.insert(projects).values(newProject);
    await recordAuditLog({
      userId: admin.id,
      actorEmail: admin.email,
      action: "PROJECT_CREATED",
      entityType: "PROJECT",
      entityId: id,
      metadata: { title, slug },
    });

    return NextResponse.json({ success: true, project: newProject }, { status: 201 });
  }

  if (target === "job_create") {
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    if (!title) {
      return NextResponse.json(
        { error: "Role title is required." },
        { status: 400 }
      );
    }
    const id = `job-${crypto.randomUUID().slice(0, 8)}`;
    const slug = `${slugify(title) || "role"}-${crypto
      .randomBytes(2)
      .toString("hex")}`;

    const requirementsArray = Array.isArray(body?.requirements)
      ? body.requirements
          .map((r: unknown) => (typeof r === "string" ? r.trim() : ""))
          .filter(Boolean)
      : [];

    const newJob = {
      id,
      slug,
      title,
      divisionName:
        typeof body?.divisionName === "string" && body.divisionName.trim()
          ? body.divisionName.trim()
          : "Corporate & Multi-Divisional",
      location:
        typeof body?.location === "string" && body.location.trim()
          ? body.location.trim()
          : "Arepo / Lagos, Nigeria",
      employmentType:
        typeof body?.employmentType === "string" && body.employmentType.trim()
          ? body.employmentType.trim()
          : "Full-Time",
      summary:
        typeof body?.summary === "string" && body.summary.trim()
          ? body.summary.trim()
          : "Role overview and commercial mandate.",
      description:
        typeof body?.description === "string" && body.description.trim()
          ? body.description.trim()
          : "Detailed responsibilities and execution standards.",
      requirementsJson: JSON.stringify(requirementsArray),
      isPlaceholder: Boolean(body?.isPlaceholder),
      status:
        body?.status === "CLOSED" || body?.status === "DRAFT"
          ? body.status
          : "OPEN",
      updatedAt: now,
    };

    await db.insert(jobs).values(newJob);
    await recordAuditLog({
      userId: admin.id,
      actorEmail: admin.email,
      action: "JOB_CREATED",
      entityType: "JOB",
      entityId: id,
      metadata: { title, slug },
    });

    return NextResponse.json({ success: true, job: newJob }, { status: 201 });
  }

  return NextResponse.json({ error: "Unknown create target." }, { status: 400 });
}

export async function PATCH(request: NextRequest) {
  const { admin, errorResponse } = await requireEditor();
  if (!admin) return errorResponse!;

  const body = await request.json().catch(() => null);
  const target = body?.target;
  const now = new Date().toISOString();

  await ensureDatabaseInitialized();

  // 1. Single CMS Field Upsert (supports intentionally clearing optional text to "")
  if (target === "site_content") {
    const key = typeof body?.key === "string" ? body.key.trim() : "";
    const value = typeof body?.value === "string" ? body.value : "";
    const isPlaceholder = Boolean(body?.isPlaceholder);

    if (!key) {
      return NextResponse.json(
        { error: "Content key is required." },
        { status: 400 }
      );
    }

    const meta = CMS_DEFAULTS_MAP[key];
    const section = meta?.group || body?.section || "Website Content";
    const label = meta?.label || body?.label || key;

    await db
      .insert(siteContent)
      .values({
        key,
        section,
        label,
        value,
        isPlaceholder,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: siteContent.key,
        set: { value, isPlaceholder, updatedAt: now },
      });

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

  // 2. Batch CMS Tab Save (saves an entire page tab in 1 click)
  if (target === "site_content_batch") {
    const entries = Array.isArray(body?.entries) ? body.entries : [];
    if (entries.length === 0) {
      return NextResponse.json(
        { error: "No content entries provided." },
        { status: 400 }
      );
    }

    for (const raw of entries) {
      const key = typeof raw?.key === "string" ? raw.key.trim() : "";
      if (!key) continue;
      const value = typeof raw?.value === "string" ? raw.value : "";
      const isPlaceholder = Boolean(raw?.isPlaceholder);
      const meta = CMS_DEFAULTS_MAP[key];
      const section = meta?.group || "Website Content";
      const label = meta?.label || key;

      await db
        .insert(siteContent)
        .values({
          key,
          section,
          label,
          value,
          isPlaceholder,
          updatedAt: now,
        })
        .onConflictDoUpdate({
          target: siteContent.key,
          set: { value, isPlaceholder, updatedAt: now },
        });
    }

    await recordAuditLog({
      userId: admin.id,
      actorEmail: admin.email,
      action: "SITE_CONTENT_BATCH_UPDATED",
      entityType: "SITE_CONTENT",
      entityId: typeof body?.tab === "string" ? body.tab : "batch",
      metadata: { count: entries.length },
    });

    return NextResponse.json({ success: true, count: entries.length });
  }

  // 3. Full Business Division Save (Narrative, Hero Image, Services, 4-Stage Process, 4 Pillars & Callout)
  if (target === "division_full") {
    const id = typeof body?.id === "string" ? body.id : "";
    const slug = typeof body?.slug === "string" ? body.slug : "";
    if (!id || !slug) {
      return NextResponse.json(
        { error: "Division ID and slug are required." },
        { status: 400 }
      );
    }

    const updates: Record<string, unknown> = { updatedAt: now };
    if (typeof body?.name === "string" && body.name.trim()) {
      updates.name = body.name.trim();
    }
    if (typeof body?.tagline === "string") {
      updates.tagline = body.tagline.trim();
    }
    if (typeof body?.summary === "string") {
      updates.summary = body.summary.trim();
    }
    if (typeof body?.overview === "string") {
      updates.overview = body.overview.trim();
    }
    if (typeof body?.heroImage === "string" && body.heroImage.trim()) {
      updates.heroImage = body.heroImage.trim();
    }
    if (typeof body?.isActive === "boolean") {
      updates.isActive = body.isActive;
    }
    if (Array.isArray(body?.services)) {
      updates.servicesJson = JSON.stringify(body.services);
    }
    if (Array.isArray(body?.processSteps)) {
      updates.processJson = JSON.stringify(body.processSteps);
    }

    await db
      .update(businessDivisions)
      .set(updates)
      .where(eq(businessDivisions.id, id));

    if (Array.isArray(body?.highlights)) {
      const hKey = `div.${slug}.highlights_json`;
      await db
        .insert(siteContent)
        .values({
          key: hKey,
          section: `Division: ${slug}`,
          label: `${slug} Strategic Highlights`,
          value: JSON.stringify(body.highlights),
          isPlaceholder: false,
          updatedAt: now,
        })
        .onConflictDoUpdate({
          target: siteContent.key,
          set: { value: JSON.stringify(body.highlights), updatedAt: now },
        });
    }

    if (body?.callout && typeof body.callout === "object") {
      const cKey = `div.${slug}.callout_json`;
      await db
        .insert(siteContent)
        .values({
          key: cKey,
          section: `Division: ${slug}`,
          label: `${slug} Callout Banner`,
          value: JSON.stringify(body.callout),
          isPlaceholder: false,
          updatedAt: now,
        })
        .onConflictDoUpdate({
          target: siteContent.key,
          set: { value: JSON.stringify(body.callout), updatedAt: now },
        });
    }

    await recordAuditLog({
      userId: admin.id,
      actorEmail: admin.email,
      action: "DIVISION_CONTENT_UPDATED",
      entityType: "BUSINESS_DIVISION",
      entityId: id,
      metadata: { slug },
    });

    return NextResponse.json({ success: true });
  }

  // 4. Project / Case Study Update
  if (target === "project") {
    const id = typeof body?.id === "string" ? body.id : "";
    if (!id) {
      return NextResponse.json(
        { error: "Project ID required." },
        { status: 400 }
      );
    }
    const updates: Record<string, unknown> = { updatedAt: now };
    if (typeof body?.title === "string" && body.title.trim()) {
      updates.title = body.title.trim();
    }
    if (typeof body?.divisionSlug === "string" && body.divisionSlug.trim()) {
      updates.divisionSlug = body.divisionSlug.trim();
    }
    if (typeof body?.summary === "string") {
      updates.summary = body.summary.trim();
    }
    if (typeof body?.location === "string") {
      updates.location = body.location.trim();
    }
    if (typeof body?.coverImageUrl === "string" && body.coverImageUrl.trim()) {
      updates.coverImageUrl = body.coverImageUrl.trim();
    }
    if (typeof body?.challenge === "string") {
      updates.challenge = body.challenge.trim();
    }
    if (typeof body?.solution === "string") {
      updates.solution = body.solution.trim();
    }
    if (typeof body?.outcome === "string") {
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

  // 5. Career Job Role Update
  if (target === "job") {
    const id = typeof body?.id === "string" ? body.id : "";
    if (!id) {
      return NextResponse.json({ error: "Job ID required." }, { status: 400 });
    }
    const updates: Record<string, unknown> = { updatedAt: now };
    if (typeof body?.title === "string" && body.title.trim()) {
      updates.title = body.title.trim();
    }
    if (typeof body?.divisionName === "string") {
      updates.divisionName = body.divisionName.trim();
    }
    if (typeof body?.location === "string") {
      updates.location = body.location.trim();
    }
    if (typeof body?.employmentType === "string") {
      updates.employmentType = body.employmentType.trim();
    }
    if (typeof body?.summary === "string") {
      updates.summary = body.summary.trim();
    }
    if (typeof body?.description === "string") {
      updates.description = body.description.trim();
    }
    if (Array.isArray(body?.requirements)) {
      updates.requirementsJson = JSON.stringify(
        body.requirements
          .map((r: unknown) => (typeof r === "string" ? r.trim() : ""))
          .filter(Boolean)
      );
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

  // 6. Executive Leadership & Directorate Section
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
      .filter(
        (p: LeadershipProfile) =>
          p.roleTitle.length > 0 || p.fullName.length > 0
      );

    const anyProfilePlaceholder = sanitizedProfiles.some(
      (p) => p.isPlaceholder
    );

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

  return NextResponse.json(
    { error: "Unknown content target." },
    { status: 400 }
  );
}

export async function DELETE(request: NextRequest) {
  const { admin, errorResponse } = await requireEditor();
  if (!admin) return errorResponse!;

  const body = await request.json().catch(() => null);
  const target = body?.target;
  const id = typeof body?.id === "string" ? body.id : "";

  if (!id) {
    return NextResponse.json({ error: "Record ID required." }, { status: 400 });
  }

  await ensureDatabaseInitialized();

  if (target === "project_delete") {
    await db.delete(projects).where(eq(projects.id, id));
    await recordAuditLog({
      userId: admin.id,
      actorEmail: admin.email,
      action: "PROJECT_DELETED",
      entityType: "PROJECT",
      entityId: id,
    });
    return NextResponse.json({ success: true });
  }

  if (target === "job_delete") {
    await db.delete(jobs).where(eq(jobs.id, id));
    await recordAuditLog({
      userId: admin.id,
      actorEmail: admin.email,
      action: "JOB_DELETED",
      entityType: "JOB",
      entityId: id,
    });
    return NextResponse.json({ success: true });
  }

  return NextResponse.json(
    { error: "Unknown delete target." },
    { status: 400 }
  );
}
