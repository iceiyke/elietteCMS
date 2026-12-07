import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DivisionPageTemplate } from "@/components/divisions/DivisionPageTemplate";
import { getDivisionBySlug, getPublishedProjects } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Automobile Services — Importation, Exportation & Vehicle Sourcing",
  description:
    "Structured automobile importation, exportation, corporate fleet procurement, and bespoke vehicle sourcing by Eliette Company Limited.",
};

export const dynamic = "force-dynamic";

export default async function AutomobileDivisionPage() {
  const [division, relatedProjects] = await Promise.all([
    getDivisionBySlug("automobile"),
    getPublishedProjects("automobile"),
  ]);

  if (!division) notFound();

  return (
    <DivisionPageTemplate
      division={division}
      enquiryType="AUTOMOBILE"
      strategicHighlights={[
        {
          title: "Verified Provenance",
          detail:
            "Comprehensive chassis/VIN history checks and pre-shipment condition documentation before purchase commitment.",
        },
        {
          title: "Landed-Cost Clarity",
          detail:
            "Transparent itemization of acquisition price, marine freight, insurance, and statutory customs clearance.",
        },
        {
          title: "Individual & Fleet Scale",
          detail:
            "Tailored sourcing for private executive vehicles as well as multi-unit corporate and operational fleets.",
        },
        {
          title: "Bi-Directional Logistics",
          detail:
            "Structured capability covering both international vehicle importation and compliant regional/global exportation.",
        },
      ]}
      specialCallout={{
        eyebrow: "Fleet & Bespoke Procurement Desk",
        title: "Specification-First Vehicle Acquisition",
        description:
          "We do not push mismatched inventory. Every automobile mandate begins with your exact technical, trim, durability, and budget parameters, matched against vetted international supply channels.",
      }}
      relatedProjects={relatedProjects}
    />
  );
}
