"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  UserCheck,
  Search,
  RotateCcw,
  Save,
  ExternalLink,
  X,
} from "lucide-react";
import {
  DEFAULT_LEADERSHIP_NOTICE,
  parseLeadershipProfiles,
  type LeadershipProfile,
} from "@/lib/leadership";
import {
  CMS_FIELDS,
  CMS_TABS,
  type CmsFieldDefinition,
  type CmsTabId,
} from "@/lib/cms-schema";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { RichTextField } from "@/components/admin/RichTextField";
import {
  DivisionsDeepEditor,
  ProjectsDeepEditor,
  CareersDeepEditor,
  type DivisionRow,
  type ProjectRow,
  type JobRow,
} from "@/components/admin/ContentStructuredEditors";

interface ContentItem {
  key: string;
  section: string;
  label: string;
  value: string;
  isPlaceholder: boolean;
}

export function ContentManager({
  items,
  initialDivisions = [],
  initialProjects = [],
  initialJobs = [],
}: {
  items: ContentItem[];
  initialDivisions?: DivisionRow[];
  initialProjects?: ProjectRow[];
  initialJobs?: JobRow[];
}) {
  const router = useRouter();
  const itemMap = useMemo(
    () => Object.fromEntries(items.map((i) => [i.key, i])),
    [items]
  );

  const [activeTab, setActiveTab] = useState<CmsTabId>("about");
  const [searchQuery, setSearchQuery] = useState("");

  // Initialize every CMS_FIELDS key from DB value (if saved) or defaultValue
  const [values, setValues] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const field of CMS_FIELDS) {
      init[field.key] =
        itemMap[field.key] !== undefined
          ? itemMap[field.key].value
          : field.defaultValue;
    }
    return init;
  });

  const [placeholders, setPlaceholders] = useState<Record<string, boolean>>(
    () => {
      const init: Record<string, boolean> = {};
      for (const field of CMS_FIELDS) {
        init[field.key] =
          itemMap[field.key]?.isPlaceholder ??
          Boolean(field.defaultIsPlaceholder);
      }
      return init;
    }
  );

  const [savedKey, setSavedKey] = useState<string | null>(null);
  const [batchSaving, setBatchSaving] = useState(false);
  const [batchSavedMsg, setBatchSavedMsg] = useState<string | null>(null);

  // Executive Leadership & Directorate state
  const [leadershipVisibility, setLeadershipVisibility] = useState<
    "VISIBLE" | "HIDDEN"
  >(
    itemMap["about.leadership_visibility"]?.value === "HIDDEN"
      ? "HIDDEN"
      : "VISIBLE"
  );
  const [leadershipNotice, setLeadershipNotice] = useState<string>(
    itemMap["about.leadership_notice"]?.value ?? DEFAULT_LEADERSHIP_NOTICE
  );
  const [showPlaceholderBanner, setShowPlaceholderBanner] = useState<boolean>(
    itemMap["about.leadership_notice"]?.isPlaceholder ?? true
  );
  const [profiles, setProfiles] = useState<LeadershipProfile[]>(() =>
    parseLeadershipProfiles(itemMap["about.leadership_profiles"]?.value)
  );
  const [savingLeadership, setSavingLeadership] = useState(false);
  const [leadershipSavedMsg, setLeadershipSavedMsg] = useState<string | null>(
    null
  );
  const [leadershipError, setLeadershipError] = useState<string | null>(null);

  // Filter fields by search query (global across all tabs) or active tab
  const visibleFields = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return CMS_FIELDS.filter(
        (f) =>
          f.label.toLowerCase().includes(q) ||
          f.group.toLowerCase().includes(q) ||
          f.key.toLowerCase().includes(q) ||
          (values[f.key] || "").toLowerCase().includes(q)
      );
    }
    return CMS_FIELDS.filter((f) => f.tab === activeTab);
  }, [activeTab, searchQuery, values]);

  // Group visible fields by section group
  const groupedFields = useMemo(() => {
    const map = new Map<string, CmsFieldDefinition[]>();
    for (const f of visibleFields) {
      const groupTitle = searchQuery.trim()
        ? `${CMS_TABS.find((t) => t.id === f.tab)?.label} — ${f.group}`
        : f.group;
      const list = map.get(groupTitle) || [];
      list.push(f);
      map.set(groupTitle, list);
    }
    return Array.from(map.entries());
  }, [visibleFields, searchQuery]);

  async function saveSingleField(key: string, explicitValue?: string) {
    const val = explicitValue !== undefined ? explicitValue : values[key] ?? "";
    if (explicitValue !== undefined) {
      setValues((prev) => ({ ...prev, [key]: explicitValue }));
    }
    const resp = await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        target: "site_content",
        key,
        value: val,
        isPlaceholder: placeholders[key] ?? false,
      }),
    });
    if (resp.ok) {
      setSavedKey(key);
      setTimeout(() => setSavedKey(null), 2200);
      router.refresh();
    }
  }

  async function saveCurrentTabBatch() {
    setBatchSaving(true);
    setBatchSavedMsg(null);
    try {
      const entries = visibleFields.map((f) => ({
        key: f.key,
        value: values[f.key] ?? "",
        isPlaceholder: placeholders[f.key] ?? false,
      }));
      const resp = await fetch("/api/admin/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target: "site_content_batch",
          tab: activeTab,
          entries,
        }),
      });
      if (resp.ok) {
        setBatchSavedMsg(
          `Saved ${entries.length} content blocks live to the website`
        );
        setTimeout(() => setBatchSavedMsg(null), 3500);
        router.refresh();
      }
    } finally {
      setBatchSaving(false);
    }
  }

  async function saveLeadership(overrideVisibility?: "VISIBLE" | "HIDDEN") {
    setSavingLeadership(true);
    setLeadershipError(null);
    const nextVis = overrideVisibility ?? leadershipVisibility;

    try {
      const resp = await fetch("/api/admin/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target: "leadership_section",
          visibility: nextVis,
          notice: leadershipNotice,
          showPlaceholderBanner,
          profiles,
        }),
      });
      if (!resp.ok) {
        const err = await resp.json().catch(() => null);
        setLeadershipError(
          err?.error || "Failed to update Executive Leadership section."
        );
      } else {
        setLeadershipVisibility(nextVis);
        setLeadershipSavedMsg(
          nextVis === "HIDDEN"
            ? "Section hidden/removed from About Us page"
            : "Executive Leadership section updated live on About Us page"
        );
        setTimeout(() => setLeadershipSavedMsg(null), 3500);
        router.refresh();
      }
    } catch {
      setLeadershipError("Network error while saving leadership settings.");
    } finally {
      setSavingLeadership(false);
    }
  }

  function addProfile() {
    setProfiles((prev) => [
      ...prev,
      {
        id: `exec-${Date.now()}`,
        fullName: "",
        roleTitle: "Executive Director",
        bio: "",
        imageUrl: "",
        isPlaceholder: false,
      },
    ]);
  }

  function updateProfile(id: string, patch: Partial<LeadershipProfile>) {
    setProfiles((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
    );
  }

  function removeProfile(id: string) {
    setProfiles((prev) => prev.filter((p) => p.id !== id));
  }

  function moveProfile(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= profiles.length) return;
    const copy = [...profiles];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setProfiles(copy);
  }

  const activeTabMeta = CMS_TABS.find((t) => t.id === activeTab);

  return (
    <div className="space-y-6">
      {/* Top Search & Page Tab Switcher */}
      <div className="rounded-sm border border-navy-900/15 bg-white p-5 shadow-sm space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search any heading, paragraph, or section across the entire website (e.g. 'Corporate Profile', 'Values', 'Solar', 'Privacy')..."
              className="w-full rounded-sm border border-slate-300 bg-ivory-50/50 py-2.5 pl-9 pr-9 text-sm text-navy-950 focus:border-gold-600 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy-950"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {visibleFields.length > 0 && (
            <button
              type="button"
              disabled={batchSaving}
              onClick={saveCurrentTabBatch}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-gold-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-navy-950 shadow-sm hover:bg-gold-400 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              <span>
                {batchSaving
                  ? "Saving All Blocks..."
                  : searchQuery
                  ? `Save Matching Blocks (${visibleFields.length})`
                  : "Save All Blocks on This Page"}
              </span>
            </button>
          )}
        </div>

        {batchSavedMsg && (
          <div className="rounded-sm border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 inline-flex items-center gap-1.5">
            <Check className="h-4 w-4" />
            <span>{batchSavedMsg}</span>
          </div>
        )}

        {/* Page Tabs */}
        {!searchQuery && (
          <div className="flex flex-wrap gap-1.5 border-t border-ivory-200 pt-4">
            {CMS_TABS.map((tab) => {
              const isAct = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isAct
                      ? "bg-navy-950 text-gold-300 shadow-sm"
                      : "border border-slate-200 bg-ivory-50/70 text-navy-900 hover:border-gold-500/60 hover:bg-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {!searchQuery && activeTabMeta && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm bg-ivory-50 px-3.5 py-2.5 text-xs text-slate-600">
            <span>{activeTabMeta.description}</span>
            {activeTab === "blog" && (
              <Link
                href="/admin/blog"
                className="inline-flex items-center gap-1 font-semibold text-navy-950 underline hover:text-gold-700"
              >
                <span>Open Article Publisher (/admin/blog)</span>
                <ExternalLink className="h-3 w-3" />
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Grouped Dynamic Text & Visibility Sections */}
      {groupedFields.map(([groupTitle, fields]) => (
        <div
          key={groupTitle}
          className="rounded-sm border border-navy-900/15 bg-white p-6 shadow-sm space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ivory-200 pb-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                Editable Page Section
              </span>
              <h2 className="font-serif text-2xl font-bold text-navy-950">
                {groupTitle}
              </h2>
            </div>
            <button
              type="button"
              disabled={batchSaving}
              onClick={saveCurrentTabBatch}
              className="rounded-sm bg-navy-950 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800"
            >
              Save Section
            </button>
          </div>

          <div className="space-y-5">
            {fields.map((field) => {
              const currentVal = values[field.key] ?? "";
              const isModifiedFromDefault = currentVal !== field.defaultValue;

              if (field.type === "toggle") {
                const isVis = currentVal !== "HIDDEN";
                return (
                  <div
                    key={field.key}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-slate-200 bg-ivory-50/70 p-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-navy-950">
                        {field.label}
                      </p>
                      <p className="text-xs text-slate-500">
                        Status:{" "}
                        <strong>
                          {isVis
                            ? "Visible on live website"
                            : "Hidden / removed from live website"}
                        </strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {savedKey === field.key && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <Check className="h-3.5 w-3.5" />
                          Saved
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          saveSingleField(
                            field.key,
                            isVis ? "HIDDEN" : "VISIBLE"
                          )
                        }
                        className={`inline-flex items-center gap-1.5 rounded-sm border px-3.5 py-1.5 text-xs font-semibold ${
                          isVis
                            ? "border-red-300 bg-red-50 text-red-800 hover:bg-red-100"
                            : "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                        }`}
                      >
                        {isVis ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            <span>Hide Section</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            <span>Show Section</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={field.key}
                  className="space-y-2 border-b border-ivory-100 pb-5 last:border-b-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                      {field.label}
                    </label>

                    <div className="flex flex-wrap items-center gap-3">
                      {isModifiedFromDefault && (
                        <button
                          type="button"
                          onClick={() =>
                            setValues((prev) => ({
                              ...prev,
                              [field.key]: field.defaultValue,
                            }))
                          }
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-navy-950"
                        >
                          <RotateCcw className="h-3 w-3" />
                          <span>Reset to Default</span>
                        </button>
                      )}

                      <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={placeholders[field.key] ?? false}
                          onChange={(e) =>
                            setPlaceholders((prev) => ({
                              ...prev,
                              [field.key]: e.target.checked,
                            }))
                          }
                          className="h-3.5 w-3.5 rounded-sm border-slate-300"
                        />
                        <span>Placeholder Flag</span>
                      </label>
                    </div>
                  </div>

                  {field.type === "single" ? (
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        type="text"
                        value={currentVal}
                        onChange={(e) =>
                          setValues((prev) => ({
                            ...prev,
                            [field.key]: e.target.value,
                          }))
                        }
                        placeholder="Leave empty to hide this text line on the page..."
                        className="flex-1 rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm text-navy-950 focus:border-gold-600 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => saveSingleField(field.key)}
                        className="shrink-0 rounded-sm border border-navy-900/25 bg-ivory-50 px-3.5 py-2 text-xs font-semibold text-navy-950 hover:bg-navy-950 hover:text-white transition-colors"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <RichTextField
                        rows={field.rows || 3}
                        value={currentVal}
                        onChange={(val) =>
                          setValues((prev) => ({ ...prev, [field.key]: val }))
                        }
                        allowBlocks={field.type === "markdown"}
                        allowInlineImages={field.type === "markdown"}
                      />
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => saveSingleField(field.key)}
                          className="rounded-sm border border-navy-900/25 bg-ivory-50 px-3.5 py-1.5 text-xs font-semibold text-navy-950 hover:bg-navy-950 hover:text-white transition-colors"
                        >
                          Save Block
                        </button>
                        {savedKey === field.key && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                            <Check className="h-3.5 w-3.5" />
                            Updated live
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {field.type === "single" && savedKey === field.key && (
                    <p className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <Check className="h-3.5 w-3.5" />
                      Updated live
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Structured Sub-Managers Embedded per Tab */}
      {!searchQuery && activeTab === "about" && (
        <div className="rounded-sm border-2 border-gold-500/50 bg-white p-6 shadow-sm space-y-6">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                  About Us Page • Governance Cards
                </span>
                {leadershipVisibility === "VISIBLE" ? (
                  <span className="inline-flex items-center gap-1 rounded-sm bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 border border-emerald-200">
                    <Eye className="h-3 w-3" />
                    Visible on About Page
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-sm bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 border border-slate-300">
                    <EyeOff className="h-3 w-3" />
                    Hidden / Removed from About Page
                  </span>
                )}
              </div>
              <h2 className="mt-1 font-serif text-2xl font-bold text-navy-950">
                Executive Leadership &amp; Directorate Cards Manager
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Upload executive portraits, format biographies, delete cards, or
                hide/remove the entire section with one click.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {leadershipVisibility === "VISIBLE" ? (
                <button
                  type="button"
                  disabled={savingLeadership}
                  onClick={() => saveLeadership("HIDDEN")}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-red-300 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-800 hover:bg-red-100 disabled:opacity-50"
                >
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>Hide / Remove Entire Section</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={savingLeadership}
                  onClick={() => saveLeadership("VISIBLE")}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Restore Section on About Page</span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                Section Intro / Governance Statement (Optional)
              </span>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showPlaceholderBanner}
                  onChange={(e) => setShowPlaceholderBanner(e.target.checked)}
                  className="h-4 w-4 rounded-sm border-slate-300"
                />
                <span>
                  Show &ldquo;Pending Stakeholder Upload&rdquo; Notice Banner
                </span>
              </label>
            </div>

            <RichTextField
              rows={2}
              value={leadershipNotice}
              onChange={setLeadershipNotice}
              allowBlocks={false}
            />
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                Leadership &amp; Directorate Cards ({profiles.length})
              </h3>

              <div className="flex flex-wrap items-center gap-2">
                {profiles.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setProfiles([]);
                      setShowPlaceholderBanner(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Trash2 className="h-3.5 w-3.5 text-red-600" />
                    <span>Clear All Cards</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={addProfile}
                  className="inline-flex items-center gap-1.5 rounded-sm bg-gold-500 px-3.5 py-1.5 text-xs font-semibold text-navy-950 hover:bg-gold-400"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Executive / Director</span>
                </button>
              </div>
            </div>

            {profiles.length > 0 && (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {profiles.map((prof, idx) => (
                  <div
                    key={prof.id}
                    className="rounded-sm border border-slate-200 bg-ivory-50/50 p-4 space-y-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-navy-950 text-gold-400">
                          <UserCheck className="h-4 w-4" />
                        </span>
                        <span className="text-xs font-semibold text-navy-950">
                          Profile #{idx + 1}
                        </span>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveProfile(idx, -1)}
                          disabled={idx === 0}
                          className="rounded-sm border border-slate-300 bg-white p-1 text-slate-600 disabled:opacity-35"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveProfile(idx, 1)}
                          disabled={idx === profiles.length - 1}
                          className="rounded-sm border border-slate-300 bg-white p-1 text-slate-600 disabled:opacity-35"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeProfile(prof.id)}
                          className="ml-1 inline-flex items-center gap-1 rounded-sm border border-red-200 bg-red-50 px-2 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase text-slate-600">
                          Executive Full Name
                        </label>
                        <input
                          type="text"
                          value={prof.fullName}
                          onChange={(e) =>
                            updateProfile(prof.id, { fullName: e.target.value })
                          }
                          className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold uppercase text-slate-600">
                          Official Role / Title *
                        </label>
                        <input
                          type="text"
                          value={prof.roleTitle}
                          onChange={(e) =>
                            updateProfile(prof.id, { roleTitle: e.target.value })
                          }
                          className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-sm"
                        />
                      </div>
                    </div>

                    <RichTextField
                      label="Executive Biography / Summary"
                      rows={3}
                      value={prof.bio}
                      onChange={(val) => updateProfile(prof.id, { bio: val })}
                      allowBlocks={false}
                    />

                    <ImageUploadField
                      compact
                      label="Portrait Photo (Upload File or Paste URL)"
                      value={prof.imageUrl || ""}
                      onChange={(url) =>
                        updateProfile(prof.id, { imageUrl: url })
                      }
                    />

                    <div className="flex justify-end">
                      <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={prof.isPlaceholder}
                          onChange={(e) =>
                            updateProfile(prof.id, {
                              isPlaceholder: e.target.checked,
                            })
                          }
                          className="h-4 w-4 rounded-sm border-slate-300"
                        />
                        <span>Flagged as Placeholder Card</span>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              disabled={savingLeadership}
              onClick={() => saveLeadership()}
              className="rounded-sm bg-navy-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800 disabled:opacity-50"
            >
              {savingLeadership
                ? "Saving..."
                : "Save Executive Leadership Cards"}
            </button>
            {leadershipSavedMsg && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <Check className="h-4 w-4" />
                {leadershipSavedMsg}
              </span>
            )}
            {leadershipError && (
              <span className="text-xs font-semibold text-red-700">
                {leadershipError}
              </span>
            )}
          </div>
        </div>
      )}

      {!searchQuery && activeTab === "divisions" && (
        <DivisionsDeepEditor
          initialDivisions={initialDivisions}
          settingsMap={itemMap}
        />
      )}

      {!searchQuery && activeTab === "projects" && (
        <ProjectsDeepEditor initialProjects={initialProjects} />
      )}

      {!searchQuery && activeTab === "careers" && (
        <CareersDeepEditor initialJobs={initialJobs} />
      )}
    </div>
  );
}
