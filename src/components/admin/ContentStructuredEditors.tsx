"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  Building2,
  FolderKanban,
  Briefcase,
} from "lucide-react";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { RichTextField } from "@/components/admin/RichTextField";
import {
  parseDivisionExtras,
  type DivisionHighlight,
  type DivisionCallout,
  type SiteSettingsLike,
} from "@/lib/cms-schema";

export interface DivisionRow {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  overview: string;
  heroImage: string;
  servicesJson: string;
  processJson: string;
  isActive: boolean;
}

export interface ProjectRow {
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

export interface JobRow {
  id: string;
  slug: string;
  title: string;
  divisionName: string;
  location: string;
  employmentType: string;
  summary: string;
  description: string;
  requirementsJson: string;
  isPlaceholder: boolean;
  status: string;
}

interface DivisionEditableState extends DivisionRow {
  services: { title: string; description: string }[];
  processSteps: { step: string; title: string; description: string }[];
  highlights: DivisionHighlight[];
  callout: DivisionCallout;
}

export function DivisionsDeepEditor({
  initialDivisions,
  settingsMap,
}: {
  initialDivisions: DivisionRow[];
  settingsMap: SiteSettingsLike;
}) {
  const router = useRouter();
  const [divisions, setDivisions] = useState<DivisionEditableState[]>(() =>
    initialDivisions.map((d) => {
      let services: { title: string; description: string }[] = [];
      let processSteps: { step: string; title: string; description: string }[] =
        [];
      try {
        services = JSON.parse(d.servicesJson);
      } catch {
        services = [];
      }
      try {
        processSteps = JSON.parse(d.processJson);
      } catch {
        processSteps = [];
      }
      const extras = parseDivisionExtras(settingsMap, d.slug);
      return {
        ...d,
        services,
        processSteps,
        highlights: extras.highlights,
        callout: extras.callout,
      };
    })
  );
  const [openId, setOpenId] = useState<string | null>(
    initialDivisions[0]?.id || null
  );
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  function patchDiv(id: string, patch: Partial<DivisionEditableState>) {
    setDivisions((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...patch } : d))
    );
  }

  async function saveDivision(div: DivisionEditableState) {
    setSavingId(div.id);
    try {
      const resp = await fetch("/api/admin/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target: "division_full",
          id: div.id,
          slug: div.slug,
          name: div.name,
          tagline: div.tagline,
          summary: div.summary,
          overview: div.overview,
          heroImage: div.heroImage,
          isActive: div.isActive,
          services: div.services,
          processSteps: div.processSteps,
          highlights: div.highlights,
          callout: div.callout,
        }),
      });
      if (resp.ok) {
        setSavedId(div.id);
        setTimeout(() => setSavedId(null), 2500);
        router.refresh();
      }
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div className="rounded-sm border-2 border-gold-500/40 bg-white p-6 shadow-sm space-y-5">
      <div className="border-b border-ivory-200 pb-4">
        <div className="flex items-center gap-2 text-gold-700">
          <Building2 className="h-4 w-4" />
          <span className="text-[11px] font-semibold uppercase tracking-wider">
            Individual Division Landing Pages (/divisions/[slug])
          </span>
        </div>
        <h2 className="mt-1 font-serif text-2xl font-bold text-navy-950">
          All Four Business Divisions — Complete Page &amp; Card Editors
        </h2>
        <p className="mt-1 text-xs text-slate-600">
          Expand any operating division below to edit its hero image, summary,
          mandate overview, 4 strategic pillar cards, special callout banner,
          specialized services list, and 4-stage execution protocol.
        </p>
      </div>

      <div className="space-y-4">
        {divisions.map((div) => {
          const isOpen = openId === div.id;
          return (
            <div
              key={div.id}
              className="rounded-sm border border-slate-200 bg-ivory-50/40"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : div.id)}
                className="flex w-full items-center justify-between gap-4 p-4 text-left hover:bg-ivory-50"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={div.heroImage}
                    alt={div.name}
                    className="h-11 w-16 shrink-0 rounded-sm object-cover border border-slate-200"
                  />
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] font-semibold uppercase text-gold-700">
                      /divisions/{div.slug} •{" "}
                      {div.isActive ? "ACTIVE" : "HIDDEN"}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-navy-950 truncate">
                      {div.name}
                    </h3>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy-950 shrink-0">
                  <span>{isOpen ? "Collapse" : "Edit Full Division Page"}</span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-slate-200 bg-white p-5 space-y-6">
                  {/* Core Identity & Hero Image */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-navy-900">
                        Division Display Name
                      </label>
                      <input
                        type="text"
                        value={div.name}
                        onChange={(e) =>
                          patchDiv(div.id, { name: e.target.value })
                        }
                        className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-navy-900">
                        Hero Tagline
                      </label>
                      <input
                        type="text"
                        value={div.tagline}
                        onChange={(e) =>
                          patchDiv(div.id, { tagline: e.target.value })
                        }
                        className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <ImageUploadField
                    label="Division Hero & Card Image (Upload File or Paste URL)"
                    value={div.heroImage}
                    onChange={(url) => patchDiv(div.id, { heroImage: url })}
                    allowClear={false}
                  />

                  <RichTextField
                    label="Hero & Card Executive Summary"
                    rows={2}
                    value={div.summary}
                    onChange={(val) => patchDiv(div.id, { summary: val })}
                    allowBlocks={false}
                  />

                  <RichTextField
                    label="Detailed Mandate Overview"
                    rows={4}
                    value={div.overview}
                    onChange={(val) => patchDiv(div.id, { overview: val })}
                    allowBlocks={true}
                  />

                  {/* 4 Strategic Highlights (Pillars 01..04) */}
                  <div className="space-y-3 border-t border-ivory-200 pt-5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                        Strategic Pillar Cards ({div.highlights.length})
                      </h4>
                      <button
                        type="button"
                        onClick={() =>
                          patchDiv(div.id, {
                            highlights: [
                              ...div.highlights,
                              { title: "New Pillar", detail: "Pillar detail..." },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-sm bg-ivory-100 px-2.5 py-1 text-xs font-semibold text-navy-950 hover:bg-gold-300/30"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add Pillar</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {div.highlights.map((hl, idx) => (
                        <div
                          key={idx}
                          className="rounded-sm border border-slate-200 bg-ivory-50/50 p-3.5 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold uppercase text-gold-700">
                              Pillar 0{idx + 1}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                patchDiv(div.id, {
                                  highlights: div.highlights.filter(
                                    (_, i) => i !== idx
                                  ),
                                })
                              }
                              className="text-xs text-red-600 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                          <input
                            type="text"
                            value={hl.title}
                            onChange={(e) => {
                              const next = [...div.highlights];
                              next[idx] = { ...hl, title: e.target.value };
                              patchDiv(div.id, { highlights: next });
                            }}
                            placeholder="Pillar Title"
                            className="w-full rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                          />
                          <RichTextField
                            rows={2}
                            value={hl.detail}
                            onChange={(val) => {
                              const next = [...div.highlights];
                              next[idx] = { ...hl, detail: val };
                              patchDiv(div.id, { highlights: next });
                            }}
                            allowBlocks={false}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Specialized Services & Deliverables */}
                  <div className="space-y-3 border-t border-ivory-200 pt-5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                        Specialized Services &amp; Deliverables (
                        {div.services.length})
                      </h4>
                      <button
                        type="button"
                        onClick={() =>
                          patchDiv(div.id, {
                            services: [
                              ...div.services,
                              {
                                title: "New Service Capability",
                                description: "Service deliverable description...",
                              },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-sm bg-ivory-100 px-2.5 py-1 text-xs font-semibold text-navy-950 hover:bg-gold-300/30"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add Service</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {div.services.map((svc, idx) => (
                        <div
                          key={idx}
                          className="rounded-sm border border-slate-200 bg-ivory-50/50 p-3.5 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold uppercase text-navy-900">
                              Service #{idx + 1}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                patchDiv(div.id, {
                                  services: div.services.filter(
                                    (_, i) => i !== idx
                                  ),
                                })
                              }
                              className="text-xs text-red-600 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                          <input
                            type="text"
                            value={svc.title}
                            onChange={(e) => {
                              const next = [...div.services];
                              next[idx] = { ...svc, title: e.target.value };
                              patchDiv(div.id, { services: next });
                            }}
                            className="w-full rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                          />
                          <RichTextField
                            rows={2}
                            value={svc.description}
                            onChange={(val) => {
                              const next = [...div.services];
                              next[idx] = { ...svc, description: val };
                              patchDiv(div.id, { services: next });
                            }}
                            allowBlocks={false}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Special Callout Banner */}
                  <div className="space-y-3 border-t border-ivory-200 pt-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                        Dark Navy Special Callout Box
                      </h4>
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy-900 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={div.callout.visible}
                          onChange={(e) =>
                            patchDiv(div.id, {
                              callout: {
                                ...div.callout,
                                visible: e.target.checked,
                              },
                            })
                          }
                          className="h-4 w-4 rounded-sm"
                        />
                        <span>Display Callout Box on Division Page</span>
                      </label>
                    </div>
                    {div.callout.visible && (
                      <div className="rounded-sm border border-slate-200 bg-ivory-50/50 p-4 space-y-3">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label className="block text-[11px] font-semibold uppercase text-slate-600">
                              Callout Eyebrow
                            </label>
                            <input
                              type="text"
                              value={div.callout.eyebrow}
                              onChange={(e) =>
                                patchDiv(div.id, {
                                  callout: {
                                    ...div.callout,
                                    eyebrow: e.target.value,
                                  },
                                })
                              }
                              className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold uppercase text-slate-600">
                              Callout Heading
                            </label>
                            <input
                              type="text"
                              value={div.callout.title}
                              onChange={(e) =>
                                patchDiv(div.id, {
                                  callout: {
                                    ...div.callout,
                                    title: e.target.value,
                                  },
                                })
                              }
                              className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                            />
                          </div>
                        </div>
                        <RichTextField
                          label="Callout Description"
                          rows={2}
                          value={div.callout.description}
                          onChange={(val) =>
                            patchDiv(div.id, {
                              callout: { ...div.callout, description: val },
                            })
                          }
                          allowBlocks={false}
                        />
                      </div>
                    )}
                  </div>

                  {/* 4-Stage Execution Protocol */}
                  <div className="space-y-3 border-t border-ivory-200 pt-5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                        Execution Protocol Stages ({div.processSteps.length})
                      </h4>
                      <button
                        type="button"
                        onClick={() =>
                          patchDiv(div.id, {
                            processSteps: [
                              ...div.processSteps,
                              {
                                step: `0${div.processSteps.length + 1}`,
                                title: "New Stage",
                                description: "Stage description...",
                              },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-sm bg-ivory-100 px-2.5 py-1 text-xs font-semibold text-navy-950 hover:bg-gold-300/30"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add Stage</span>
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {div.processSteps.map((st, idx) => (
                        <div
                          key={idx}
                          className="rounded-sm border border-slate-200 bg-ivory-50/50 p-3.5 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <input
                              type="text"
                              value={st.step}
                              onChange={(e) => {
                                const next = [...div.processSteps];
                                next[idx] = { ...st, step: e.target.value };
                                patchDiv(div.id, { processSteps: next });
                              }}
                              className="w-16 rounded-sm border border-slate-300 bg-white px-2 py-1 text-xs font-bold text-gold-700"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                patchDiv(div.id, {
                                  processSteps: div.processSteps.filter(
                                    (_, i) => i !== idx
                                  ),
                                })
                              }
                              className="text-xs text-red-600 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                          <input
                            type="text"
                            value={st.title}
                            onChange={(e) => {
                              const next = [...div.processSteps];
                              next[idx] = { ...st, title: e.target.value };
                              patchDiv(div.id, { processSteps: next });
                            }}
                            className="w-full rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                          />
                          <RichTextField
                            rows={2}
                            value={st.description}
                            onChange={(val) => {
                              const next = [...div.processSteps];
                              next[idx] = { ...st, description: val };
                              patchDiv(div.id, { processSteps: next });
                            }}
                            allowBlocks={false}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Active Toggle & Save Button */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy-900 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={div.isActive}
                        onChange={(e) =>
                          patchDiv(div.id, { isActive: e.target.checked })
                        }
                        className="h-4 w-4 rounded-sm"
                      />
                      <span>Division Active &amp; Visible on Website</span>
                    </label>

                    <div className="flex items-center gap-3">
                      {savedId === div.id && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <Check className="h-4 w-4" />
                          Division updated live
                        </span>
                      )}
                      <button
                        type="button"
                        disabled={savingId === div.id}
                        onClick={() => saveDivision(div)}
                        className="rounded-sm bg-navy-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800 disabled:opacity-50"
                      >
                        {savingId === div.id
                          ? "Saving..."
                          : `Save ${div.name}`}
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
  );
}

export function ProjectsDeepEditor({
  initialProjects,
}: {
  initialProjects: ProjectRow[];
}) {
  const router = useRouter();
  const [projectsList, setProjectsList] =
    useState<ProjectRow[]>(initialProjects);
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  function updateLocal(id: string, patch: Partial<ProjectRow>) {
    setProjectsList((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
    );
  }

  async function createNewProject() {
    setCreating(true);
    try {
      const resp = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target: "project_create",
          title: "New Project / Case Study",
          divisionSlug: "automobile",
          isPlaceholder: false,
          status: "PUBLISHED",
        }),
      });
      const data = await resp.json().catch(() => null);
      if (resp.ok && data?.project) {
        setProjectsList((prev) => [data.project, ...prev]);
        setOpenProjectId(data.project.id);
        router.refresh();
      }
    } finally {
      setCreating(false);
    }
  }

  async function saveProject(proj: ProjectRow) {
    setSavingId(proj.id);
    try {
      const resp = await fetch("/api/admin/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target: "project",
          ...proj,
        }),
      });
      if (resp.ok) {
        setSavedId(proj.id);
        setTimeout(() => setSavedId(null), 2500);
        router.refresh();
      }
    } finally {
      setSavingId(null);
    }
  }

  async function deleteProject(id: string) {
    const resp = await fetch("/api/admin/content", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ target: "project_delete", id }),
    });
    if (resp.ok) {
      setProjectsList((prev) => prev.filter((p) => p.id !== id));
      router.refresh();
    }
  }

  return (
    <div className="rounded-sm border-2 border-gold-500/40 bg-white p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory-200 pb-4">
        <div>
          <div className="flex items-center gap-2 text-gold-700">
            <FolderKanban className="h-4 w-4" />
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              Portfolio &amp; Case Studies Records
            </span>
          </div>
          <h2 className="mt-1 font-serif text-2xl font-bold text-navy-950">
            Projects &amp; Case Studies ({projectsList.length})
          </h2>
        </div>

        <button
          type="button"
          disabled={creating}
          onClick={createNewProject}
          className="inline-flex items-center gap-1.5 rounded-sm bg-gold-500 px-4 py-2 text-xs font-semibold text-navy-950 hover:bg-gold-400"
        >
          <Plus className="h-4 w-4" />
          <span>{creating ? "Creating..." : "Add New Case Study"}</span>
        </button>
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
                onClick={() => setOpenProjectId(isOpen ? null : proj.id)}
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
                  <span>{isOpen ? "Close" : "Edit Case Study"}</span>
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
                    <div>
                      <label className="block text-xs font-semibold uppercase text-navy-900">
                        Project Title
                      </label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) =>
                          updateLocal(proj.id, { title: e.target.value })
                        }
                        className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-navy-900">
                        Division
                      </label>
                      <select
                        value={proj.divisionSlug}
                        onChange={(e) =>
                          updateLocal(proj.id, { divisionSlug: e.target.value })
                        }
                        className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      >
                        <option value="automobile">Automobile Services</option>
                        <option value="consultancy">Consultancy Services</option>
                        <option value="solar-energy">Solar Energy Solutions</option>
                        <option value="import-export">Import and Export</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-navy-900">
                        Location / Corridor
                      </label>
                      <input
                        type="text"
                        value={proj.location}
                        onChange={(e) =>
                          updateLocal(proj.id, { location: e.target.value })
                        }
                        className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <ImageUploadField
                    label="Project Cover Image (Upload File or Paste URL)"
                    value={proj.coverImageUrl}
                    onChange={(url) =>
                      updateLocal(proj.id, { coverImageUrl: url })
                    }
                    allowClear={false}
                  />

                  <RichTextField
                    label="Executive Summary"
                    rows={2}
                    value={proj.summary}
                    onChange={(val) => updateLocal(proj.id, { summary: val })}
                    allowBlocks={false}
                  />

                  <RichTextField
                    label="01 • Mandate Context & Challenge"
                    rows={3}
                    value={proj.challenge}
                    onChange={(val) => updateLocal(proj.id, { challenge: val })}
                    allowBlocks={true}
                  />

                  <RichTextField
                    label="02 • Execution Methodology & Solution"
                    rows={3}
                    value={proj.solution}
                    onChange={(val) => updateLocal(proj.id, { solution: val })}
                    allowBlocks={true}
                  />

                  <RichTextField
                    label="03 • Deliverables & Verified Outcome"
                    rows={3}
                    value={proj.outcome}
                    onChange={(val) => updateLocal(proj.id, { outcome: val })}
                    allowBlocks={true}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
                    <div className="flex flex-wrap items-center gap-4">
                      <select
                        value={proj.status}
                        onChange={(e) =>
                          updateLocal(proj.id, { status: e.target.value })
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
                            updateLocal(proj.id, {
                              isPlaceholder: e.target.checked,
                            })
                          }
                          className="h-4 w-4 rounded-sm border-slate-300"
                        />
                        <span>Flagged as Framework Placeholder</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => deleteProject(proj.id)}
                        className="inline-flex items-center gap-1 rounded-sm border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      {savedId === proj.id && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <Check className="h-4 w-4" />
                          Saved live
                        </span>
                      )}
                      <button
                        type="button"
                        disabled={savingId === proj.id}
                        onClick={() => saveProject(proj)}
                        className="rounded-sm bg-navy-950 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800"
                      >
                        {savingId === proj.id ? "Saving..." : "Save Case Study"}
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
  );
}

