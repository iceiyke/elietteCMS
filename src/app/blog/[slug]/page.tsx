import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User, ArrowRight } from "lucide-react";
import {
  getBlogPostBySlug,
  getRelatedBlogPosts,
  getSiteSettingsMap,
} from "@/lib/queries";
import { SafeMarkdown } from "@/components/blog/SafeMarkdown";
import { FormattedText } from "@/components/ui/FormattedText";
import { COMPANY_NAME } from "@/lib/constants";
import { optimizeImageUrl } from "@/lib/image-utils";
import { cmsText } from "@/lib/cms-schema";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const record = await getBlogPostBySlug(slug);
  if (!record) return { title: "Article Not Found" };

  const { post, category } = record;
  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    authors: [{ name: post.authorDisplayName }],
    openGraph: {
      type: "article",
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      publishedTime: post.publishedAt || undefined,
      section: category?.name || "Corporate Insights",
      images: post.coverImageUrl ? [{ url: post.coverImageUrl }] : undefined,
    },
  };
}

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

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [record, settings] = await Promise.all([
    getBlogPostBySlug(slug),
    getSiteSettingsMap(),
  ]);
  if (!record) notFound();

  const { post, category } = record;
  const related = await getRelatedBlogPosts(post.id, post.categoryId, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: post.coverImageUrl,
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.authorDisplayName,
      jobTitle: post.authorRole,
    },
    publisher: {
      "@type": "Organization",
      name: COMPANY_NAME,
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Article Header */}
      <section className="bg-navy-architectural text-white py-16 lg:py-24 border-b border-gold-500/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Blog & Insights</span>
            </Link>

            {category && (
              <Link
                href={`/blog?category=${category.slug}`}
                className="rounded-sm border border-gold-500/40 bg-navy-900 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-300 hover:bg-navy-800"
              >
                {category.name}
              </Link>
            )}
          </div>

          <h1 className="font-serif text-3xl font-bold leading-tight sm:text-5xl">
            {post.title}
          </h1>

          <div className="text-base sm:text-lg text-ivory-100/85 leading-relaxed">
            <FormattedText
              content={post.excerpt}
              mode="blocks"
              tone="inverse"
            />
          </div>

          <div className="flex flex-wrap items-center gap-6 border-t border-white/15 pt-5 text-xs text-ivory-100/80">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-gold-400" />
              <span>
                <strong className="text-white">{post.authorDisplayName}</strong>{" "}
                • {post.authorRole}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-gold-400" />
              <span>{formatDisplayDate(post.publishedAt)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-gold-400" />
              <span>{post.readingTimeMins} min read</span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 overflow-hidden rounded-sm border border-navy-900/15 shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={optimizeImageUrl(post.coverImageUrl, 1080, 78)}
              alt={post.title}
              decoding="async"
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>

          <SafeMarkdown content={post.contentMarkdown} />

          {/* Author Bio Card */}
          <div className="mt-12 rounded-sm border border-ivory-200 bg-ivory-50 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              {cmsText(settings, "blog.author_box_eyebrow") && (
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-700">
                  {cmsText(settings, "blog.author_box_eyebrow")}
                </p>
              )}
              <p className="mt-1 font-serif text-xl font-bold text-navy-950">
                {post.authorDisplayName}
              </p>
              <p className="text-xs text-slate-600">{post.authorRole}</p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-navy-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800"
            >
              <span>
                {cmsText(settings, "blog.author_cta_label") ||
                  "Consult Our Desk"}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-gold-400" />
            </Link>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="py-16 bg-ivory-50 border-t border-ivory-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold text-navy-950 sm:text-3xl">
              {cmsText(settings, "blog.related_title") || "Related Insights"}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {related.map(({ post: relPost, category: relCat }) => (
                <Link
                  key={relPost.id}
                  href={`/blog/${relPost.slug}`}
                  className="group rounded-sm border border-navy-900/12 bg-white p-6 hover:border-gold-500 transition-colors"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                    {relCat?.name || "Insight"}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-bold text-navy-950 group-hover:text-gold-700 transition-colors">
                    {relPost.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-3">
                    <FormattedText content={relPost.excerpt} mode="inline" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
