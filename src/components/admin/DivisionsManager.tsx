"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { RichTextField } from "@/components/admin/RichTextField";

interface DivisionRow {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  overview: string;
  heroImage: string;
  isActive: boolean;
}

export function DivisionsManager({
  initialDivisions,
}: {
  initialDivisions: DivisionRow[];
}) {
  const router = useRouter();
  const [divisions, setDivisions] = useState(initialDivisions);
  const [savedId, setSavedId] = useState<string | null>(null);

  function updateLocal(
    id: string,
    field: keyof DivisionRow,
    value: string | boolean
  ) {
    setDivisions((prev) =>
      prev.map((d) => (d.id === id ? { ...d, [field]: value } : d))
    );
  }

  async function saveDivision(div: DivisionRow) {
    const resp = await fetch("/api/admin/divisions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(div),
    });
    if (resp.ok) {
      setSavedId(div.id);
      setTimeout(() => setSavedId(null), 2500);
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      {divisions.map((div) => (
        <div
          key={div.id}
          className="rounded-sm border border-navy-900/15 bg-white p-6 shadow-sm space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory-200 pb-3">
            <div>
              <span className="font-mono text-xs uppercase text-gold-700">
                /divisions/{div.slug}
              </span>
              <h2 className="font-serif text-2xl font-bold text-navy-950">
                {div.name}
              </h2>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy-900">
              <input
                type="checkbox"
                checked={div.isActive}
                onChange={(e) =>
                  updateLocal(div.id, "isActive", e.target.checked)
                }
                className="h-4 w-4 rounded-sm"
              />
              <span>Active on Website</span>
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase text-navy-900">
                Division Display Name
              </label>
              <input
                type="text"
                value={div.name}
                onChange={(e) => updateLocal(div.id, "name", e.target.value)}
                className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-navy-900">
                Tagline
              </label>
              <input
                type="text"
                value={div.tagline}
                onChange={(e) => updateLocal(div.id, "tagline", e.target.value)}
                className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <ImageUploadField
                label="Division Hero & Card Image (Upload File or Paste URL)"
                value={div.heroImage}
                onChange={(url) => updateLocal(div.id, "heroImage", url)}
                allowClear={false}
                helperText="Displayed on the Homepage division cards, /divisions overview, and the dedicated division landing page."
              />
            </div>

            <div className="sm:col-span-2">
              <RichTextField
                label="Executive Summary"
                rows={2}
                value={div.summary}
                onChange={(val) => updateLocal(div.id, "summary", val)}
                allowBlocks={false}
              />
            </div>

            <div className="sm:col-span-2">
              <RichTextField
                label="Detailed Mandate Overview"
                rows={4}
                value={div.overview}
                onChange={(val) => updateLocal(div.id, "overview", val)}
                allowBlocks={true}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => saveDivision(div)}
              className="rounded-sm bg-navy-950 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800"
            >
              Save Division Changes
            </button>
            {savedId === div.id && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <Check className="h-4 w-4" />
                Saved
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
