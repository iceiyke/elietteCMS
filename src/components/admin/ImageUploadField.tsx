"use client";

import React, { useRef, useState } from "react";
import { Upload, Link2, X, Loader2, Image as ImageIcon } from "lucide-react";

/**
 * Compresses & right-sizes oversized browser image files (e.g. 4000px phone photos)
 * to WebP/PNG (max 1600px) before uploading to /api/admin/upload so uploads stay fast
 * on constrained networks and persist reliably in Turso Cloud.
 */
export async function uploadOptimizedImageFile(
  rawFile: File,
  maxDimension = 1600
): Promise<string> {
  let uploadBlob: Blob = rawFile;
  let uploadName = rawFile.name || "image.webp";

  // Keep animated GIFs intact; optimize static images (JPEG, PNG, WebP, SVG, BMP) via Canvas
  if (rawFile.type !== "image/gif" && typeof window !== "undefined") {
    try {
      const bitmapUrl = URL.createObjectURL(rawFile);
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = (err) => reject(err);
        el.src = bitmapUrl;
      });
      URL.revokeObjectURL(bitmapUrl);

      let targetW = img.naturalWidth || 1200;
      let targetH = img.naturalHeight || 800;

      if (targetW > maxDimension || targetH > maxDimension) {
        if (targetW >= targetH) {
          targetH = Math.round((targetH * maxDimension) / targetW);
          targetW = maxDimension;
        } else {
          targetW = Math.round((targetW * maxDimension) / targetH);
          targetH = maxDimension;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const outMime =
          rawFile.type === "image/svg+xml" ? "image/png" : "image/webp";
        const compressed = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, outMime, 0.85)
        );
        if (
          compressed &&
          (rawFile.type === "image/svg+xml" ||
            compressed.size < rawFile.size ||
            rawFile.size > 1.5 * 1024 * 1024)
        ) {
          uploadBlob = compressed;
          const base = uploadName.replace(/\.[^.]+$/, "");
          uploadName =
            outMime === "image/png" ? `${base}.png` : `${base}.webp`;
        }
      }
    } catch {
      // Fall back to original file if canvas decode is unsupported (e.g. AVIF in older browsers)
    }
  }

  const formData = new FormData();
  const finalFile =
    uploadBlob instanceof File
      ? uploadBlob
      : new File([uploadBlob], uploadName, {
          type: uploadBlob.type || "image/webp",
        });
  formData.append("file", finalFile);

  const resp = await fetch("/api/admin/upload", {
    method: "POST",
    body: formData,
  });

  const data = await resp.json().catch(() => null);
  if (!resp.ok || !data?.url) {
    throw new Error(data?.error || "Failed to upload image.");
  }

  return data.url as string;
}

export interface ImageUploadFieldProps {
  label?: string;
  value: string;
  onChange: (nextUrl: string) => void;
  placeholder?: string;
  helperText?: string;
  compact?: boolean;
  allowClear?: boolean;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  placeholder = "Paste image URL (https://... or /api/media/...) or upload a file",
  helperText,
  compact = false,
  allowClear = true,
}: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileSelected(file: File | null | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file (PNG, JPG, WebP, GIF, AVIF, SVG).");
      return;
    }

    setUploading(true);
    setError(null);
    try {
      const uploadedUrl = await uploadOptimizedImageFile(file);
      onChange(uploadedUrl);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Image upload failed. Try again."
      );
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-navy-900">
          {label}
        </label>
      )}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          const dropped = e.dataTransfer.files?.[0];
          void handleFileSelected(dropped);
        }}
        className={`rounded-sm border transition-colors ${
          dragActive
            ? "border-gold-500 bg-gold-300/10"
            : "border-slate-300 bg-ivory-50/40"
        } ${compact ? "p-2.5" : "p-3.5"}`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Thumbnail Preview */}
          <div
            className={`relative shrink-0 overflow-hidden rounded-sm border border-slate-200 bg-navy-950/5 flex items-center justify-center ${
              compact ? "h-12 w-12" : "h-16 w-24"
            }`}
          >
            {value ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={value}
                alt="Preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <ImageIcon className="h-5 w-5 text-slate-400" />
            )}
          </div>

          <div className="flex-1 space-y-2 min-w-0">
            {/* Upload Button + Clear */}
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif,image/avif,image/svg+xml"
                onChange={(e) => void handleFileSelected(e.target.files?.[0])}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-sm bg-navy-950 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
              >
                {uploading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-gold-400" />
                    <span>Uploading &amp; Optimizing...</span>
                  </>
                ) : (
                  <>
                    <Upload className="h-3.5 w-3.5 text-gold-400" />
                    <span>Upload Image File</span>
                  </>
                )}
              </button>

              <span className="text-[11px] text-slate-500">
                or drag &amp; drop / paste URL below
              </span>

              {allowClear && value && (
                <button
                  type="button"
                  onClick={() => onChange("")}
                  className="ml-auto inline-flex items-center gap-1 rounded-sm border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-100"
                >
                  <X className="h-3 w-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            {/* Direct URL Input */}
            <div className="relative flex items-center">
              <Link2 className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full rounded-sm border border-slate-300 bg-white py-1.5 pl-8 pr-2.5 text-xs text-navy-950 focus:border-gold-600 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {helperText && (
          <p className="mt-2 text-[11px] text-slate-500">{helperText}</p>
        )}

        {error && (
          <p className="mt-2 text-xs font-semibold text-red-700">{error}</p>
        )}
      </div>
    </div>
  );
}
