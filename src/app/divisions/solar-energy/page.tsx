import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DivisionPageTemplate } from "@/components/divisions/DivisionPageTemplate";
import { getDivisionBySlug, getPublishedProjects } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Solar Energy Solutions — Hybrid Installations & Clean Technology",
  description:
    "Advanced solar technology, commercial and residential hybrid solar installations, battery storage, and future solar panel distribution by Eliette Company Limited.",
};

export const dynamic = "force-dynamic";

export default async function SolarEnergyDivisionPage() {
  const [division, relatedProjects] = await Promise.all([
    getDivisionBySlug("solar-energy"),
    getPublishedProjects("solar-energy"),
  ]);

  if (!division) notFound();

  return (
    <DivisionPageTemplate
      division={division}
      enquiryType="SOLAR"
      strategicHighlights={[
        {
          title: "Engineering Load Audits",
          detail:
            "Every installation is sized from empirical load profiling rather than guesswork, protecting system lifespan.",
        },
        {
          title: "Hybrid LiFePO4 Storage",
          detail:
            "Intelligent inverter and lithium storage architectures engineered for seamless commercial and residential uptime.",
        },
        {
          title: "Safety & Protection",
          detail:
            "Properly rated DC/AC switchgear, surge protection, earthing, and clean architectural cable management.",
        },
        {
          title: "Distribution Roadmap",
          detail:
            "Building structured international supply pathways for future wholesale solar panel and component distribution.",
        },
      ]}
      specialCallout={{
        eyebrow: "Strategic Supply Roadmap",
        title: "Future Wholesale Solar Panel & Component Distribution",
        description:
          "Alongside turnkey commercial and residential solar installations, Eliette Company Limited is actively developing direct manufacturer procurement corridors to serve installers, developers, and institutional buyers through future solar panel distribution. Prospective manufacturer partners and off-takers are invited to register interest via the enquiry desk below.",
      }}
      relatedProjects={relatedProjects}
    />
  );
}
