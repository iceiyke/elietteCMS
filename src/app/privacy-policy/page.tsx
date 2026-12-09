import React from "react";
import type { Metadata } from "next";
import { getSiteSettingsMap } from "@/lib/queries";
import { PlaceholderNotice } from "@/components/ui/PlaceholderBadge";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy and Data Protection Governance for Eliette Company Limited in alignment with the Nigeria Data Protection Act (NDPA) and international standards.",
};

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettingsMap();
  const address =
    settings["corporate.registered_address"]?.value ||
    "Flat 11, Ayodele Ogunlolu Street. NUJ Phase 1, Arepo - Ogun State.";
  const phone =
    settings["corporate.primary_phone"]?.value || "+2349057996556";
  const email =
    settings["corporate.primary_email"]?.value ||
    "eliette.limited@gmail.com";
  const isEmailPlaceholder =
    settings["corporate.primary_email"]?.isPlaceholder ?? false;

  return (
    <div>
      <section className="bg-navy-architectural text-white py-16 lg:py-20 border-b border-gold-500/30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Data Protection & Governance
          </p>
          <h1 className="font-serif text-4xl font-bold">Privacy Policy</h1>
          <p className="text-sm text-ivory-100/80">
            Effective Date: December 2026 • Eliette Company Limited (RC 1493666)
          </p>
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

          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-navy-950">
              1. Introduction & Data Controller
            </h2>
            <p>
              Eliette Company Limited (&ldquo;Eliette&rdquo;, &ldquo;we&rdquo;,
              &ldquo;our&rdquo;, or &ldquo;us&rdquo;) respects the privacy of
              clients, commercial counterparties, job applicants, and website
              visitors. This Privacy Policy describes how we collect, validate,
              store, and safeguard personal data in compliance with the{" "}
              <strong>Nigeria Data Protection Act (NDPA)</strong> and
              internationally recognized data protection principles (including
              GDPR standards where applicable to cross-border enquiries).
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-navy-950">
              2. Information We Collect
            </h2>
            <p>We collect personal and commercial data strictly when necessary:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                <strong>Enquiry & Mandate Data:</strong> Full name, company or
                organization name, email address, telephone/WhatsApp number,
                country of operation, and division-specific commercial briefs
                submitted across our Automobile, Consultancy, Solar Energy,
                Import/Export, and General enquiry forms.
              </li>
              <li>
                <strong>First-Party Operational Telemetry:</strong> Non-invasive
                aggregate page-view events (page path, device category, and
                referring domain) used internally to improve website performance
                without third-party advertising trackers.
              </li>
              <li>
                <strong>Administrative Security Logs:</strong> Strictly for
                authorized staff accessing the Executive Portal, we maintain
                encrypted session cookies and audit logs recording administrative
                actions.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-navy-950">
              3. Lawful Basis & Purpose of Processing
            </h2>
            <p>
              Personal information is processed solely to evaluate and respond to
              your commercial enquiries, prepare requested quotations or advisory
              proposals, maintain internal CRM records, prevent automated spam or
              unauthorized access, and comply with statutory obligations.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-navy-950">
              4. Data Security, Storage & Retention
            </h2>
            <p>
              We apply technical and organizational safeguards including strict
              server-side input validation, role-based access controls (RBAC),
              cryptographic password hashing, HTTP security headers, and audit
              logging. We do not sell, rent, or trade client data to third
              parties. Enquiry records are retained only for the duration
              necessary to fulfill commercial follow-up and statutory
              record-keeping.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-navy-950">
              5. Your Data Protection Rights
            </h2>
            <p>
              Subject to applicable law, you have the right to request access to,
              rectification of, or deletion of personal data you have submitted
              to Eliette Company Limited, or to withdraw consent for future
              commercial follow-up.
            </p>
          </div>

          <div className="rounded-sm border border-ivory-200 bg-ivory-50 p-6 space-y-1.5">
            <h2 className="font-serif text-xl font-bold text-navy-950">
              6. Data Protection Correspondence
            </h2>
            <p>
              <strong>Entity:</strong> Eliette Company Limited (CAC RC 1493666)
            </p>
            <p>
              <strong>Registered Address:</strong> {address}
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
