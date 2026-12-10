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
import { FormattedText } from "@/components/ui/FormattedText";
import {
  DEFAULT_LEADERSHIP_NOTICE,
  parseLeadershipProfiles,
} from "@/lib/leadership";
import { cmsText, cmsVisible } from "@/lib/cms-schema";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Eliette Company Limited's corporate positioning, mission, vision, governance values, and international commercial ambitions operating from Nigeria.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const settings = await getSiteSettingsMap();

  const heroEyebrow = cmsText(settings, "about.hero_eyebrow");
  const heroTitle = cmsText(settings, "about.hero_title");
  const heroSubtitle = cmsText(settings, "about.hero_subtitle");

  const whoEyebrow = cmsText(settings, "about.who_eyebrow");
  const whoTitle = cmsText(settings, "about.who_title");
  const whoBody = cmsText(settings, "about.who_body");

  const registryVisible = cmsVisible(settings, "about.registry_visible");
  const registryTitle = cmsText(settings, "about.registry_title");
  const registryEntity = cmsText(settings, "about.registry_entity_name");
  const registryJurisdiction = cmsText(settings, "about.registry_jurisdiction");
  const rcNumber = cmsText(settings, "corporate.rc_number") || "RC 1493666";
  const registeredAddress =
    cmsText(settings, "corporate.registered_address") ||
    "Flat 11, Ayodele Ogunlolu Street. NUJ Phase 1, Arepo - Ogun State.";

  const missionEyebrow = cmsText(settings, "about.mission_eyebrow");
  const mission = cmsText(settings, "about.mission_statement");
  const visionEyebrow = cmsText(settings, "about.vision_eyebrow");
  const vision = cmsText(settings, "about.vision_statement");

  const valuesVisible = cmsVisible(settings, "about.values_visible");
  const valuesEyebrow = cmsText(settings, "about.values_eyebrow");
  const valuesTitle = cmsText(settings, "about.values_title");
  const valueCards = [
    {
      icon: Sparkles,
      title: cmsText(settings, "about.value1_title"),
      body: cmsText(settings, "about.value1_body"),
    },
    {
      icon: ShieldCheck,
      title: cmsText(settings, "about.value2_title"),
      body: cmsText(settings, "about.value2_body"),
    },
    {
      icon: Scale,
      title: cmsText(settings, "about.value3_title"),
      body: cmsText(settings, "about.value3_body"),
    },
    {
      icon: Globe2,
      title: cmsText(settings, "about.value4_title"),
      body: cmsText(settings, "about.value4_body"),
    },
  ].filter((c) => c.title || c.body);

  const isLeadershipVisible =
    settings["about.leadership_visibility"]?.value !== "HIDDEN";
  const leadershipEyebrow = cmsText(settings, "about.leadership_eyebrow");
  const leadershipHeading = cmsText(settings, "about.leadership_heading");
  const leadershipNotice = settings["about.leadership_notice"]
    ? settings["about.leadership_notice"].value
    : DEFAULT_LEADERSHIP_NOTICE;
  const showLeadershipBanner =
    settings["about.leadership_notice"]?.isPlaceholder ?? true;
  const leadershipProfiles = parseLeadershipProfiles(
    settings["about.leadership_profiles"]?.value
  );

  const ctaPrimaryLabel =
    cmsText(settings, "about.cta_primary_label") ||
    "Review Our Four Business Divisions";
  const ctaSecondaryLabel =
    cmsText(settings, "about.cta_secondary_label") || "Contact Corporate Desk";

  return (
    <div>
      {/* Header Hero (Corporate Profile & Governance) */}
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
                  <FormattedText content={heroTitle} mode="inline" tone="inverse" />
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

      {/* Positioning & Corporate Identity */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              {whoEyebrow && (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  {whoEyebrow}
                </p>
              )}
              {whoTitle && (
                <h2 className="font-serif text-3xl font-bold text-navy-950 sm:text-4xl">
                  <FormattedText content={whoTitle} mode="inline" />
                </h2>
              )}
              {whoBody && (
                <div className="text-base leading-relaxed text-slate-700">
                  <FormattedText content={whoBody} mode="blocks" />
                </div>
              )}

              {registryVisible && (
                <div className="rounded-sm border border-ivory-200 bg-ivory-50 p-5 text-sm text-navy-900 space-y-2">
                  {registryTitle && (
                    <p className="font-semibold uppercase tracking-wider text-xs text-gold-700">
                      {registryTitle}
                    </p>
                  )}
                  {registryEntity && (
                    <p>
                      <strong>Legal Entity:</strong> {registryEntity}
                    </p>
                  )}
                  {registryJurisdiction && (
                    <p>
                      <strong>Jurisdiction of Operation:</strong>{" "}
                      <FormattedText
                        content={registryJurisdiction}
                        mode="inline"
                      />
                    </p>
                  )}
                  {rcNumber && (
                    <p>
                      <strong>CAC Registration Number:</strong> {rcNumber}
                    </p>
                  )}
                  {registeredAddress && (
                    <p>
                      <strong>Registered Address:</strong>{" "}
                      <FormattedText content={registeredAddress} mode="inline" />
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Mission & Vision Cards */}
            <div className="lg:col-span-5 space-y-6">
              {mission && (
                <div className="rounded-sm border border-gold-500/40 bg-navy-950 p-8 text-white shadow-lg">
                  {missionEyebrow && (
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                      {missionEyebrow}
                    </p>
                  )}
                  <p className="mt-3 font-serif text-xl leading-relaxed text-ivory-50">
                    <FormattedText
                      content={mission}
                      mode="inline"
                      tone="inverse"
                    />
                  </p>
                </div>
              )}

              {vision && (
                <div className="rounded-sm border border-navy-900/15 bg-ivory-50 p-8">
                  {visionEyebrow && (
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                      {visionEyebrow}
                    </p>
                  )}
                  <p className="mt-3 font-serif text-xl leading-relaxed text-navy-950">
                    <FormattedText content={vision} mode="inline" />
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      {valuesVisible && valueCards.length > 0 && (
        <section className="py-16 lg:py-24 bg-ivory-50 border-y border-ivory-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              {valuesEyebrow && (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  {valuesEyebrow}
                </p>
              )}
              {valuesTitle && (
                <h2 className="mt-2 font-serif text-3xl font-bold text-navy-950 sm:text-4xl">
                  <FormattedText content={valuesTitle} mode="inline" />
                </h2>
              )}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {valueCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-sm border border-navy-900/10 bg-white p-7"
                  >
                    <Icon className="h-6 w-6 text-gold-600" />
                    {card.title && (
                      <h3 className="mt-4 font-serif text-xl font-bold text-navy-950">
                        {card.title}
                      </h3>
                    )}
                    {card.body && (
                      <div className="mt-2 text-sm leading-relaxed text-slate-600">
                        <FormattedText content={card.body} mode="blocks" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Executive Leadership & Directorate Section */}
      {isLeadershipVisible ? (
        <section className="py-16 lg:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              {leadershipEyebrow && (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  {leadershipEyebrow}
                </p>
              )}
              {leadershipHeading && (
                <h2 className="mt-2 font-serif text-3xl font-bold text-navy-950 sm:text-4xl">
                  {leadershipHeading}
                </h2>
              )}
              {leadershipNotice && (
                <div className="mt-3 text-sm leading-relaxed text-slate-600">
                  <FormattedText content={leadershipNotice} mode="blocks" />
                </div>
              )}
            </div>

            {showLeadershipBanner && (
              <PlaceholderNotice
                variant="banner"
                label="Executive Biographies Pending Stakeholder Upload"
                detail="In strict compliance with corporate disclosure standards, placeholder cards below contain no invented names or credentials and can be edited or hidden anytime from the Admin Content Manager."
                className="mt-6"
              />
            )}

            {leadershipProfiles.length > 0 && (
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {leadershipProfiles.map((profile) => (
                  <div
                    key={profile.id}
                    className={
                      profile.isPlaceholder
                        ? "rounded-sm border border-dashed border-navy-900/25 bg-ivory-50/60 p-7"
                        : "rounded-sm border border-navy-900/15 bg-ivory-50 p-7 shadow-sm"
                    }
                  >
                    {profile.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={profile.imageUrl}
                        alt={profile.fullName || profile.roleTitle}
                        className="h-20 w-20 rounded-sm object-cover border border-gold-500/40"
                      />
                    ) : (
                      <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-navy-950 text-gold-400">
                        <UserCheck className="h-6 w-6" />
                      </div>
                    )}

                    {profile.isPlaceholder ? (
                      <>
                        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gold-700">
                          [Placeholder Profile]
                        </p>
                        {profile.fullName && (
                          <p className="mt-1 font-serif text-lg font-bold text-navy-950">
                            {profile.fullName}
                          </p>
                        )}
                        <h3 className="mt-1 font-serif text-xl font-bold text-navy-950">
                          {profile.roleTitle}
                        </h3>
                      </>
                    ) : (
                      <>
                        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gold-700">
                          {profile.roleTitle}
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-bold text-navy-950">
                          {profile.fullName || profile.roleTitle}
                        </h3>
                      </>
                    )}

                    {profile.bio && (
                      <div className="mt-2 text-xs leading-relaxed text-slate-600">
                        <FormattedText content={profile.bio} mode="blocks" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="mt-12 flex flex-wrap gap-4">
              <Link
                href="/divisions"
                className="inline-flex items-center gap-2 rounded-sm bg-navy-950 px-6 py-3.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
              >
                <span>{ctaPrimaryLabel}</span>
                <ArrowRight className="h-4 w-4 text-gold-400" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm border border-navy-900/25 px-6 py-3.5 text-sm font-semibold text-navy-950 hover:bg-ivory-50 transition-colors"
              >
                {ctaSecondaryLabel}
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className="py-12 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap gap-4">
            <Link
              href="/divisions"
              className="inline-flex items-center gap-2 rounded-sm bg-navy-950 px-6 py-3.5 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
            >
              <span>{ctaPrimaryLabel}</span>
              <ArrowRight className="h-4 w-4 text-gold-400" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm border border-navy-900/25 px-6 py-3.5 text-sm font-semibold text-navy-950 hover:bg-ivory-50 transition-colors"
            >
              {ctaSecondaryLabel}
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
