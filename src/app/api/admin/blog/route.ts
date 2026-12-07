import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import { blogPosts } from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

function estimateReadingTime(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

export async function POST(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasRolePermission(admin.role, ["SUPER_ADMIN", "CONTENT_EDITOR"])) {
    return NextResponse.json(
      { error: "Insufficient permissions to publish blog articles." },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const excerpt = typeof body?.excerpt === "string" ? body.excerpt.trim() : "";
  const contentMarkdown =
    typeof body?.contentMarkdown === "string"
      ? body.contentMarkdown.trim()
      : "";
  const categoryId =
    typeof body?.categoryId === "string" && body.categoryId
      ? body.categoryId
      : null;
  const coverImageUrl =
    typeof body?.coverImageUrl === "string" && body.coverImageUrl.trim()
      ? body.coverImageUrl.trim()
      : "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80";
  const authorDisplayName =
    typeof body?.authorDisplayName === "string" &&
    body.authorDisplayName.trim()
      ? body.authorDisplayName.trim()
      : admin.fullName;
  const authorRole =
    typeof body?.authorRole === "string" && body.authorRole.trim()
      ? body.authorRole.trim()
      : "Eliette Editorial Desk";
  const seoTitle =
    typeof body?.seoTitle === "string" ? body.seoTitle.trim() : "";
  const seoDescription =
    typeof body?.seoDescription === "string" ? body.seoDescription.trim() : "";
  const status =
    body?.status === "DRAFT" || body?.status === "ARCHIVED"
      ? body.status
      : "PUBLISHED";

  if (!title || !excerpt || !contentMarkdown) {
    return NextResponse.json(
      { error: "Title, excerpt, and Markdown article content are required." },
      { status: 400 }
    );
  }

  const baseSlug =
    typeof body?.slug === "string" && body.slug.trim()
      ? slugify(body.slug)
      : slugify(title);
  const finalSlug = `${baseSlug || "article"}-${crypto
    .randomBytes(2)
    .toString("hex")}`;

  await ensureDatabaseInitialized();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  await db.insert(blogPosts).values({
    id,
    slug: finalSlug,
    title,
    excerpt,
    contentMarkdown,
    coverImageUrl,
    categoryId,
    authorId: admin.id,
    authorDisplayName,
    authorRole,
    isPlaceholder: false,
    status,
    seoTitle: seoTitle || title,
    seoDescription: seoDescription || excerpt,
    readingTimeMins: estimateReadingTime(contentMarkdown),
    publishedAt: status === "PUBLISHED" ? now : null,
    createdAt: now,
    updatedAt: now,
  });

  await recordAuditLog({
    userId: admin.id,
    actorEmail: admin.email,
    action: "BLOG_POST_CREATED",
    entityType: "BLOG_POST",
    entityId: id,
    metadata: { title, slug: finalSlug, status },
  });

  return NextResponse.json(
    { success: true, id, slug: finalSlug },
    { status: 201 }
  );
}

export async function PATCH(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasRolePermission(admin.role, ["SUPER_ADMIN", "CONTENT_EDITOR"])) {
    return NextResponse.json(
      { error: "Insufficient permissions to edit blog articles." },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const id = typeof body?.id === "string" ? body.id : "";
  if (!id) {
    return NextResponse.json(
      { error: "Article ID is required." },
      { status: 400 }
    );
  }

  const now = new Date().toISOString();
  const updates: Record<string, unknown> = { updatedAt: now };

  if (typeof body?.title === "string" && body.title.trim()) {
    updates.title = body.title.trim();
  }
  if (typeof body?.excerpt === "string" && body.excerpt.trim()) {
    updates.excerpt = body.excerpt.trim();
  }
  if (
    typeof body?.contentMarkdown === "string" &&
    body.contentMarkdown.trim()
  ) {
    updates.contentMarkdown = body.contentMarkdown.trim();
    updates.readingTimeMins = estimateReadingTime(body.contentMarkdown);
  }
  if (typeof body?.categoryId === "string") {
    updates.categoryId = body.categoryId || null;
  }
  if (typeof body?.coverImageUrl === "string" && body.coverImageUrl.trim()) {
    updates.coverImageUrl = body.coverImageUrl.trim();
  }
  if (typeof body?.seoTitle === "string") {
    updates.seoTitle = body.seoTitle.trim();
  }
  if (typeof body?.seoDescription === "string") {
    updates.seoDescription = body.seoDescription.trim();
  }
  if (
    body?.status === "PUBLISHED" ||
    body?.status === "DRAFT" ||
    body?.status === "ARCHIVED"
  ) {
    updates.status = body.status;
    if (body.status === "PUBLISHED") {
      updates.publishedAt = now;
    }
  }

  await ensureDatabaseInitialized();
  await db.update(blogPosts).set(updates).where(eq(blogPosts.id, id));

  await recordAuditLog({
    userId: admin.id,
    actorEmail: admin.email,
    action: "BLOG_POST_UPDATED",
    entityType: "BLOG_POST",
    entityId: id,
    metadata: { status: updates.status, title: updates.title },
  });

  return NextResponse.json({ success: true });
}
