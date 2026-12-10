import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Briefcase,
  MapPin,
  ArrowRight,
  Award,
  Users,
  ShieldCheck,
} from "lucide-react";
import { getOpenJobs, getSiteSettingsMap } from "@/lib/queries";
import { PlaceholderNotice } from "@/components/ui/PlaceholderBadge";
import { FormattedText } from "@/components/ui/FormattedText";
import { cmsText, cmsVisible } from "@/lib/cms-schema";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore career opportunities, professional standards, and talent-pool requisitions at Eliette Company Limited.",
};

export const dynamic = "force-dynamic";

export default async function CareersPage() {
  const [openJobs, settings] = await Promise.all([
    getOpenJobs(),
    getSiteSettingsMap(),
  ]);

  const pillarsVisible = cmsVisible(settings, "careers.pillars_visible");
  const pillars = [
    {
      icon: Award,
      title: cmsText(settings, "careers.pillar1_title"),
      body: cmsText(settings, "careers.pillar1_body"),
    },
    {
      icon: Users,
      title: cmsText(settings, "careers.pillar2_title"),
      body: cmsText(settings, "careers.pillar2_body"),
    },
    {
      icon: ShieldCheck,
      title: cmsText(settings, "careers.pillar3_title"),
      body: cmsText(settings, "careers.pillar3_body"),
    },
  ].filter((p) => p.title || p.body);

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-architectural text-white py-20 lg:py-24 border-b border-gold-500/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            {cmsText(settings, "careers.hero_eyebrow") && (
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
                {cmsText(settings, "careers.hero_eyebrow")}
              </p>
            )}
            {cmsText(settings, "careers.hero_title") && (
              <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">
                {cmsText(settings, "careers.hero_title")}
              </h1>
            )}
            {cmsText(settings, "careers.hero_subtitle") && (
              <div className="text-base leading-relaxed text-ivory-100/85">
                <FormattedText
                  content={cmsText(settings, "careers.hero_subtitle")}
                  mode="blocks"
                  tone="inverse"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Workplace Culture Pillars */}
      {pillarsVisible && pillars.length > 0 && (
        <section className="py-16 bg-white border-b border-ivory-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-sm border border-navy-900/12 bg-ivory-50 p-7"
                  >
                    <Icon className="h-6 w-6 text-gold-600" />
                    {pillar.title && (
                      <h2 className="mt-4 font-serif text-xl font-bold text-navy-950">
                        {pillar.title}
                      </h2>
                    )}
                    {pillar.body && (
                      <div className="mt-2 text-sm leading-relaxed text-slate-600">
                        <FormattedText content={pillar.body} mode="blocks" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Role Listings */}
      <section className="py-16 lg:py-24 bg-ivory-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            {cmsText(settings, "careers.roles_eyebrow") && (
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                {cmsText(settings, "careers.roles_eyebrow")}
              </p>
            )}
            {cmsText(settings, "careers.roles_title") && (
              <h2 className="mt-2 font-serif text-3xl font-bold text-navy-950">
                {cmsText(settings, "careers.roles_title")}
              </h2>
            )}
          </div>

          <div className="space-y-5">
            {openJobs.map((job) => (
              <div
                key={job.id}
                className="rounded-sm border border-navy-900/15 bg-white p-6 shadow-sm sm:p-8"
              >
                {job.isPlaceholder && (
                  <PlaceholderNotice
                    label="Role Template — Talent Pool Expression of Interest"
                    className="mb-3"
                  />
                )}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-navy-950">
                      <Link
                        href={`/careers/${job.slug}`}
                        className="hover:text-gold-700 transition-colors"
                      >
                        {job.title}
                      </Link>
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5 font-medium text-navy-900">
                        <Briefcase className="h-3.5 w-3.5 text-gold-600" />
                        {job.divisionName}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-gold-600" />
                        {job.location}
                      </span>
                      <span className="rounded-sm bg-ivory-100 px-2.5 py-0.5 font-medium text-navy-900">
                        {job.employmentType}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/careers/${job.slug}`}
                    className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-navy-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800"
                  >
                    <span>View Specification</span>
                    <ArrowRight className="h-3.5 w-3.5 text-gold-400" />
                  </Link>
                </div>

                <div className="mt-4 text-sm leading-relaxed text-slate-700">
                  <FormattedText content={job.summary} mode="blocks" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
