import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Briefcase,
} from "lucide-react";
import { getJobBySlug, getSiteSettingsMap } from "@/lib/queries";
import { PlaceholderNotice } from "@/components/ui/PlaceholderBadge";
import { FormattedText } from "@/components/ui/FormattedText";
import { cmsText } from "@/lib/cms-schema";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) return { title: "Role Not Found" };
  return {
    title: `${job.title} — Careers`,
    description: job.summary,
  };
}

export default async function CareerRoleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [job, settings] = await Promise.all([
    getJobBySlug(slug),
    getSiteSettingsMap(),
  ]);
  if (!job) notFound();

  let requirements: string[] = [];
  try {
    requirements = JSON.parse(job.requirementsJson);
  } catch {
    requirements = [];
  }

  return (
    <div>
      <section className="bg-navy-architectural text-white py-16 lg:py-20 border-b border-gold-500/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-300 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Careers</span>
          </Link>
          <h1 className="font-serif text-3xl font-bold sm:text-4xl">
            {job.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-ivory-100/85">
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-4 w-4 text-gold-400" />
              {job.divisionName}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-gold-400" />
              {job.location}
            </span>
            <span>{job.employmentType}</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          {job.isPlaceholder && (
            <PlaceholderNotice
              variant="banner"
              label="Role Requisition Template"
              detail="This position is configured as a talent-pool template until active recruitment dates are announced by Eliette Company Limited."
            />
          )}

          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-navy-950">
              Role Overview
            </h2>
            <div className="text-sm leading-relaxed text-slate-700">
              <FormattedText content={job.summary} mode="blocks" />
            </div>
            <div className="text-sm leading-relaxed text-slate-700">
              <FormattedText content={job.description} mode="blocks" />
            </div>
          </div>

          {requirements.length > 0 && (
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy-950">
                Key Qualifications &amp; Competencies
              </h2>
              <ul className="mt-4 space-y-3">
                {requirements.map((req, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                    <span>
                      <FormattedText content={req} mode="inline" />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-sm bg-navy-950 p-8 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-serif text-2xl font-bold">
                {cmsText(settings, "careers.detail_cta_title")}
              </h3>
              <p className="mt-1 text-sm text-ivory-100/80">
                <FormattedText
                  content={cmsText(settings, "careers.detail_cta_subtitle")}
                  mode="inline"
                  tone="inverse"
                />
              </p>
            </div>
            <Link
              href="/contact?type=GENERAL"
              className="inline-flex items-center gap-2 rounded-sm bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 hover:bg-gold-400"
            >
              <span>
                {cmsText(settings, "careers.detail_cta_button") ||
                  "Submit Interest"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
