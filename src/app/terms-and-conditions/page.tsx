import React from "react";
import type { Metadata } from "next";
import { getSiteSettingsMap } from "@/lib/queries";
import { PlaceholderNotice } from "@/components/ui/PlaceholderBadge";
import { FormattedText } from "@/components/ui/FormattedText";
import { cmsText } from "@/lib/cms-schema";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing access to and use of the Eliette Company Limited corporate website and enquiry services.",
};

export const dynamic = "force-dynamic";

export default async function TermsAndConditionsPage() {
  const settings = await getSiteSettingsMap();
  const rcNumber = cmsText(settings, "corporate.rc_number") || "RC 1493666";
  const address =
    cmsText(settings, "corporate.registered_address") ||
    "Flat 11, Ayodele Ogunlolu Street. NUJ Phase 1, Arepo - Ogun State.";
  const isRcPlaceholder =
    settings["corporate.rc_number"]?.isPlaceholder ?? false;

  return (
    <div>
      <section className="bg-navy-architectural text-white py-16 lg:py-20 border-b border-gold-500/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          {cmsText(settings, "legal.terms_eyebrow") && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              {cmsText(settings, "legal.terms_eyebrow")}
            </p>
          )}
          <h1 className="font-serif text-4xl font-bold">
            {cmsText(settings, "legal.terms_title") || "Terms and Conditions"}
          </h1>
          {cmsText(settings, "legal.terms_subtitle") && (
            <p className="text-sm text-ivory-100/80">
              {cmsText(settings, "legal.terms_subtitle")} ({rcNumber})
            </p>
          )}
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm leading-relaxed text-slate-700">
          {isRcPlaceholder && (
            <PlaceholderNotice
              variant="banner"
              label="Statutory Registration Placeholder"
              detail={`Current displayed registration token: ${rcNumber}. Update via Admin Content Manager once final CAC documentation is entered.`}
            />
          )}

          <div className="rounded-sm border border-ivory-200 bg-ivory-50 p-5 space-y-1 text-xs text-navy-900">
            <p>
              <strong>Corporate Entity:</strong> Eliette Company Limited (
              {rcNumber})
            </p>
            <p>
              <strong>Registered Office:</strong>{" "}
              <FormattedText content={address} mode="inline" />
            </p>
          </div>

          <FormattedText
            content={cmsText(settings, "legal.terms_body")}
            mode="blocks"
            variant="article"
          />
        </div>
      </section>
    </div>
  );
}