export function CareersDeepEditor({ initialJobs }: { initialJobs: JobRow[] }) {
  const router = useRouter();
  const [jobsList, setJobsList] = useState<
    (JobRow & { requirements: string[] })[]
  >(() =>
    initialJobs.map((j) => {
      let requirements: string[] = [];
      try {
        requirements = JSON.parse(j.requirementsJson);
      } catch {
        requirements = [];
      }
      return { ...j, requirements };
    })
  );
  const [openJobId, setOpenJobId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  function updateJobLocal(
    id: string,
    patch: Partial<JobRow & { requirements: string[] }>
  ) {
    setJobsList((prev) =>
      prev.map((j) => (j.id === id ? { ...j, ...patch } : j))
    );
  }

  async function createNewJob() {
    setCreating(true);
    try {
      const resp = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target: "job_create",
          title: "New Role Requisition",
          requirements: ["Proven domain competence and integrity."],
          isPlaceholder: false,
          status: "OPEN",
        }),
      });
      const data = await resp.json().catch(() => null);
      if (resp.ok && data?.job) {
        setJobsList((prev) => [
          {
            ...data.job,
            requirements: ["Proven domain competence and integrity."],
          },
          ...prev,
        ]);
        setOpenJobId(data.job.id);
        router.refresh();
      }
    } finally {
      setCreating(false);
    }
  }

  async function saveJob(job: JobRow & { requirements: string[] }) {
    setSavingId(job.id);
    try {
      const resp = await fetch("/api/admin/content", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          target: "job",
          id: job.id,
          title: job.title,
          divisionName: job.divisionName,
          location: job.location,
          employmentType: job.employmentType,
          summary: job.summary,
          description: job.description,
          requirements: job.requirements,
          isPlaceholder: job.isPlaceholder,
          status: job.status,
        }),
      });
      if (resp.ok) {
        setSavedId(job.id);
        setTimeout(() => setSavedId(null), 2500);
        router.refresh();
      }
    } finally {
      setSavingId(null);
    }
  }

  async function deleteJob(id: string) {
    const resp = await fetch("/api/admin/content", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ target: "job_delete", id }),
    });
    if (resp.ok) {
      setJobsList((prev) => prev.filter((j) => j.id !== id));
      router.refresh();
    }
  }

  return (
    <div className="rounded-sm border-2 border-gold-500/40 bg-white p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory-200 pb-4">
        <div>
          <div className="flex items-center gap-2 text-gold-700">
            <Briefcase className="h-4 w-4" />
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              Careers &amp; Talent Requisitions
            </span>
          </div>
          <h2 className="mt-1 font-serif text-2xl font-bold text-navy-950">
            Role Postings &amp; Specifications ({jobsList.length})
          </h2>
        </div>

        <button
          type="button"
          disabled={creating}
          onClick={createNewJob}
          className="inline-flex items-center gap-1.5 rounded-sm bg-gold-500 px-4 py-2 text-xs font-semibold text-navy-950 hover:bg-gold-400"
        >
          <Plus className="h-4 w-4" />
          <span>{creating ? "Creating..." : "Create New Role"}</span>
        </button>
      </div>

      <div className="space-y-3">
        {jobsList.map((job) => {
          const isOpen = openJobId === job.id;
          return (
            <div
              key={job.id}
              className="rounded-sm border border-slate-200 bg-ivory-50/40"
            >
              <button
                type="button"
                onClick={() => setOpenJobId(isOpen ? null : job.id)}
                className="flex w-full items-center justify-between gap-4 p-4 text-left hover:bg-ivory-50"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-700">
                    {job.divisionName} • {job.location} • {job.status}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-navy-950">
                    {job.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-navy-950 shrink-0">
                  <span>{isOpen ? "Close" : "Edit Role"}</span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-slate-200 bg-white p-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-navy-900">
                        Role Title
                      </label>
                      <input
                        type="text"
                        value={job.title}
                        onChange={(e) =>
                          updateJobLocal(job.id, { title: e.target.value })
                        }
                        className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-navy-900">
                        Division Name
                      </label>
                      <input
                        type="text"
                        value={job.divisionName}
                        onChange={(e) =>
                          updateJobLocal(job.id, {
                            divisionName: e.target.value,
                          })
                        }
                        className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-navy-900">
                        Location
                      </label>
                      <input
                        type="text"
                        value={job.location}
                        onChange={(e) =>
                          updateJobLocal(job.id, { location: e.target.value })
                        }
                        className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-navy-900">
                        Employment Type
                      </label>
                      <input
                        type="text"
                        value={job.employmentType}
                        onChange={(e) =>
                          updateJobLocal(job.id, {
                            employmentType: e.target.value,
                          })
                        }
                        className="mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <RichTextField
                    label="Role Summary"
                    rows={2}
                    value={job.summary}
                    onChange={(val) => updateJobLocal(job.id, { summary: val })}
                    allowBlocks={false}
                  />

                  <RichTextField
                    label="Detailed Role Description"
                    rows={4}
                    value={job.description}
                    onChange={(val) =>
                      updateJobLocal(job.id, { description: val })
                    }
                    allowBlocks={true}
                  />

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold uppercase text-navy-900">
                        Key Qualifications &amp; Competencies (
                        {job.requirements.length})
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          updateJobLocal(job.id, {
                            requirements: [
                              ...job.requirements,
                              "New qualification requirement...",
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-sm bg-ivory-100 px-2.5 py-1 text-xs font-semibold text-navy-950"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add Requirement</span>
                      </button>
                    </div>
                    {job.requirements.map((req, rIdx) => (
                      <div key={rIdx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={req}
                          onChange={(e) => {
                            const next = [...job.requirements];
                            next[rIdx] = e.target.value;
                            updateJobLocal(job.id, { requirements: next });
                          }}
                          className="flex-1 rounded-sm border border-slate-300 px-3 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateJobLocal(job.id, {
                              requirements: job.requirements.filter(
                                (_, i) => i !== rIdx
                              ),
                            })
                          }
                          className="text-xs text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-4">
                    <div className="flex flex-wrap items-center gap-4">
                      <select
                        value={job.status}
                        onChange={(e) =>
                          updateJobLocal(job.id, { status: e.target.value })
                        }
                        className="rounded-sm border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy-950"
                      >
                        <option value="OPEN">OPEN (Visible on /careers)</option>
                        <option value="CLOSED">CLOSED (Hidden)</option>
                        <option value="DRAFT">DRAFT (Hidden)</option>
                      </select>

                      <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={job.isPlaceholder}
                          onChange={(e) =>
                            updateJobLocal(job.id, {
                              isPlaceholder: e.target.checked,
                            })
                          }
                          className="h-4 w-4 rounded-sm border-slate-300"
                        />
                        <span>Flagged as Talent-Pool Template</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => deleteJob(job.id)}
                        className="inline-flex items-center gap-1 rounded-sm border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      {savedId === job.id && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <Check className="h-4 w-4" />
                          Saved live
                        </span>
                      )}
                      <button
                        type="button"
                        disabled={savingId === job.id}
                        onClick={() => saveJob(job)}
                        className="rounded-sm bg-navy-950 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800"
                      >
                        {savingId === job.id ? "Saving..." : "Save Role"}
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
  );
}
