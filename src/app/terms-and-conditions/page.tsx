import React from "react";
import type { Metadata } from "next";
import { getSiteSettingsMap } from "@/lib/queries";
import { PlaceholderNotice } from "@/components/ui/PlaceholderBadge";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing access to and use of the Eliette Company Limited corporate website and enquiry services.",
};

export const dynamic = "force-dynamic";

export default async function TermsAndConditionsPage() {
  const settings = await getSiteSettingsMap();
  const rcNumber =
    settings["corporate.rc_number"]?.value || "RC 1493666";
  const address =
    settings["corporate.registered_address"]?.value ||
    "Flat 11, Ayodele Ogunlolu Street. NUJ Phase 1, Arepo - Ogun State.";
  const isRcPlaceholder =
    settings["corporate.rc_number"]?.isPlaceholder ?? false;

  return (
    <div>
      <section className="bg-navy-architectural text-white py-16 lg:py-20 border-b border-gold-500/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Legal & Commercial Governance
          </p>
          <h1 className="font-serif text-4xl font-bold">
            Terms and Conditions
          </h1>
          <p className="text-sm text-ivory-100/80">
            Last Updated: December 2026 • Eliette Company Limited ({rcNumber})
          </p>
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
              <strong>Corporate Entity:</strong> Eliette Company Limited ({rcNumber})
            </p>
            <p>
              <strong>Registered Office:</strong> {address}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-navy-950">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using this corporate website operated by Eliette
              Company Limited, you agree to comply with and be bound by these
              Terms and Conditions. If you do not agree with any provision
              herein, please discontinue use of the website.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-navy-950">
              2. Non-Binding Commercial Information & Enquiries
            </h2>
            <p>
              Content published across our Automobile Services, Consultancy
              Services, Solar Energy Solutions, Import and Export, and Blog &
              Insights pages is provided for general corporate information only.
              Submission of an online enquiry form generates a reference tracking
              record for preliminary review and{" "}
              <strong>does not constitute a binding commercial contract</strong>,
              firm price quotation, or shipping commitment until a formal written
              agreement or proforma contract is executed by authorized officers
              of Eliette Company Limited.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-navy-950">
              3. Intellectual Property
            </h2>
            <p>
              All text, corporate branding, design elements, editorial articles,
              and software architecture on this website are the intellectual
              property of Eliette Company Limited or its licensors and may not be
              reproduced or misrepresented without prior written permission.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-navy-950">
              4. Acceptable Use & Security
            </h2>
            <p>
              Users must not submit fraudulent commercial enquiries, attempt
              unauthorized access to administrative routes, deploy automated
              scraping tools, or interfere with the security controls of this
              platform.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-navy-950">
              5. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by law, Eliette Company Limited
              shall not be liable for indirect, incidental, or consequential
              damages arising from reliance on general informational articles or
              temporary website unavailability.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-navy-950">
              6. Governing Law & Jurisdiction
            </h2>
            <p>
              These Terms and Conditions are governed by and construed in
              accordance with the laws of the{" "}
              <strong>Federal Republic of Nigeria</strong>, without prejudice to
              mutually agreed international arbitration or Incoterms provisions
              stipulated in individual cross-border commercial contracts.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
