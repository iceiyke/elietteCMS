"use client";

import React, { useRef, useState } from "react";
import {
  Bold,
  Italic,
  Underline,
  CornerDownLeft,
  Pilcrow,
  List,
  ListOrdered,
  Heading2,
  Heading3,
  Quote,
  Link2,
  ImagePlus,
  Eye,
  Edit3,
  Loader2,
} from "lucide-react";
import { FormattedText } from "@/components/ui/FormattedText";
import { uploadOptimizedImageFile } from "@/components/admin/ImageUploadField";

export interface RichTextFieldProps {
  label?: string;
  value: string;
  onChange: (nextValue: string) => void;
  rows?: number;
  required?: boolean;
  placeholder?: string;
  /**
   * Enables block-level buttons (H2, H3, Quote) in addition to
   * Bold, Italic, Underline, Lists, Links, Line Break & Paragraph Break.
   */
  allowBlocks?: boolean;
  /**
   * Enables inline image upload button right inside the editor toolbar.
   */
  allowInlineImages?: boolean;
  monospace?: boolean;
}

export function RichTextField({
  label,
  value,
  onChange,
  rows = 3,
  required = false,
  placeholder,
  allowBlocks = true,
  allowInlineImages = false,
  monospace = false,
}: RichTextFieldProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const inlineImgInputRef = useRef<HTMLInputElement | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [uploadErr, setUploadErr] = useState<string | null>(null);

  function focusWithSelection(nextText: string, selStart: number, selEnd: number) {
    onChange(nextText);
    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(selStart, selEnd);
    });
  }

  function wrapSelection(prefix: string, suffix: string, fallbackText: string) {
    const el = textareaRef.current;
    const current = value || "";
    const start = el ? el.selectionStart : current.length;
    const end = el ? el.selectionEnd : current.length;
    const selected = current.slice(start, end);

    // Toggle off if already wrapped
    if (
      selected.startsWith(prefix) &&
      selected.endsWith(suffix) &&
      selected.length > prefix.length + suffix.length
    ) {
      const unwrapped = selected.slice(prefix.length, -suffix.length);
      const next = current.slice(0, start) + unwrapped + current.slice(end);
      focusWithSelection(next, start, start + unwrapped.length);
      return;
    }

    const inner = selected || fallbackText;
    const replacement = `${prefix}${inner}${suffix}`;
    const next = current.slice(0, start) + replacement + current.slice(end);
    focusWithSelection(
      next,
      start + prefix.length,
      start + prefix.length + inner.length
    );
  }

  function insertAtCursor(snippet: string) {
    const el = textareaRef.current;
    const current = value || "";
    const start = el ? el.selectionStart : current.length;
    const end = el ? el.selectionEnd : current.length;
    const next = current.slice(0, start) + snippet + current.slice(end);
    const caret = start + snippet.length;
    focusWithSelection(next, caret, caret);
  }

  function prefixSelectedLines(prefix: string, numbered = false) {
    const el = textareaRef.current;
    const current = value || "";
    const start = el ? el.selectionStart : current.length;
    const end = el ? el.selectionEnd : current.length;

    const lineStart = current.lastIndexOf("\n", Math.max(0, start - 1)) + 1;
    const nextNewline = current.indexOf("\n", end);
    const lineEnd = nextNewline === -1 ? current.length : nextNewline;

    const block = current.slice(lineStart, lineEnd);
    const lines = block.split("\n");
    const transformed = lines
      .map((ln, idx) => {
        const clean = ln.replace(/^(\s*)(?:-\s+|\*\s+|•\s+|\d+\.\s+|#{2,3}\s+|>\s+)/, "$1");
        const pfx = numbered ? `${idx + 1}. ` : prefix;
        return `${pfx}${clean || "Item"}`;
      })
      .join("\n");

    const next =
      current.slice(0, lineStart) + transformed + current.slice(lineEnd);
    focusWithSelection(next, lineStart, lineStart + transformed.length);
  }

  function insertLink() {
    const el = textareaRef.current;
    const current = value || "";
    const start = el ? el.selectionStart : current.length;
    const end = el ? el.selectionEnd : current.length;
    const selected = current.slice(start, end) || "Link text";
    const snippet = `[${selected}](https://)`;
    const next = current.slice(0, start) + snippet + current.slice(end);
    const urlStart = start + selected.length + 3;
    const urlEnd = urlStart + "https://".length;
    focusWithSelection(next, urlStart, urlEnd);
  }

  async function handleInlineImageUpload(file: File | null | undefined) {
    if (!file) return;
    setUploadingImg(true);
    setUploadErr(null);
    try {
      const url = await uploadOptimizedImageFile(file);
      const caption = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
      insertAtCursor(`\n![${caption}](${url})\n`);
    } catch (err) {
      setUploadErr(
        err instanceof Error ? err.message : "Failed to upload inline image."
      );
    } finally {
      setUploadingImg(false);
      if (inlineImgInputRef.current) {
        inlineImgInputRef.current.value = "";
      }
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.ctrlKey || e.metaKey) {
      const key = e.key.toLowerCase();
      if (key === "b") {
        e.preventDefault();
        wrapSelection("**", "**", "bold text");
      } else if (key === "i") {
        e.preventDefault();
        wrapSelection("*", "*", "italic text");
      } else if (key === "u") {
        e.preventDefault();
        wrapSelection("__", "__", "underlined text");
      }
    }
  }

  const btnClass =
    "inline-flex items-center gap-1 rounded-sm border border-transparent px-2 py-1 text-xs font-medium text-slate-700 hover:border-slate-300 hover:bg-white hover:text-navy-950 transition-colors";

  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
          {label}
        </label>
      )}

      <div className="overflow-hidden rounded-sm border border-slate-300 bg-white focus-within:border-gold-600">
        {/* Formatting Toolbar */}
        <div className="flex flex-wrap items-center gap-0.5 border-b border-slate-200 bg-ivory-50/90 px-2 py-1.5">
          <button
            type="button"
            title="Bold (Ctrl+B)"
            disabled={previewMode}
            onClick={() => wrapSelection("**", "**", "bold text")}
            className={btnClass}
          >
            <Bold className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only text-[11px] font-semibold">
              Bold
            </span>
          </button>

          <button
            type="button"
            title="Italic (Ctrl+I)"
            disabled={previewMode}
            onClick={() => wrapSelection("*", "*", "italic text")}
            className={btnClass}
          >
            <Italic className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            title="Underline (Ctrl+U)"
            disabled={previewMode}
            onClick={() => wrapSelection("__", "__", "underlined text")}
            className={btnClass}
          >
            <Underline className="h-3.5 w-3.5" />
          </button>

          <span className="mx-1 h-4 w-px bg-slate-300" aria-hidden="true" />

          <button
            type="button"
            title="Insert Line Break"
            disabled={previewMode}
            onClick={() => insertAtCursor("\n")}
            className={btnClass}
          >
            <CornerDownLeft className="h-3.5 w-3.5" />
            <span className="text-[11px]">Line Break</span>
          </button>

          <button
            type="button"
            title="Insert New Paragraph Break"
            disabled={previewMode}
            onClick={() => insertAtCursor("\n\n")}
            className={btnClass}
          >
            <Pilcrow className="h-3.5 w-3.5" />
            <span className="hidden md:inline text-[11px]">Paragraph</span>
          </button>

          <span className="mx-1 h-4 w-px bg-slate-300" aria-hidden="true" />

          <button
            type="button"
            title="Bullet List"
            disabled={previewMode}
            onClick={() => prefixSelectedLines("- ")}
            className={btnClass}
          >
            <List className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            title="Numbered List"
            disabled={previewMode}
            onClick={() => prefixSelectedLines("", true)}
            className={btnClass}
          >
            <ListOrdered className="h-3.5 w-3.5" />
          </button>

          {allowBlocks && (
            <>
              <button
                type="button"
                title="Section Heading (H2)"
                disabled={previewMode}
                onClick={() => prefixSelectedLines("## ")}
                className={btnClass}
              >
                <Heading2 className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                title="Subheading (H3)"
                disabled={previewMode}
                onClick={() => prefixSelectedLines("### ")}
                className={btnClass}
              >
                <Heading3 className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                title="Callout / Quote"
                disabled={previewMode}
                onClick={() => prefixSelectedLines("> ")}
                className={btnClass}
              >
                <Quote className="h-3.5 w-3.5" />
              </button>
            </>
          )}

          <button
            type="button"
            title="Insert Link"
            disabled={previewMode}
            onClick={insertLink}
            className={btnClass}
          >
            <Link2 className="h-3.5 w-3.5" />
          </button>

          {allowInlineImages && (
            <>
              <input
                ref={inlineImgInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif,image/avif,image/svg+xml"
                onChange={(e) =>
                  void handleInlineImageUpload(e.target.files?.[0])
                }
                className="hidden"
              />
              <button
                type="button"
                title="Upload & Insert Image into Body"
                disabled={previewMode || uploadingImg}
                onClick={() => inlineImgInputRef.current?.click()}
                className={btnClass}
              >
                {uploadingImg ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-gold-600" />
                ) : (
                  <ImagePlus className="h-3.5 w-3.5 text-gold-700" />
                )}
                <span className="text-[11px] font-semibold text-navy-950">
                  {uploadingImg ? "Uploading..." : "Insert Image"}
                </span>
              </button>
            </>
          )}

          {/* Right: Preview Toggle */}
          <button
            type="button"
            onClick={() => setPreviewMode((prev) => !prev)}
            className={`ml-auto inline-flex items-center gap-1 rounded-sm px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              previewMode
                ? "bg-navy-950 text-gold-300"
                : "border border-slate-300 bg-white text-navy-950 hover:bg-slate-100"
            }`}
          >
            {previewMode ? (
              <>
                <Edit3 className="h-3 w-3" />
                <span>Edit</span>
              </>
            ) : (
              <>
                <Eye className="h-3 w-3" />
                <span>Preview</span>
              </>
            )}
          </button>
        </div>

        {/* Editor Textarea OR Live Preview */}
        {previewMode ? (
          <div className="min-h-[84px] bg-white px-3.5 py-3 text-sm text-slate-700">
            {value?.trim() ? (
              <FormattedText
                content={value}
                mode="blocks"
                variant={allowInlineImages ? "article" : "compact"}
              />
            ) : (
              <p className="italic text-slate-400">Nothing to preview yet.</p>
            )}
          </div>
        ) : (
          <textarea
            ref={textareaRef}
            rows={rows}
            required={required}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className={`w-full border-0 bg-white px-3 py-2 text-sm text-navy-950 focus:outline-none ${
              monospace ? "font-mono" : "font-sans"
            }`}
          />
        )}
      </div>

      {uploadErr && (
        <p className="text-xs font-semibold text-red-700">{uploadErr}</p>
      )}
    </div>
  );
}
