import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { getPublishedProjects, getSiteSettingsMap } from "@/lib/queries";
import { DIVISION_ROUTES } from "@/lib/constants";
import { PlaceholderNotice } from "@/components/ui/PlaceholderBadge";
import { optimizeImageUrl } from "@/lib/image-utils";
import { FormattedText } from "@/components/ui/FormattedText";
import { cmsText } from "@/lib/cms-schema";

export const metadata: Metadata = {
  title: "Projects and Case Studies",
  description:
    "Explore Eliette Company Limited's project documentation and structured case-study frameworks across Automobile, Consultancy, Solar Energy, and International Trade.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string }>;
}) {
  const resolvedParams = await searchParams;
  const activeDivision = resolvedParams.division || "all";
  const [projectList, settings] = await Promise.all([
    getPublishedProjects(activeDivision),
    getSiteSettingsMap(),
  ]);

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-architectural text-white py-20 lg:py-24 border-b border-gold-500/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            {cmsText(settings, "projects.hero_eyebrow") && (
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
                {cmsText(settings, "projects.hero_eyebrow")}
              </p>
            )}
            {cmsText(settings, "projects.hero_title") && (
              <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">
                {cmsText(settings, "projects.hero_title")}
              </h1>
            )}
            {cmsText(settings, "projects.hero_subtitle") && (
              <div className="text-base leading-relaxed text-ivory-100/85">
                <FormattedText
                  content={cmsText(settings, "projects.hero_subtitle")}
                  mode="blocks"
                  tone="inverse"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-16 lg:py-24 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Division Filter Pills */}
          <div className="mb-10 flex flex-wrap items-center gap-2">
            <Link
              href="/projects"
              className={`rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                activeDivision === "all"
                  ? "border-gold-500 bg-navy-950 text-white"
                  : "border-navy-900/15 bg-white text-navy-900 hover:border-gold-500"
              }`}
            >
              All Divisions
            </Link>
            {DIVISION_ROUTES.map((div) => (
              <Link
                key={div.slug}
                href={`/projects?division=${div.slug}`}
                className={`rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  activeDivision === div.slug
                    ? "border-gold-500 bg-navy-950 text-white"
                    : "border-navy-900/15 bg-white text-navy-900 hover:border-gold-500"
                }`}
              >
                {div.shortName}
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {projectList.map((proj) => (
              <article
                key={proj.id}
                className="group flex flex-col overflow-hidden rounded-sm border border-navy-900/15 bg-white shadow-sm"
              >
                <div className="relative h-56 overflow-hidden bg-navy-950">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={optimizeImageUrl(proj.coverImageUrl, 760, 75)}
                    alt={proj.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="rounded-sm bg-navy-950/90 border border-gold-500/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                      {proj.divisionSlug.replace("-", " ")}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    {proj.isPlaceholder && (
                      <PlaceholderNotice
                        label="Case Study Framework — Pending Client Publication Release"
                        className="mb-3"
                      />
                    )}
                    <h2 className="font-serif text-2xl font-bold text-navy-950 group-hover:text-gold-700 transition-colors">
                      <Link href={`/projects/${proj.slug}`}>{proj.title}</Link>
                    </h2>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-gold-600" />
                      <span>{proj.location}</span>
                    </p>
                    <div className="mt-3 text-sm leading-relaxed text-slate-700">
                      <FormattedText content={proj.summary} mode="blocks" />
                    </div>
                  </div>

                  <div className="mt-6 border-t border-ivory-200 pt-4">
                    <Link
                      href={`/projects/${proj.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-navy-950 hover:text-gold-700"
                    >
                      <span>View Case Study Structure</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
