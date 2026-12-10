import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Search, Calendar, Clock, User, ArrowRight, X } from "lucide-react";
import {
  getBlogCategories,
  getPublishedBlogPosts,
  getSiteSettingsMap,
} from "@/lib/queries";
import { optimizeImageUrl } from "@/lib/image-utils";
import { FormattedText } from "@/components/ui/FormattedText";
import { cmsText } from "@/lib/cms-schema";

export const metadata: Metadata = {
  title: "Blog and Insights",
  description:
    "Executive perspectives, industry briefings, and technical insights from Eliette Company Limited across automobile sourcing, business strategy, solar energy, and international trade.",
};

export const dynamic = "force-dynamic";

function formatDisplayDate(iso: string | null): string {
  if (!iso) return "Published Insight";
  try {
    return new Date(iso).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return "Published Insight";
  }
}

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const resolvedParams = await searchParams;
  const activeCategory = resolvedParams.category || "all";
  const searchQuery = resolvedParams.q?.trim() || "";

  const [categories, articles, settings] = await Promise.all([
    getBlogCategories(),
    getPublishedBlogPosts({
      categorySlug: activeCategory,
      query: searchQuery,
    }),
    getSiteSettingsMap(),
  ]);

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-architectural text-white py-20 lg:py-24 border-b border-gold-500/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            {cmsText(settings, "blog.hero_eyebrow") && (
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
                {cmsText(settings, "blog.hero_eyebrow")}
              </p>
            )}
            {cmsText(settings, "blog.hero_title") && (
              <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">
                {cmsText(settings, "blog.hero_title")}
              </h1>
            )}
            {cmsText(settings, "blog.hero_subtitle") && (
              <div className="text-base leading-relaxed text-ivory-100/85">
                <FormattedText
                  content={cmsText(settings, "blog.hero_subtitle")}
                  mode="blocks"
                  tone="inverse"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Search & Category Controls */}
      <section className="py-12 lg:py-20 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 rounded-sm border border-navy-900/12 bg-white p-5 shadow-sm lg:flex-row lg:items-center">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={searchQuery ? `/blog?q=${encodeURIComponent(searchQuery)}` : "/blog"}
                className={`rounded-sm border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  activeCategory === "all"
                    ? "border-gold-500 bg-navy-950 text-white"
                    : "border-ivory-200 bg-ivory-50 text-navy-900 hover:border-gold-500"
                }`}
              >
                All Categories
              </Link>
              {categories.map((cat) => {
                const href = searchQuery
                  ? `/blog?category=${cat.slug}&q=${encodeURIComponent(searchQuery)}`
                  : `/blog?category=${cat.slug}`;
                return (
                  <Link
                    key={cat.id}
                    href={href}
                    className={`rounded-sm border px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                      activeCategory === cat.slug
                        ? "border-gold-500 bg-navy-950 text-white"
                        : "border-ivory-200 bg-ivory-50 text-navy-900 hover:border-gold-500"
                    }`}
                  >
                    {cat.name}
                  </Link>
                );
              })}
            </div>

            {/* Keyword Search Form */}
            <form action="/blog" method="GET" className="flex items-center gap-2">
              {activeCategory !== "all" && (
                <input type="hidden" name="category" value={activeCategory} />
              )}
              <div className="relative flex-1 sm:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  name="q"
                  defaultValue={searchQuery}
                  placeholder="Search articles & topics..."
                  aria-label="Search blog articles"
                  className="w-full rounded-sm border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-navy-950 focus:border-gold-600 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-sm bg-navy-950 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800"
              >
                Search
              </button>
              {(searchQuery || activeCategory !== "all") && (
                <Link
                  href="/blog"
                  title="Clear filters"
                  className="inline-flex items-center gap-1 rounded-sm border border-slate-300 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-ivory-50"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </Link>
              )}
            </form>
          </div>

          {/* Results Grid */}
          {articles.length === 0 ? (
            <div className="rounded-sm border border-navy-900/15 bg-white p-12 text-center space-y-4">
              <h2 className="font-serif text-2xl font-bold text-navy-950">
                {cmsText(settings, "blog.empty_title")}
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                <FormattedText
                  content={cmsText(settings, "blog.empty_body")}
                  mode="inline"
                />
              </p>
              <div>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 rounded-sm bg-navy-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
                >
                  View All Articles
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {articles.map(({ post, category }) => (
                <article
                  key={post.id}
                  className="group flex flex-col overflow-hidden rounded-sm border border-navy-900/15 bg-white shadow-sm"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative h-52 overflow-hidden bg-navy-950 block"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={optimizeImageUrl(post.coverImageUrl, 680, 74)}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {category && (
                      <span className="absolute top-3 left-3 rounded-sm bg-navy-950/90 border border-gold-500/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
                        {category.name}
                      </span>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-gold-600" />
                          {formatDisplayDate(post.publishedAt)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-gold-600" />
                          {post.readingTimeMins} min read
                        </span>
                      </div>

                      <h2 className="mt-3 font-serif text-xl font-bold text-navy-950 group-hover:text-gold-700 transition-colors">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 line-clamp-3">
                        <FormattedText content={post.excerpt} mode="inline" />
                      </p>
                    </div>

                    <div className="mt-6 border-t border-ivory-200 pt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <User className="h-3.5 w-3.5 text-gold-600" />
                        <span className="font-medium text-navy-950">
                          {post.authorDisplayName}
                        </span>
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-navy-950 hover:text-gold-700"
                      >
                        <span>Read</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
