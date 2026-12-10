import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { getProjectBySlug, getSiteSettingsMap } from "@/lib/queries";
import { PlaceholderNotice } from "@/components/ui/PlaceholderBadge";
import { optimizeImageUrl } from "@/lib/image-utils";
import { FormattedText } from "@/components/ui/FormattedText";
import { cmsText } from "@/lib/cms-schema";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, settings] = await Promise.all([
    getProjectBySlug(slug),
    getSiteSettingsMap(),
  ]);
  if (!project) notFound();

  return (
    <div>
      <section className="bg-navy-architectural text-white py-16 lg:py-24 border-b border-gold-500/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects & Case Studies</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-sm border border-gold-500/40 bg-navy-900 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-300">
              {project.divisionSlug.replace("-", " ")}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-ivory-100/80">
              <MapPin className="h-3.5 w-3.5 text-gold-400" />
              {project.location}
            </span>
          </div>

          <h1 className="font-serif text-3xl font-bold leading-tight sm:text-5xl">
            {project.title}
          </h1>
          <div className="text-base leading-relaxed text-ivory-100/85">
            <FormattedText
              content={project.summary}
              mode="blocks"
              tone="inverse"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          {project.isPlaceholder && (
            <PlaceholderNotice
              variant="banner"
              label={cmsText(settings, "projects.placeholder_banner_title")}
              detail={cmsText(settings, "projects.placeholder_banner_detail")}
            />
          )}

          <div className="overflow-hidden rounded-sm border border-navy-900/15">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={optimizeImageUrl(project.coverImageUrl, 1080, 78)}
              alt={project.title}
              decoding="async"
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>

          <div className="grid grid-cols-1 gap-8">
            <div className="rounded-sm border border-ivory-200 bg-ivory-50 p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                {cmsText(settings, "projects.label_challenge")}
              </p>
              <div className="mt-3 text-sm leading-relaxed text-slate-700">
                <FormattedText content={project.challenge} mode="blocks" />
              </div>
            </div>

            <div className="rounded-sm border border-ivory-200 bg-ivory-50 p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                {cmsText(settings, "projects.label_solution")}
              </p>
              <div className="mt-3 text-sm leading-relaxed text-slate-700">
                <FormattedText content={project.solution} mode="blocks" />
              </div>
            </div>

            <div className="rounded-sm border border-ivory-200 bg-ivory-50 p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                {cmsText(settings, "projects.label_outcome")}
              </p>
              <div className="mt-3 text-sm leading-relaxed text-slate-700">
                <FormattedText content={project.outcome} mode="blocks" />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm bg-navy-950 p-8 text-white">
            <div>
              <h2 className="font-serif text-2xl font-bold">
                {cmsText(settings, "projects.cta_title")}
              </h2>
              <p className="mt-1 text-sm text-ivory-100/80">
                <FormattedText
                  content={cmsText(settings, "projects.cta_subtitle")}
                  mode="inline"
                  tone="inverse"
                />
              </p>
            </div>
            <Link
              href={`/divisions/${project.divisionSlug}#division-enquiry`}
              className="inline-flex items-center gap-2 rounded-sm bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 hover:bg-gold-400"
            >
              <span>
                {cmsText(settings, "projects.cta_button") ||
                  "Initiate Division Enquiry"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
