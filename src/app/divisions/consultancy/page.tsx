import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DivisionPageTemplate } from "@/components/divisions/DivisionPageTemplate";
import { getDivisionBySlug, getPublishedProjects } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Consultancy Services — Business Strategy & Executive Advisory",
  description:
    "Business consultancy, corporate structuring, market-entry strategy, and procurement governance advisory from Eliette Company Limited.",
};

export const dynamic = "force-dynamic";

export default async function ConsultancyDivisionPage() {
  const [division, relatedProjects] = await Promise.all([
    getDivisionBySlug("consultancy"),
    getPublishedProjects("consultancy"),
  ]);

  if (!division) notFound();

  return (
    <DivisionPageTemplate
      division={division}
      enquiryType="CONSULTANCY"
      strategicHighlights={[
        {
          title: "Local & Global Context",
          detail:
            "Grounded understanding of Nigerian commercial realities paired with international governance expectations.",
        },
        {
          title: "Decision-Grade Analysis",
          detail:
            "Structured feasibility assessments, risk matrices, and practical operating models built for implementation.",
        },
        {
          title: "Operational Discipline",
          detail:
            "Internal controls, vendor governance, and process redesign that protect margins as enterprises scale.",
        },
        {
          title: "Cross-Border Readiness",
          detail:
            "Preparing domestic companies for international trade partnerships and guiding foreign entrants into Nigeria.",
        },
      ]}
      specialCallout={{
        eyebrow: "Executive Advisory Practice",
        title: "Practical Strategy Anchored in Commercial Reality",
        description:
          "Our advisory engagements focus on measurable operational clarity—helping founders, boards, and international investors structure resilient enterprises.",
      }}
      relatedProjects={relatedProjects}
    />
  );
}
