"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";

interface ContentItem {
  key: string;
  section: string;
  label: string;
  value: string;
  isPlaceholder: boolean;
}

export function ContentManager({ items }: { items: ContentItem[] }) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(items.map((i) => [i.key, i.value]))
  );
  const [placeholders, setPlaceholders] = useState<Record<string, boolean>>(
    Object.fromEntries(items.map((i) => [i.key, i.isPlaceholder]))
  );
  const [savedKey, setSavedKey] = useState<string | null>(null);

  async function saveItem(key: string) {
    const resp = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        target: "site_content",
        key,
        value: values[key],
        isPlaceholder: placeholders[key],
      }),
    });
    if (resp.ok) {
      setSavedKey(key);
      setTimeout(() => setSavedKey(null), 2500);
      router.refresh();
    }
  }

  return (
    <div className="space-y-5">
      {items.map((item) => (
        <div
          key={item.key}
          className="rounded-sm border border-navy-900/15 bg-white p-6 shadow-sm space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                {item.section}
              </span>
              <h2 className="font-serif text-xl font-bold text-navy-950">
                {item.label}
              </h2>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={placeholders[item.key] ?? false}
                onChange={(e) =>
                  setPlaceholders((prev) => ({
                    ...prev,
                    [item.key]: e.target.checked,
                  }))
                }
                className="h-4 w-4 rounded-sm border-slate-300"
              />
              <span>Flagged as Placeholder</span>
            </label>
          </div>

          <textarea
            rows={2}
            value={values[item.key] || ""}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, [item.key]: e.target.value }))
            }
            className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm text-navy-950"
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => saveItem(item.key)}
              className="rounded-sm bg-navy-950 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800"
            >
              Save Field
            </button>
            {savedKey === item.key && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <Check className="h-4 w-4" />
                Updated live across website
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
