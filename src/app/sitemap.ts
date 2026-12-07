import type { MetadataRoute } from "next";
import {
  getPublishedBlogPosts,
  getPublishedProjects,
  getOpenJobs,
} from "@/lib/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/divisions",
    "/divisions/automobile",
    "/divisions/consultancy",
    "/divisions/solar-energy",
    "/divisions/import-export",
    "/projects",
    "/blog",
    "/contact",
    "/careers",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/divisions") ? 0.9 : 0.7,
  }));

  try {
    const [posts, projectsList, jobsList] = await Promise.all([
      getPublishedBlogPosts(),
      getPublishedProjects(),
      getOpenJobs(),
    ]);

    for (const { post } of posts) {
      entries.push({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.updatedAt),
        changeFrequency: "monthly",
        priority: 0.75,
      });
    }

    for (const proj of projectsList) {
      entries.push({
        url: `${baseUrl}/projects/${proj.slug}`,
        lastModified: new Date(proj.updatedAt),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }

    for (const job of jobsList) {
      entries.push({
        url: `${baseUrl}/careers/${job.slug}`,
        lastModified: new Date(job.updatedAt),
        changeFrequency: "weekly",
        priority: 0.65,
      });
    }
  } catch {
    // Return static sitemap entries if DB is unavailable
  }

  return entries;
}
