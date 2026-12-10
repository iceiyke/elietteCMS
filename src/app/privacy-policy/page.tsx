import React from "react";
import type { Metadata } from "next";
import { getSiteSettingsMap } from "@/lib/queries";
import { PlaceholderNotice } from "@/components/ui/PlaceholderBadge";
import { FormattedText } from "@/components/ui/FormattedText";
import { cmsText } from "@/lib/cms-schema";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy and Data Protection Governance for Eliette Company Limited in alignment with the Nigeria Data Protection Act (NDPA) and international standards.",
};

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettingsMap();
  const rcNumber = cmsText(settings, "corporate.rc_number") || "RC 1493666";
  const address =
    cmsText(settings, "corporate.registered_address") ||
    "Flat 11, Ayodele Ogunlolu Street. NUJ Phase 1, Arepo - Ogun State.";
  const phone = cmsText(settings, "corporate.primary_phone") || "+2349057996556";
  const email =
    cmsText(settings, "corporate.primary_email") ||
    "eliette.limited@gmail.com";
  const isEmailPlaceholder =
    settings["corporate.primary_email"]?.isPlaceholder ?? false;

  return (
    <div>
      <section className="bg-navy-architectural text-white py-16 lg:py-20 border-b border-gold-500/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          {cmsText(settings, "legal.privacy_eyebrow") && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              {cmsText(settings, "legal.privacy_eyebrow")}
            </p>
          )}
          <h1 className="font-serif text-4xl font-bold">
            {cmsText(settings, "legal.privacy_title") || "Privacy Policy"}
          </h1>
          {cmsText(settings, "legal.privacy_subtitle") && (
            <p className="text-sm text-ivory-100/80">
              {cmsText(settings, "legal.privacy_subtitle")} ({rcNumber})
            </p>
          )}
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8 text-sm leading-relaxed text-slate-700">
          {isEmailPlaceholder && (
            <PlaceholderNotice
              variant="banner"
              label="Official Data Protection Email Pending Domain Provisioning"
              detail="Corporate registered address and telephone are live; update the official corporate email in the Admin Content Manager once domain email is active."
            />
          )}

          <FormattedText
            content={cmsText(settings, "legal.privacy_body")}
            mode="blocks"
            variant="article"
          />

          <div className="rounded-sm border border-ivory-200 bg-ivory-50 p-6 space-y-1.5">
            <h2 className="font-serif text-xl font-bold text-navy-950">
              {cmsText(settings, "legal.privacy_contact_heading") ||
                "6. Data Protection Correspondence"}
            </h2>
            <p>
              <strong>Entity:</strong> Eliette Company Limited ({rcNumber})
            </p>
            <p>
              <strong>Registered Address:</strong>{" "}
              <FormattedText content={address} mode="inline" />
            </p>
            <p>
              <strong>Telephone / WhatsApp:</strong> {phone}
            </p>
            <p>
              <strong>Contact Email:</strong>{" "}
              {!isEmailPlaceholder ? (
                <a
                  href={`mailto:${email}`}
                  className="font-medium text-navy-950 underline hover:text-gold-700"
                >
                  {email}
                </a>
              ) : (
                email
              )}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
