"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, ExternalLink } from "lucide-react";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { RichTextField } from "@/components/admin/RichTextField";
import { FormattedText } from "@/components/ui/FormattedText";

interface CategoryRow {
  id: string;
  name: string;
  slug: string;
}

interface BlogPostRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  contentMarkdown: string;
  coverImageUrl: string;
  categoryId: string | null;
  authorDisplayName: string;
  authorRole: string;
  status: string;
  seoTitle: string | null;
  seoDescription: string | null;
  publishedAt: string | null;
}

export function BlogManager({
  initialPosts,
  categories,
  defaultAuthorName,
}: {
  initialPosts: BlogPostRow[];
  categories: CategoryRow[];
  defaultAuthorName: string;
}) {
  const router = useRouter();
  const [composerOpen, setComposerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [contentMarkdown, setContentMarkdown] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id || "");
  const [coverImageUrl, setCoverImageUrl] = useState(
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80"
  );
  const [authorDisplayName, setAuthorDisplayName] = useState(defaultAuthorName);
  const [authorRole, setAuthorRole] = useState("Eliette Editorial Desk");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [status, setStatus] = useState("PUBLISHED");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  function openNewComposer() {
    setEditingId(null);
    setTitle("");
    setExcerpt("");
    setContentMarkdown("");
    setCategoryId(categories[0]?.id || "");
    setCoverImageUrl(
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80"
    );
    setAuthorDisplayName(defaultAuthorName);
    setAuthorRole("Eliette Editorial Desk");
    setSeoTitle("");
    setSeoDescription("");
    setStatus("PUBLISHED");
    setComposerOpen(true);
    setMessage(null);
  }

  function openEditComposer(post: BlogPostRow) {
    setEditingId(post.id);
    setTitle(post.title);
    setExcerpt(post.excerpt);
    setContentMarkdown(post.contentMarkdown);
    setCategoryId(post.categoryId || "");
    setCoverImageUrl(post.coverImageUrl);
    setAuthorDisplayName(post.authorDisplayName);
    setAuthorRole(post.authorRole);
    setSeoTitle(post.seoTitle || "");
    setSeoDescription(post.seoDescription || "");
    setStatus(post.status);
    setComposerOpen(true);
    setMessage(null);
  }

  async function handleSaveArticle(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const method = editingId ? "PATCH" : "POST";
      const resp = await fetch("/api/admin/blog", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId,
          title,
          excerpt,
          contentMarkdown,
          categoryId,
          coverImageUrl,
          authorDisplayName,
          authorRole,
          seoTitle,
          seoDescription,
          status,
        }),
      });

      const data = await resp.json();
      if (!resp.ok) {
        setMessage(data.error || "Failed to save article.");
        return;
      }

      setComposerOpen(false);
      setEditingId(null);
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  async function quickStatusChange(id: string, nextStatus: string) {
    await fetch("/api/admin/blog", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: nextStatus }),
    });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div>
        <button
          type="button"
          onClick={() => (composerOpen ? setComposerOpen(false) : openNewComposer())}
          className="inline-flex items-center gap-2 rounded-sm bg-navy-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800"
        >
          <Plus className="h-4 w-4 text-gold-400" />
          <span>{composerOpen ? "Close Editor" : "Compose New Article"}</span>
        </button>
      </div>

      {composerOpen && (
        <form
          onSubmit={handleSaveArticle}
          className="rounded-sm border border-gold-500/40 bg-white p-6 shadow-md space-y-5"
        >
          <h2 className="font-serif text-2xl font-bold text-navy-950">
            {editingId ? "Edit Blog Article" : "Publish New Corporate Insight"}
          </h2>

          {message && (
            <div className="rounded-sm border border-red-300 bg-red-50 p-3 text-xs text-red-800">
              {message}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase text-navy-900">
                Article Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-navy-900">
                Category
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-navy-900">
                Publication Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="PUBLISHED">PUBLISHED (Live on Website)</option>
                <option value="DRAFT">DRAFT (Unpublished)</option>
                <option value="ARCHIVED">ARCHIVED</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-navy-900">
                Author Display Name
              </label>
              <input
                type="text"
                value={authorDisplayName}
                onChange={(e) => setAuthorDisplayName(e.target.value)}
                className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-navy-900">
                Author Role / Desk
              </label>
              <input
                type="text"
                value={authorRole}
                onChange={(e) => setAuthorRole(e.target.value)}
                className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <ImageUploadField
                label="Article Cover Image (Upload File or Paste URL)"
                value={coverImageUrl}
                onChange={setCoverImageUrl}
                helperText="Supports JPG, PNG, WebP, GIF, AVIF, and SVG. Oversized photos are automatically optimized for fast loading."
              />
            </div>

            <div className="sm:col-span-2">
              <RichTextField
                label="Summary Excerpt *"
                rows={2}
                required
                value={excerpt}
                onChange={setExcerpt}
                allowBlocks={false}
                placeholder="Concise executive summary shown on article cards and header..."
              />
            </div>

            <div className="sm:col-span-2">
              <RichTextField
                label="Article Body *"
                rows={11}
                required
                value={contentMarkdown}
                onChange={setContentMarkdown}
                allowBlocks={true}
                allowInlineImages={true}
                monospace={true}
                placeholder="Write your article using the formatting toolbar above (Bold, Italic, Underline, Headings, Lists, Line Breaks, Links, and Inline Image Uploads)..."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-navy-900">
                SEO Meta Title (Optional)
              </label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-navy-900">
                SEO Meta Description (Optional)
              </label>
              <input
                type="text"
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-sm bg-gold-500 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-navy-950 hover:bg-gold-400"
            >
              {saving ? "Saving Article..." : editingId ? "Update Article" : "Publish Article"}
            </button>
            <button
              type="button"
              onClick={() => setComposerOpen(false)}
              className="rounded-sm border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-600"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Existing Articles List */}
      <div className="space-y-4">
        {initialPosts.map((post) => (
          <div
            key={post.id}
            className="flex flex-col justify-between gap-4 rounded-sm border border-navy-900/15 bg-white p-6 shadow-sm sm:flex-row sm:items-center"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase ${
                    post.status === "PUBLISHED"
                      ? "bg-emerald-100 text-emerald-800"
                      : post.status === "DRAFT"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {post.status}
                </span>
                <span className="text-xs text-slate-500">
                  {post.authorDisplayName}
                </span>
              </div>
              <h3 className="font-serif text-xl font-bold text-navy-950">
                {post.title}
              </h3>
              <p className="text-xs text-slate-600 line-clamp-2">
                <FormattedText content={post.excerpt} mode="inline" />
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {post.status === "PUBLISHED" && (
                <Link
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 rounded-sm border border-slate-300 px-3 py-1.5 text-xs font-medium text-navy-950 hover:bg-ivory-50"
                >
                  <span>View</span>
                  <ExternalLink className="h-3 w-3" />
                </Link>
              )}
              <button
                type="button"
                onClick={() => openEditComposer(post)}
                className="rounded-sm border border-navy-900/25 px-3 py-1.5 text-xs font-semibold text-navy-950 hover:bg-ivory-50"
              >
                Edit
              </button>
              {post.status !== "PUBLISHED" ? (
                <button
                  type="button"
                  onClick={() => quickStatusChange(post.id, "PUBLISHED")}
                  className="rounded-sm bg-navy-950 px-3 py-1.5 text-xs font-semibold text-gold-300"
                >
                  Publish
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => quickStatusChange(post.id, "DRAFT")}
                  className="rounded-sm border border-amber-400 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900"
                >
                  Move to Draft
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
