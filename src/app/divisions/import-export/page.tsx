import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DivisionPageTemplate } from "@/components/divisions/DivisionPageTemplate";
import { getDivisionBySlug, getPublishedProjects } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Import and Export — General Merchandise & International Procurement",
  description:
    "General merchandise trading, international procurement, supplier qualification, and import/export coordination by Eliette Company Limited.",
};

export const dynamic = "force-dynamic";

export default async function ImportExportDivisionPage() {
  const [division, relatedProjects] = await Promise.all([
    getDivisionBySlug("import-export"),
    getPublishedProjects("import-export"),
  ]);

  if (!division) notFound();

  return (
    <DivisionPageTemplate
      division={division}
      enquiryType="IMPORT_EXPORT"
      strategicHighlights={[
        {
          title: "Global Supplier Vetting",
          detail:
            "Structured due diligence on international manufacturers and wholesalers prior to commercial commitment.",
        },
        {
          title: "Specification Integrity",
          detail:
            "Clear technical schedules, quality grading, and pre-shipment inspection alignment.",
        },
        {
          title: "Incoterms & Compliance",
          detail:
            "Disciplined trade documentation, proforma structuring, and customs clearance coordination.",
        },
        {
          title: "Bi-Directional Trade",
          detail:
            "Supporting both international merchandise procurement into Nigeria and structured export facilitation abroad.",
        },
      ]}
      specialCallout={{
        eyebrow: "Global Trade & Procurement Desk",
        title: "Connecting Nigerian Commerce with International Supply Chains",
        description:
          "Whether fulfilling recurring B2B general merchandise orders or executing specialized international procurement requisitions, our trade desk safeguards quality, documentation accuracy, and delivery predictability.",
      }}
      relatedProjects={relatedProjects}
    />
  );
}
