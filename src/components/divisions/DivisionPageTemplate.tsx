import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { DivisionEnquiryForm } from "@/components/forms/DivisionEnquiryForm";
import { PlaceholderNotice } from "@/components/ui/PlaceholderBadge";
import { optimizeImageUrl } from "@/lib/image-utils";
import { FormattedText } from "@/components/ui/FormattedText";
import { cmsText, type SiteSettingsLike } from "@/lib/cms-schema";
import type { EnquiryType } from "@/lib/constants";

interface ServiceItem {
  title: string;
  description: string;
}

interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

interface DivisionPageTemplateProps {
  division: {
    slug: string;
    name: string;
    tagline: string;
    summary: string;
    overview: string;
    heroImage: string;
    servicesJson: string;
    processJson: string;
  };
  enquiryType: EnquiryType;
  strategicHighlights: { title: string; detail: string }[];
  specialCallout?: {
    eyebrow: string;
    title: string;
    description: string;
  };
  relatedProjects: {
    slug: string;
    title: string;
    summary: string;
    location: string;
    isPlaceholder: boolean;
  }[];
  settings?: SiteSettingsLike;
}

export function DivisionPageTemplate({
  division,
  enquiryType,
  strategicHighlights,
  specialCallout,
  relatedProjects,
  settings = {},
}: DivisionPageTemplateProps) {
  let services: ServiceItem[] = [];
  let processSteps: ProcessStep[] = [];
  try {
    services = JSON.parse(division.servicesJson);
  } catch {
    services = [];
  }
  try {
    processSteps = JSON.parse(division.processJson);
  } catch {
    processSteps = [];
  }

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-navy-architectural text-white py-20 lg:py-28 border-b border-gold-500/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-ivory-100/70"
          >
            <Link href="/" className="hover:text-gold-300">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gold-500" />
            <Link href="/divisions" className="hover:text-gold-300">
              Our Business Divisions
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-gold-500" />
            <span className="text-gold-300 font-medium">{division.name}</span>
          </nav>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              {cmsText(settings, "divisions.page_eyebrow") && (
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
                  {cmsText(settings, "divisions.page_eyebrow")}
                </p>
              )}
              <h1 className="font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
                {division.name}
              </h1>
              <p className="text-lg font-medium text-gold-300">
                {division.tagline}
              </p>
              <div className="text-base leading-relaxed text-ivory-100/85 max-w-2xl">
                <FormattedText
                  content={division.summary}
                  mode="blocks"
                  tone="inverse"
                />
              </div>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#division-enquiry"
                  className="inline-flex items-center gap-2 rounded-sm bg-gold-500 px-6 py-3.5 text-sm font-semibold text-navy-950 hover:bg-gold-400 transition-colors"
                >
                  <span>Initiate Mandate Enquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/divisions"
                  className="inline-flex items-center gap-2 rounded-sm border border-gold-500/40 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/5 transition-colors"
                >
                  Compare All Divisions
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-sm border border-gold-500/40 bg-navy-900 p-2 shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={optimizeImageUrl(division.heroImage, 1000, 78)}
                  alt={division.name}
                  decoding="async"
                  className="h-72 w-full rounded-sm object-cover sm:h-80"
                />
                <div className="mt-2 flex items-center justify-between bg-navy-950 px-4 py-2.5 text-xs text-ivory-100/80">
                  <span>Quality • Comfort • Integrity</span>
                  <span className="text-gold-400 font-semibold uppercase tracking-wider">
                    International Standards
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Division Mandate & Strategic Highlights */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              {cmsText(settings, "divisions.mandate_eyebrow") && (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  {cmsText(settings, "divisions.mandate_eyebrow")}
                </p>
              )}
              {cmsText(settings, "divisions.mandate_title") && (
                <h2 className="font-serif text-3xl font-bold text-navy-950 sm:text-4xl">
                  <FormattedText
                    content={cmsText(settings, "divisions.mandate_title")}
                    mode="inline"
                  />
                </h2>
              )}
              <div className="text-base leading-relaxed text-slate-700">
                <FormattedText content={division.overview} mode="blocks" />
              </div>
              {cmsText(settings, "divisions.mandate_compliance_note") && (
                <div className="flex items-start gap-3 rounded-sm border border-ivory-200 bg-ivory-50 p-4 text-sm text-navy-900">
                  <ShieldCheck className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                  <p>
                    <FormattedText
                      content={cmsText(
                        settings,
                        "divisions.mandate_compliance_note"
                      )}
                      mode="inline"
                    />
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {strategicHighlights.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-sm border border-navy-900/10 bg-ivory-50/80 p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                    Pillar 0{idx + 1}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-bold text-navy-950">
                    {item.title}
                  </h3>
                  <div className="mt-2 text-sm leading-relaxed text-slate-600">
                    <FormattedText content={item.detail} mode="blocks" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Service Capabilities */}
      <section className="py-16 lg:py-24 bg-ivory-50 border-y border-ivory-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            {cmsText(settings, "divisions.services_eyebrow") && (
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                {cmsText(settings, "divisions.services_eyebrow")}
              </p>
            )}
            {cmsText(settings, "divisions.services_title") && (
              <h2 className="mt-2 font-serif text-3xl font-bold text-navy-950 sm:text-4xl">
                {cmsText(settings, "divisions.services_title")}
              </h2>
            )}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map((svc, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 rounded-sm border border-navy-900/12 bg-white p-7 shadow-sm"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-navy-950 text-gold-400">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-navy-950">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    <FormattedText content={svc.description} mode="inline" />
                  </p>
                </div>
              </div>
            ))}
          </div>

          {specialCallout && (
            <div className="mt-10 rounded-sm border border-gold-500/40 bg-navy-950 p-8 text-white">
              {specialCallout.eyebrow && (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                  {specialCallout.eyebrow}
                </p>
              )}
              {specialCallout.title && (
                <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                  {specialCallout.title}
                </h3>
              )}
              {specialCallout.description && (
                <div className="mt-2 text-sm leading-relaxed text-ivory-100/85 max-w-3xl">
                  <FormattedText
                    content={specialCallout.description}
                    mode="blocks"
                    tone="inverse"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 4-Step Execution Methodology */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            {cmsText(settings, "divisions.process_eyebrow") && (
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                {cmsText(settings, "divisions.process_eyebrow")}
              </p>
            )}
            {cmsText(settings, "divisions.process_title") && (
              <h2 className="mt-2 font-serif text-3xl font-bold text-navy-950 sm:text-4xl">
                {cmsText(settings, "divisions.process_title")}
              </h2>
            )}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="relative rounded-sm border border-navy-900/15 bg-white p-6"
              >
                <span className="font-serif text-3xl font-bold text-gold-600">
                  {step.step}
                </span>
                <h3 className="mt-3 font-serif text-xl font-bold text-navy-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  <FormattedText content={step.description} mode="inline" />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Case Studies Framework */}
      {relatedProjects.length > 0 && (
        <section className="py-14 bg-ivory-50 border-t border-ivory-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                {cmsText(settings, "divisions.projects_eyebrow") && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                    {cmsText(settings, "divisions.projects_eyebrow")}
                  </p>
                )}
                {cmsText(settings, "divisions.projects_title") && (
                  <h2 className="mt-1 font-serif text-2xl font-bold text-navy-950 sm:text-3xl">
                    {cmsText(settings, "divisions.projects_title")}
                  </h2>
                )}
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-950 hover:text-gold-600"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedProjects.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
                  className="group rounded-sm border border-navy-900/12 bg-white p-6 hover:border-gold-500 transition-colors"
                >
                  {proj.isPlaceholder && (
                    <PlaceholderNotice
                      label="Case Study Template Pending Verified Client Release"
                      className="mb-3"
                    />
                  )}
                  <h3 className="font-serif text-xl font-bold text-navy-950 group-hover:text-gold-700 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    <FormattedText content={proj.summary} mode="inline" />
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Embedded Division Enquiry Form */}
      <section
        id="division-enquiry"
        className="py-16 lg:py-24 bg-navy-950 border-t border-gold-500/30"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <DivisionEnquiryForm
            defaultType={enquiryType}
            allowTypeSwitch={false}
            subheading={`Submit your ${division.name.toLowerCase()} requirements below. Every submission is validated and recorded directly in our corporate database with a unique tracking code.`}
          />
        </div>
      </section>
    </div>
  );
}
