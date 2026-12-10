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
  title: "Consultancy Services — Business Strategy & Executive Advisory",
  description:
    "Business consultancy, corporate structuring, market-entry strategy, and procurement governance advisory from Eliette Company Limited.",
};

export const dynamic = "force-dynamic";

export default async function ConsultancyDivisionPage() {
  const [division, relatedProjects, settings] = await Promise.all([
    getDivisionBySlug("consultancy"),
    getPublishedProjects("consultancy"),
    getSiteSettingsMap(),
  ]);

  if (!division) notFound();
  const { highlights, callout } = parseDivisionExtras(settings, "consultancy");

  return (
    <DivisionPageTemplate
      division={division}
      enquiryType="CONSULTANCY"
      strategicHighlights={highlights}
      specialCallout={callout.visible ? callout : undefined}
      relatedProjects={relatedProjects}
      settings={settings}
    />
  );
}
