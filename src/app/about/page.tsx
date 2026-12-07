import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Globe2,
  Scale,
  Sparkles,
  ArrowRight,
  UserCheck,
} from "lucide-react";
import { getSiteSettingsMap } from "@/lib/queries";
import { PlaceholderNotice } from "@/components/ui/PlaceholderBadge";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Eliette Company Limited's corporate positioning, mission, vision, governance values, and international commercial ambitions operating from Nigeria.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const settings = await getSiteSettingsMap();

  const mission =
    settings["about.mission_statement"]?.value ||
    "To deliver dependable international trading, advanced solar energy, automobile sourcing, and executive business advisory solutions anchored on uncompromising quality, client comfort, and commercial integrity.";
  const vision =
    settings["about.vision_statement"]?.value ||
    "To stand as a trusted African corporate enterprise recognized across international markets for disciplined execution, technological competence, and enduring commercial partnerships.";
  const rcNumber =
    settings["corporate.rc_number"]?.value || "RC 1493666";
  const registeredAddress =
    settings["corporate.registered_address"]?.value ||
    "Flat 11, Ayodele Ogunlolu Street. NUJ Phase 1, Arepo - Ogun State.";
  const leadershipNotice =
    settings["about.leadership_notice"]?.value ||
    "[Placeholder: Official Board of Directors & Executive Leadership biographies will be published here upon formal release.]";

  return (
    <div>
      {/* Header Hero */}
      <section className="bg-navy-architectural text-white py-20 lg:py-28 border-b border-gold-500/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
              Corporate Profile & Governance
            </p>
            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">
              Nigerian Foundations. International Commercial Standards.
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-ivory-100/85">
              Eliette Company Limited is a multi-divisional enterprise operating
              across automobile sourcing, strategic business consultancy,
              advanced solar energy infrastructure, and international trade &
              procurement.
            </p>
          </div>
        </div>
      </section>

      {/* Positioning & Corporate Identity */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Who We Are
              </p>
              <h2 className="font-serif text-3xl font-bold text-navy-950 sm:text-4xl">
                Purpose-Built for High-Trust Commercial Execution
              </h2>
              <p className="text-base leading-relaxed text-slate-700">
                Operating from Nigeria with clear ambitions to serve regional and
                international markets, Eliette Company Limited was structured to
                bridge a critical gap in cross-border and domestic commerce: the
                need for a disciplined, transparent, and technologically
                competent corporate partner.
              </p>
              <p className="text-base leading-relaxed text-slate-700">
                Guided by our enduring mandate—
                <strong className="text-navy-950">
                  &ldquo;Quality, Comfort, Integrity Every Time.&rdquo;
                </strong>
                —we bring structured documentation, thorough technical
                due diligence, and executive accountability to every division in
                our portfolio.
              </p>

              <div className="rounded-sm border border-ivory-200 bg-ivory-50 p-5 text-sm text-navy-900 space-y-2">
                <p className="font-semibold uppercase tracking-wider text-xs text-gold-700">
                  Corporate Registry & Statutory Disclosure
                </p>
                <p>
                  <strong>Legal Entity:</strong> Eliette Company Limited
                </p>
                <p>
                  <strong>Jurisdiction of Operation:</strong> Federal Republic of
                  Nigeria (Serving Domestic & International Markets)
                </p>
                <p>
                  <strong>CAC Registration Number:</strong> {rcNumber}
                </p>
                <p>
                  <strong>Registered Address:</strong> {registeredAddress}
                </p>
              </div>
            </div>

            {/* Mission & Vision Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-sm border border-gold-500/40 bg-navy-950 p-8 text-white shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                  Our Mission
                </p>
                <p className="mt-3 font-serif text-xl leading-relaxed text-ivory-50">
                  {mission}
                </p>
              </div>

              <div className="rounded-sm border border-navy-900/15 bg-ivory-50 p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                  Our Vision
                </p>
                <p className="mt-3 font-serif text-xl leading-relaxed text-navy-950">
                  {vision}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 bg-ivory-50 border-y border-ivory-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Institutional Principles
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-navy-950 sm:text-4xl">
              The Values Governing Every Engagement
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-sm border border-navy-900/10 bg-white p-7">
              <Sparkles className="h-6 w-6 text-gold-600" />
              <h3 className="mt-4 font-serif text-xl font-bold text-navy-950">
                Technical Quality
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We verify specifications, asset provenance, and engineering
                tolerances rather than relying on assumptions.
              </p>
            </div>

            <div className="rounded-sm border border-navy-900/10 bg-white p-7">
              <ShieldCheck className="h-6 w-6 text-gold-600" />
              <h3 className="mt-4 font-serif text-xl font-bold text-navy-950">
                Client Comfort
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Clear communication, structured timelines, and responsive support
                give clients confidence from enquiry to delivery.
              </p>
            </div>

            <div className="rounded-sm border border-navy-900/10 bg-white p-7">
              <Scale className="h-6 w-6 text-gold-600" />
              <h3 className="mt-4 font-serif text-xl font-bold text-navy-950">
                Ethical Integrity
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Zero fabricated representations, transparent commercial terms,
                and strict adherence to statutory compliance.
              </p>
            </div>

            <div className="rounded-sm border border-navy-900/10 bg-white p-7">
              <Globe2 className="h-6 w-6 text-gold-600" />
              <h3 className="mt-4 font-serif text-xl font-bold text-navy-950">
                Global Outlook
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Processes, documentation, and partner standards aligned with
                international trade and advisory expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Leadership Placeholder Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Governance & Leadership
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-navy-950 sm:text-4xl">
              Executive Leadership & Directorate
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {leadershipNotice}
            </p>
          </div>

          <PlaceholderNotice
            variant="banner"
            label="Executive Biographies Pending Stakeholder Upload"
            detail="In strict compliance with corporate disclosure standards, placeholder cards below contain no invented names or credentials and can be updated anytime from the Admin Content Manager."
            className="mt-6"
          />

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Managing Director / Chief Executive Officer",
              "Director, International Trade & Operations",
              "Head, Technical & Advisory Services",
            ].map((roleTitle, i) => (
              <div
                key={i}
                className="rounded-sm border border-dashed border-navy-900/25 bg-ivory-50/60 p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-navy-950 text-gold-400">
                  <UserCheck className="h-6 w-6" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gold-700">
                  [Placeholder Profile]
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-navy-950">
                  {roleTitle}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Verified executive name, professional background, and portrait
                  will be displayed upon formal publication approval.
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/divisions"
              className="inline-flex items-center gap-2 rounded-sm bg-navy-950 px-6 py-3.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
            >
              <span>Review Our Four Business Divisions</span>
              <ArrowRight className="h-4 w-4 text-gold-400" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm border border-navy-900/25 px-6 py-3.5 text-sm font-semibold text-navy-950 hover:bg-ivory-50 transition-colors"
            >
              Contact Corporate Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
