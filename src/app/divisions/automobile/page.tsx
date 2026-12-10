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
  title: "Automobile Services — Importation, Exportation & Vehicle Sourcing",
  description:
    "Structured automobile importation, exportation, corporate fleet procurement, and bespoke vehicle sourcing by Eliette Company Limited.",
};

export const dynamic = "force-dynamic";

export default async function AutomobileDivisionPage() {
  const [division, relatedProjects, settings] = await Promise.all([
    getDivisionBySlug("automobile"),
    getPublishedProjects("automobile"),
    getSiteSettingsMap(),
  ]);

  if (!division) notFound();
  const { highlights, callout } = parseDivisionExtras(settings, "automobile");

  return (
    <DivisionPageTemplate
      division={division}
      enquiryType="AUTOMOBILE"
      strategicHighlights={highlights}
      specialCallout={callout.visible ? callout : undefined}
      relatedProjects={relatedProjects}
      settings={settings}
    />
  );
}
