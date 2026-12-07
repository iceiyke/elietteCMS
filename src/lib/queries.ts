import { eq, asc, desc, and, ne } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import {
  businessDivisions,
  siteContent,
  projects,
  blogPosts,
  blogCategories,
  jobs,
} from "@/db/schema";

export async function getSiteSettingsMap(): Promise<
  Record<string, { value: string; isPlaceholder: boolean; label: string }>
> {
  await ensureDatabaseInitialized();
  const rows = await db.select().from(siteContent);
  const map: Record<
    string,
    { value: string; isPlaceholder: boolean; label: string }
  > = {};
  for (const row of rows) {
    map[row.key] = {
      value: row.value,
      isPlaceholder: row.isPlaceholder,
      label: row.label,
    };
  }
  return map;
}

export async function getActiveDivisions() {
  await ensureDatabaseInitialized();
  return db
    .select()
    .from(businessDivisions)
    .where(eq(businessDivisions.isActive, true))
    .orderBy(asc(businessDivisions.sortOrder));
}

export async function getDivisionBySlug(slug: string) {
  await ensureDatabaseInitialized();
  const [division] = await db
    .select()
    .from(businessDivisions)
    .where(eq(businessDivisions.slug, slug))
    .limit(1);
  return division ?? null;
}

export async function getPublishedProjects(divisionSlug?: string) {
  await ensureDatabaseInitialized();
  if (divisionSlug && divisionSlug !== "all") {
    return db
      .select()
      .from(projects)
      .where(
        and(
          eq(projects.status, "PUBLISHED"),
          eq(projects.divisionSlug, divisionSlug)
        )
      )
      .orderBy(desc(projects.updatedAt));
  }
  return db
    .select()
    .from(projects)
    .where(eq(projects.status, "PUBLISHED"))
    .orderBy(desc(projects.updatedAt));
}

export async function getProjectBySlug(slug: string) {
  await ensureDatabaseInitialized();
  const [project] = await db
    .select()
    .from(projects)
    .where(and(eq(projects.slug, slug), eq(projects.status, "PUBLISHED")))
    .limit(1);
  return project ?? null;
}

export async function getBlogCategories() {
  await ensureDatabaseInitialized();
  return db.select().from(blogCategories).orderBy(asc(blogCategories.name));
}

export async function getPublishedBlogPosts(options?: {
  categorySlug?: string;
  query?: string;
  limit?: number;
}) {
  await ensureDatabaseInitialized();
  const rows = await db
    .select({
      post: blogPosts,
      category: blogCategories,
    })
    .from(blogPosts)
    .leftJoin(blogCategories, eq(blogPosts.categoryId, blogCategories.id))
    .where(eq(blogPosts.status, "PUBLISHED"))
    .orderBy(desc(blogPosts.publishedAt));

  let filtered = rows;

  if (options?.categorySlug && options.categorySlug !== "all") {
    filtered = filtered.filter(
      (r) => r.category?.slug === options.categorySlug
    );
  }

  if (options?.query && options.query.trim()) {
    const q = options.query.trim().toLowerCase();
    filtered = filtered.filter(
      (r) =>
        r.post.title.toLowerCase().includes(q) ||
        r.post.excerpt.toLowerCase().includes(q) ||
        r.post.contentMarkdown.toLowerCase().includes(q) ||
        (r.category?.name.toLowerCase().includes(q) ?? false)
    );
  }

  if (options?.limit && options.limit > 0) {
    filtered = filtered.slice(0, options.limit);
  }

  return filtered;
}

export async function getBlogPostBySlug(slug: string) {
  await ensureDatabaseInitialized();
  const rows = await db
    .select({
      post: blogPosts,
      category: blogCategories,
    })
    .from(blogPosts)
    .leftJoin(blogCategories, eq(blogPosts.categoryId, blogCategories.id))
    .where(and(eq(blogPosts.slug, slug), eq(blogPosts.status, "PUBLISHED")))
    .limit(1);

  return rows[0] ?? null;
}

export async function getRelatedBlogPosts(
  currentPostId: string,
  categoryId: string | null,
  limit = 3
) {
  await ensureDatabaseInitialized();
  const rows = await db
    .select({
      post: blogPosts,
      category: blogCategories,
    })
    .from(blogPosts)
    .leftJoin(blogCategories, eq(blogPosts.categoryId, blogCategories.id))
    .where(
      and(eq(blogPosts.status, "PUBLISHED"), ne(blogPosts.id, currentPostId))
    )
    .orderBy(desc(blogPosts.publishedAt));

  const sameCat = categoryId
    ? rows.filter((r) => r.post.categoryId === categoryId)
    : [];
  const otherCat = categoryId
    ? rows.filter((r) => r.post.categoryId !== categoryId)
    : rows;

  return [...sameCat, ...otherCat].slice(0, limit);
}

export async function getOpenJobs() {
  await ensureDatabaseInitialized();
  return db
    .select()
    .from(jobs)
    .where(eq(jobs.status, "OPEN"))
    .orderBy(desc(jobs.updatedAt));
}

export async function getJobBySlug(slug: string) {
  await ensureDatabaseInitialized();
  const [job] = await db
    .select()
    .from(jobs)
    .where(and(eq(jobs.slug, slug), eq(jobs.status, "OPEN")))
    .limit(1);
  return job ?? null;
}
