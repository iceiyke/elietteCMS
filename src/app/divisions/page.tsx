import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getActiveDivisions, getSiteSettingsMap } from "@/lib/queries";
import { optimizeImageUrl } from "@/lib/image-utils";
import { FormattedText } from "@/components/ui/FormattedText";
import { cmsText } from "@/lib/cms-schema";

export const metadata: Metadata = {
  title: "Our Business Divisions",
  description:
    "Explore Eliette Company Limited's four core operating divisions: Automobile Services, Consultancy Services, Solar Energy Solutions, and Import & Export.",
};

export const dynamic = "force-dynamic";

export default async function DivisionsOverviewPage() {
  const [divisions, settings] = await Promise.all([
    getActiveDivisions(),
    getSiteSettingsMap(),
  ]);
  const heroEyebrow = cmsText(settings, "divisions.hero_eyebrow");
  const heroTitle = cmsText(settings, "divisions.hero_title");
  const heroSubtitle = cmsText(settings, "divisions.hero_subtitle");

  return (
    <div>
      {/* Header */}
      {(heroEyebrow || heroTitle || heroSubtitle) && (
        <section className="bg-navy-architectural text-white py-20 lg:py-28 border-b border-gold-500/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              {heroEyebrow && (
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
                  {heroEyebrow}
                </p>
              )}
              {heroTitle && (
                <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">
                  {heroTitle}
                </h1>
              )}
              {heroSubtitle && (
                <div className="text-base sm:text-lg leading-relaxed text-ivory-100/85">
                  <FormattedText
                    content={heroSubtitle}
                    mode="blocks"
                    tone="inverse"
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Divisions Detailed Alternating Stack */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {divisions.map((div, index) => {
            let services: { title: string; description: string }[] = [];
            try {
              services = JSON.parse(div.servicesJson);
            } catch {
              services = [];
            }

            const isEven = index % 2 === 0;

            return (
              <div
                key={div.id}
                className="grid grid-cols-1 gap-10 rounded-sm border border-navy-900/15 bg-ivory-50/60 p-6 sm:p-10 lg:grid-cols-12 lg:items-center"
              >
                <div
                  className={`lg:col-span-5 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="overflow-hidden rounded-sm border border-gold-500/35 bg-navy-950 shadow-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={optimizeImageUrl(div.heroImage, 800, 75)}
                      alt={div.name}
                      loading="lazy"
                      decoding="async"
                      className="h-64 w-full object-cover sm:h-72"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 space-y-5 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
                    Division 0{index + 1}
                  </span>
                  <h2 className="font-serif text-3xl font-bold text-navy-950">
                    {div.name}
                  </h2>
                  <p className="text-sm font-semibold text-navy-800">
                    {div.tagline}
                  </p>
                  <div className="text-sm leading-relaxed text-slate-700">
                    <FormattedText content={div.overview} mode="blocks" />
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 pt-2">
                    {services.map((svc, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs font-medium text-navy-950"
                      >
                        <CheckCircle2 className="h-4 w-4 text-gold-600 shrink-0 mt-0.5" />
                        <span>{svc.title}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <Link
                      href={`/divisions/${div.slug}`}
                      className="inline-flex items-center gap-2 rounded-sm bg-navy-950 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
                    >
                      <span>Visit {div.name}</span>
                      <ArrowRight className="h-4 w-4 text-gold-400" />
                    </Link>
                    <Link
                      href={`/divisions/${div.slug}#division-enquiry`}
                      className="inline-flex items-center gap-2 rounded-sm border border-navy-900/25 bg-white px-5 py-3 text-sm font-semibold text-navy-950 hover:bg-ivory-100 transition-colors"
                    >
                      Submit Division Enquiry
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
