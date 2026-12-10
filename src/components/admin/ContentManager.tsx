"use client";

import React, { useState } from "react";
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
  ChevronDown,
  ChevronUp,
  FolderKanban,
} from "lucide-react";
import {
  DEFAULT_LEADERSHIP_NOTICE,
  parseLeadershipProfiles,
  type LeadershipProfile,
} from "@/lib/leadership";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { RichTextField } from "@/components/admin/RichTextField";

interface ContentItem {
  key: string;
  section: string;
  label: string;
  value: string;
  isPlaceholder: boolean;
}

interface ProjectRow {
  id: string;
  slug: string;
  title: string;
  divisionSlug: string;
  location: string;
  isPlaceholder: boolean;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  coverImageUrl: string;
  status: string;
}

const LEADERSHIP_KEYS = new Set([
  "about.leadership_visibility",
  "about.leadership_notice",
  "about.leadership_profiles",
]);

export function ContentManager({
  items,
  initialProjects = [],
}: {
  items: ContentItem[];
  initialProjects?: ProjectRow[];
}) {
  const router = useRouter();

  const itemMap = Object.fromEntries(items.map((i) => [i.key, i]));
  const standardItems = items.filter((i) => !LEADERSHIP_KEYS.has(i.key));

  // Standard text fields state
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(standardItems.map((i) => [i.key, i.value]))
  );
  const [placeholders, setPlaceholders] = useState<Record<string, boolean>>(
    Object.fromEntries(standardItems.map((i) => [i.key, i.isPlaceholder]))
  );
  const [savedKey, setSavedKey] = useState<string | null>(null);

  // Executive Leadership & Directorate state
  const initialVisibility =
    itemMap["about.leadership_visibility"]?.value === "HIDDEN"
      ? "HIDDEN"
      : "VISIBLE";
  const initialNotice =
    itemMap["about.leadership_notice"]?.value ?? DEFAULT_LEADERSHIP_NOTICE;
  const initialShowBanner =
    itemMap["about.leadership_notice"]?.isPlaceholder ?? true;
  const initialProfiles = parseLeadershipProfiles(
    itemMap["about.leadership_profiles"]?.value
  );

  const [leadershipVisibility, setLeadershipVisibility] = useState<
    "VISIBLE" | "HIDDEN"
  >(initialVisibility);
  const [leadershipNotice, setLeadershipNotice] =
    useState<string>(initialNotice);
  const [showPlaceholderBanner, setShowPlaceholderBanner] =
    useState<boolean>(initialShowBanner);
  const [profiles, setProfiles] =
    useState<LeadershipProfile[]>(initialProfiles);
  const [savingLeadership, setSavingLeadership] = useState(false);
  const [leadershipSavedMsg, setLeadershipSavedMsg] = useState<string | null>(
    null
  );
  const [leadershipError, setLeadershipError] = useState<string | null>(null);

  // Projects & Case Studies state
  const [projectsList, setProjectsList] =
    useState<ProjectRow[]>(initialProjects);
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);
  const [savedProjectId, setSavedProjectId] = useState<string | null>(null);
  const [savingProjectId, setSavingProjectId] = useState<string | null>(null);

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

  async function saveLeadership(
    overrideVisibility?: "VISIBLE" | "HIDDEN",
    overrideProfiles?: LeadershipProfile[],
    overrideBanner?: boolean
  ) {
    setSavingLeadership(true);
    setLeadershipError(null);
    const nextVis = overrideVisibility ?? leadershipVisibility;
    const nextProfiles = overrideProfiles ?? profiles;
    const nextBanner = overrideBanner ?? showPlaceholderBanner;

    try {
      const resp = await fetch("/api/admin/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target: "leadership_section",
          visibility: nextVis,
          notice: leadershipNotice,
          showPlaceholderBanner: nextBanner,
          profiles: nextProfiles,
        }),
      });
      if (!resp.ok) {
        const err = await resp.json().catch(() => null);
        setLeadershipError(
          err?.error || "Failed to update Executive Leadership section."
        );
      } else {
        setLeadershipVisibility(nextVis);
        setProfiles(nextProfiles);
        setShowPlaceholderBanner(nextBanner);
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

  function updateProjectLocal(id: string, patch: Partial<ProjectRow>) {
    setProjectsList((prev) =>
      prev.map((proj) => (proj.id === id ? { ...proj, ...patch } : proj))
    );
  }

  async function saveProject(proj: ProjectRow) {
    setSavingProjectId(proj.id);
    try {
      const resp = await fetch("/api/admin/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target: "project",
          id: proj.id,
          title: proj.title,
          location: proj.location,
          coverImageUrl: proj.coverImageUrl,
          summary: proj.summary,
          challenge: proj.challenge,
          solution: proj.solution,
          outcome: proj.outcome,
          isPlaceholder: proj.isPlaceholder,
          status: proj.status,
        }),
      });
      if (resp.ok) {
        setSavedProjectId(proj.id);
        setTimeout(() => setSavedProjectId(null), 2500);
        router.refresh();
      }
    } finally {
      setSavingProjectId(null);
    }
  }

  return (
    <div className="space-y-8">
      {/* 1. Dedicated Executive Leadership & Directorate Manager */}
      <div className="rounded-sm border-2 border-gold-500/50 bg-white p-6 shadow-sm space-y-6">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-700">
                About Us Page • Governance Block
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
              Executive Leadership &amp; Directorate Manager
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Upload executive portraits, format biographies (bold, lists, line
              breaks), delete individual cards, or hide/remove the entire
              section from the About Us page with one click.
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

        {/* Section Intro & Placeholder Banner Toggle */}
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
              <span>Show &ldquo;Pending Stakeholder Upload&rdquo; Notice Banner</span>
            </label>
          </div>

          <RichTextField
            rows={2}
            value={leadershipNotice}
            onChange={setLeadershipNotice}
            allowBlocks={false}
            placeholder="Optional introductory text shown beneath the 'Executive Leadership & Directorate' heading..."
          />
        </div>

        {/* Individual Executive & Director Profile Cards */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                Leadership &amp; Directorate Cards ({profiles.length})
              </h3>
              <p className="text-xs text-slate-500">
                Uncheck &ldquo;Placeholder Card&rdquo; once you enter a verified
                executive&apos;s name, portrait, and biography.
              </p>
            </div>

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

          {profiles.length === 0 ? (
            <div className="rounded-sm border border-dashed border-slate-300 bg-ivory-50/60 p-6 text-center text-xs text-slate-600">
              No individual profile cards configured. Click{" "}
              <strong>Add Executive / Director</strong> to add leadership cards,
              or click <strong>Save Executive Leadership Settings</strong> below
              to keep only the section text (or hide the section completely).
            </div>
          ) : (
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
                        title="Move Up"
                        className="rounded-sm border border-slate-300 bg-white p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-35"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveProfile(idx, 1)}
                        disabled={idx === profiles.length - 1}
                        title="Move Down"
                        className="rounded-sm border border-slate-300 bg-white p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-35"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeProfile(prof.id)}
                        title="Delete Profile Card"
                        className="ml-1 inline-flex items-center gap-1 rounded-sm border border-red-200 bg-red-50 px-2 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                        Executive Full Name
                      </label>
                      <input
                        type="text"
                        value={prof.fullName}
                        onChange={(e) =>
                          updateProfile(prof.id, { fullName: e.target.value })
                        }
                        placeholder="e.g. Chief / Mr. / Mrs. Full Name"
                        className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-navy-950"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                        Official Role / Title *
                      </label>
                      <input
                        type="text"
                        value={prof.roleTitle}
                        onChange={(e) =>
                          updateProfile(prof.id, { roleTitle: e.target.value })
                        }
                        placeholder="e.g. Managing Director / CEO"
                        className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-navy-950"
                      />
                    </div>
                  </div>

                  <RichTextField
                    label="Executive Biography / Summary"
                    rows={3}
                    value={prof.bio}
                    onChange={(val) => updateProfile(prof.id, { bio: val })}
                    allowBlocks={false}
                    placeholder="Concise verified professional background and mandate..."
                  />

                  <ImageUploadField
                    compact
                    label="Portrait Photo (Upload File or Paste URL)"
                    value={prof.imageUrl || ""}
                    onChange={(url) =>
                      updateProfile(prof.id, { imageUrl: url })
                    }
                    placeholder="Optional portrait URL or upload photo above"
                  />

                  <div className="flex justify-end pt-1">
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

        {/* Save Bar */}
        <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
          <button
            type="button"
            disabled={savingLeadership}
            onClick={() => saveLeadership()}
            className="rounded-sm bg-navy-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800 disabled:opacity-50"
          >
            {savingLeadership
              ? "Saving..."
              : "Save Executive Leadership Settings"}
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

      {/* 2. Standard Corporate Settings & Statements */}
      <div className="space-y-5">
        {standardItems.map((item) => (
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

            <RichTextField
              rows={2}
              value={values[item.key] || ""}
              onChange={(val) =>
                setValues((prev) => ({ ...prev, [item.key]: val }))
              }
              allowBlocks={false}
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

      {/* 3. Projects & Case Studies Media & Narrative Manager */}
      {projectsList.length > 0 && (
        <div className="rounded-sm border border-navy-900/15 bg-white p-6 shadow-sm space-y-5">
          <div className="border-b border-ivory-200 pb-4">
            <div className="flex items-center gap-2 text-gold-700">
              <FolderKanban className="h-4 w-4" />
              <span className="text-[11px] font-semibold uppercase tracking-wider">
                Portfolio &amp; Case Studies CMS
              </span>
            </div>
            <h2 className="mt-1 font-serif text-2xl font-bold text-navy-950">
              Projects &amp; Case Studies Images and Narratives
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Upload project cover photos or edit case-study narratives with
              bolding, lists, and line breaks.
            </p>
          </div>

          <div className="space-y-3">
            {projectsList.map((proj) => {
              const isOpen = openProjectId === proj.id;
              return (
                <div
                  key={proj.id}
                  className="rounded-sm border border-slate-200 bg-ivory-50/40"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenProjectId(isOpen ? null : proj.id)
                    }
                    className="flex w-full items-center justify-between gap-4 p-4 text-left hover:bg-ivory-50"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={proj.coverImageUrl}
                        alt={proj.title}
                        className="h-11 w-16 shrink-0 rounded-sm object-cover border border-slate-200"
                      />
                      <div className="min-w-0">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-700">
                          {proj.divisionSlug.replace("-", " ")} • {proj.status}
                        </span>
                        <h3 className="font-serif text-lg font-bold text-navy-950 truncate">
                          {proj.title}
                        </h3>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy-950 shrink-0">
                      <span>{isOpen ? "Close" : "Edit Image & Copy"}</span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-200 bg-white p-5 space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold uppercase text-navy-900">
                            Project / Case Study Title
                          </label>
                          <input
                            type="text"
                            value={proj.title}
                            onChange={(e) =>
                              updateProjectLocal(proj.id, {
                                title: e.target.value,
                              })
                            }
                            className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase text-navy-900">
                            Location / Corridor
                          </label>
                          <input
                            type="text"
                            value={proj.location}
                            onChange={(e) =>
                              updateProjectLocal(proj.id, {
                                location: e.target.value,
                              })
                            }
                            className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                          />
                        </div>
                      </div>

                      <ImageUploadField
                        label="Project Cover Image (Upload File or Paste URL)"
                        value={proj.coverImageUrl}
                        onChange={(url) =>
                          updateProjectLocal(proj.id, { coverImageUrl: url })
                        }
                        allowClear={false}
                      />

                      <RichTextField
                        label="Executive Summary"
                        rows={2}
                        value={proj.summary}
                        onChange={(val) =>
                          updateProjectLocal(proj.id, { summary: val })
                        }
                        allowBlocks={false}
                      />

                      <RichTextField
                        label="01 • Mandate Context & Challenge"
                        rows={3}
                        value={proj.challenge}
                        onChange={(val) =>
                          updateProjectLocal(proj.id, { challenge: val })
                        }
                        allowBlocks={true}
                      />

                      <RichTextField
                        label="02 • Execution Methodology & Solution"
                        rows={3}
                        value={proj.solution}
                        onChange={(val) =>
                          updateProjectLocal(proj.id, { solution: val })
                        }
                        allowBlocks={true}
                      />

                      <RichTextField
                        label="03 • Deliverables & Verified Outcome"
                        rows={3}
                        value={proj.outcome}
                        onChange={(val) =>
                          updateProjectLocal(proj.id, { outcome: val })
                        }
                        allowBlocks={true}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <div className="flex flex-wrap items-center gap-4">
                          <select
                            value={proj.status}
                            onChange={(e) =>
                              updateProjectLocal(proj.id, {
                                status: e.target.value,
                              })
                            }
                            className="rounded-sm border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy-950"
                          >
                            <option value="PUBLISHED">PUBLISHED</option>
                            <option value="DRAFT">DRAFT (Hidden)</option>
                          </select>

                          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={proj.isPlaceholder}
                              onChange={(e) =>
                                updateProjectLocal(proj.id, {
                                  isPlaceholder: e.target.checked,
                                })
                              }
                              className="h-4 w-4 rounded-sm border-slate-300"
                            />
                            <span>Flagged as Framework Placeholder</span>
                          </label>
                        </div>

                        <div className="flex items-center gap-3">
                          {savedProjectId === proj.id && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                              <Check className="h-4 w-4" />
                              Saved live
                            </span>
                          )}
                          <button
                            type="button"
                            disabled={savingProjectId === proj.id}
                            onClick={() => saveProject(proj)}
                            className="rounded-sm bg-navy-950 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800 disabled:opacity-50"
                          >
                            {savingProjectId === proj.id
                              ? "Saving..."
                              : "Save Project"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
