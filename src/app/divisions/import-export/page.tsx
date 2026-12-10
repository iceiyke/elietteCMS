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
  title: "Import and Export — General Merchandise & International Procurement",
  description:
    "General merchandise trading, international procurement, supplier qualification, and import/export coordination by Eliette Company Limited.",
};

export const dynamic = "force-dynamic";

export default async function ImportExportDivisionPage() {
  const [division, relatedProjects, settings] = await Promise.all([
    getDivisionBySlug("import-export"),
    getPublishedProjects("import-export"),
    getSiteSettingsMap(),
  ]);

  if (!division) notFound();
  const { highlights, callout } = parseDivisionExtras(
    settings,
    "import-export"
  );

  return (
    <DivisionPageTemplate
      division={division}
      enquiryType="IMPORT_EXPORT"
      strategicHighlights={highlights}
      specialCallout={callout.visible ? callout : undefined}
      relatedProjects={relatedProjects}
      settings={settings}
    />
  );
}
