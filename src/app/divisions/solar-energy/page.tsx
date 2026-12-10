import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DivisionPageTemplate } from "@/components/divisions/DivisionPageTemplate";
import {
  getDivisionBySlug,
  getPublishedProjects,
  getSiteSettingsMap,
} from "@/lib/queries";
import { parseDivisionExtras } from "@/lib/cms-schema";

export const metadata: Metadata = {
  title: "Solar Energy Solutions — Hybrid Installations & Clean Technology",
  description:
    "Advanced solar technology, commercial and residential hybrid solar installations, battery storage, and future solar panel distribution by Eliette Company Limited.",
};

export const dynamic = "force-dynamic";

export default async function SolarEnergyDivisionPage() {
  const [division, relatedProjects, settings] = await Promise.all([
    getDivisionBySlug("solar-energy"),
    getPublishedProjects("solar-energy"),
    getSiteSettingsMap(),
  ]);

  if (!division) notFound();
  const { highlights, callout } = parseDivisionExtras(settings, "solar-energy");

  return (
    <DivisionPageTemplate
      division={division}
      enquiryType="SOLAR"
      strategicHighlights={highlights}
      specialCallout={callout.visible ? callout : undefined}
      relatedProjects={relatedProjects}
      settings={settings}
    />
  );
}
