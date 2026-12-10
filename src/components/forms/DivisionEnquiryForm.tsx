"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  AlertCircle,
  Send,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import type { EnquiryType } from "@/lib/constants";

interface DivisionEnquiryFormProps {
  defaultType?: EnquiryType;
  allowTypeSwitch?: boolean;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
}

const ENQUIRY_TYPE_LABELS: Record<EnquiryType, string> = {
  AUTOMOBILE: "Automobile Sourcing Request",
  CONSULTANCY: "Consultancy & Advisory Enquiry",
  SOLAR: "Solar Energy & Installation Enquiry",
  IMPORT_EXPORT: "Import, Export & Procurement Enquiry",
  GENERAL: "General Business Enquiry",
};

export function DivisionEnquiryForm({
  defaultType = "GENERAL",
  allowTypeSwitch = false,
  eyebrow,
  heading,
  subheading,
}: DivisionEnquiryFormProps) {
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(defaultType);
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("Nigeria");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [details, setDetails] = useState<Record<string, string>>({});

  const [submitting, setSubmitting] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<{
    referenceCode: string;
    emailDeliveryStatus: "NOT_CONFIGURED" | "SENT" | "FAILED";
    createdAt: string;
  } | null>(null);

  const updateDetail = (key: string, value: string) => {
    setDetails((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[`details.${key}`]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[`details.${key}`];
        return copy;
      });
    }
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorBanner(null);
    setFieldErrors({});

    if (!consentAccepted) {
      setFieldErrors({
        consentAccepted:
          "Please confirm acknowledgment of our Privacy Policy before submitting.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryType,
          fullName,
          companyName,
          email,
          phone,
          country,
          subject:
            subject.trim() || `${ENQUIRY_TYPE_LABELS[enquiryType]} — ${fullName}`,
          message,
          consentAccepted: true,
          honeypot,
          details,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorBanner(
          result.error || "Unable to submit enquiry. Please verify your inputs."
        );
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        return;
      }

      setConfirmation({
        referenceCode: result.referenceCode,
        emailDeliveryStatus: result.emailDeliveryStatus,
        createdAt: result.createdAt,
      });
    } catch {
      setErrorBanner(
        "Network communication failed. Your enquiry was not stored—please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setConfirmation(null);
    setSubject("");
    setMessage("");
    setDetails({});
    setErrorBanner(null);
    setFieldErrors({});
  }

  if (confirmation) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-sm border border-gold-500/50 bg-white p-8 shadow-lg"
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
              Enquiry Recorded in Corporate Database
            </p>
            <h3 className="font-serif text-2xl font-bold text-navy-950">
              Thank you, {fullName}. Your mandate brief has been logged.
            </h3>
            <p className="text-sm leading-relaxed text-slate-700">
              Your enquiry has been validated and securely stored in Eliette
              Company Limited&apos;s lead management database under reference code:
            </p>
            <div className="inline-block rounded-sm border border-navy-900/20 bg-ivory-50 px-4 py-2 font-mono text-base font-bold text-navy-950">
              {confirmation.referenceCode}
            </div>

            <div className="rounded-sm border border-ivory-200 bg-ivory-50/70 p-4 text-xs text-slate-700 space-y-1">
              <p className="font-semibold text-navy-950">
                System Delivery & Storage Transparency:
              </p>
              <p>
                • <strong>Database Storage:</strong> Verified & stored in the
                Executive Admin Portal (Enquiries & Customer Leads CRM).
              </p>
              <p>
                • <strong>Automated Email Alert:</strong>{" "}
                {confirmation.emailDeliveryStatus === "SENT"
                  ? "Dispatched via configured outbound email webhook."
                  : confirmation.emailDeliveryStatus === "FAILED"
                  ? "External email transport failed; however, your enquiry is safely stored in our database for direct staff review."
                  : "External SMTP/email transport is not yet configured on this environment; your enquiry is stored directly in our secure Administrative Dashboard for team review."}
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={resetForm}
                className="rounded-sm border border-navy-900/25 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-navy-950 hover:bg-ivory-50 transition-colors"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-sm border border-navy-900/15 bg-white p-6 shadow-md sm:p-8 lg:p-10">
      <div className="mb-6 border-b border-ivory-200 pb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
          {eyebrow !== undefined ? eyebrow : "Structured Commercial Intake"}
        </p>
        <h3 className="mt-1 font-serif text-2xl font-bold text-navy-950 sm:text-3xl">
          {heading || ENQUIRY_TYPE_LABELS[enquiryType]}
        </h3>
        {subheading && (
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            {subheading}
          </p>
        )}
      </div>

      {allowTypeSwitch && (
        <div className="mb-7">
          <label className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-2">
            Select Enquiry Desk
          </label>
          <div
            role="tablist"
            aria-label="Enquiry type selector"
            className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5"
          >
            {(Object.keys(ENQUIRY_TYPE_LABELS) as EnquiryType[]).map((type) => {
              const active = enquiryType === type;
              return (
                <button
                  key={type}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setEnquiryType(type);
                    setFieldErrors({});
                    setErrorBanner(null);
                  }}
                  className={`rounded-sm border px-3 py-2.5 text-left text-xs font-semibold transition-all ${
                    active
                      ? "border-gold-500 bg-navy-950 text-white shadow-sm"
                      : "border-ivory-200 bg-ivory-50 text-navy-900 hover:border-gold-500/50"
                  }`}
                >
                  {type === "AUTOMOBILE" && "Automobile Sourcing"}
                  {type === "CONSULTANCY" && "Consultancy"}
                  {type === "SOLAR" && "Solar Energy"}
                  {type === "IMPORT_EXPORT" && "Import & Export"}
                  {type === "GENERAL" && "General Business"}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {errorBanner && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-sm border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
          <span>{errorBanner}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Hidden Honeypot for Bot Mitigation */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website_url_confirm">Leave this field blank</label>
          <input
            id="website_url_confirm"
            name="website_url_confirm"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* Common Contact Information */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`fullName-${enquiryType}`}
              className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
            >
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id={`fullName-${enquiryType}`}
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Adewale Ogunleye"
              className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-950 focus:border-gold-600 focus:outline-none"
            />
            {fieldErrors.fullName && (
              <p className="mt-1 text-xs text-red-700">{fieldErrors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor={`companyName-${enquiryType}`}
              className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
            >
              Company / Organization (Optional)
            </label>
            <input
              id={`companyName-${enquiryType}`}
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Organization or Private Client"
              className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-950 focus:border-gold-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor={`email-${enquiryType}`}
              className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
            >
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id={`email-${enquiryType}`}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-950 focus:border-gold-600 focus:outline-none"
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs text-red-700">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor={`phone-${enquiryType}`}
              className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
            >
              Telephone / WhatsApp <span className="text-red-600">*</span>
            </label>
            <input
              id={`phone-${enquiryType}`}
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+234 800 000 0000"
              className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-950 focus:border-gold-600 focus:outline-none"
            />
            {fieldErrors.phone && (
              <p className="mt-1 text-xs text-red-700">{fieldErrors.phone}</p>
            )}
          </div>

          <div>
            <label
              htmlFor={`country-${enquiryType}`}
              className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
            >
              Country of Residence / Operation <span className="text-red-600">*</span>
            </label>
            <input
              id={`country-${enquiryType}`}
              type="text"
              required
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-950 focus:border-gold-600 focus:outline-none"
            />
            {fieldErrors.country && (
              <p className="mt-1 text-xs text-red-700">{fieldErrors.country}</p>
            )}
          </div>

          <div>
            <label
              htmlFor={`subject-${enquiryType}`}
              className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
            >
              Enquiry Subject <span className="text-red-600">*</span>
            </label>
            <input
              id={`subject-${enquiryType}`}
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Brief summary of your request"
              className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-950 focus:border-gold-600 focus:outline-none"
            />
            {fieldErrors.subject && (
              <p className="mt-1 text-xs text-red-700">{fieldErrors.subject}</p>
            )}
          </div>
        </div>

        {/* Division-Specific Structured Inputs */}
        {enquiryType === "AUTOMOBILE" && (
          <div className="rounded-sm border border-ivory-200 bg-ivory-50/70 p-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-700">
              Automobile Sourcing Specifications
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Service Category <span className="text-red-600">*</span>
                </label>
                <select
                  value={details.serviceCategory || ""}
                  onChange={(e) => updateDetail("serviceCategory", e.target.value)}
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                >
                  <option value="">Select service...</option>
                  <option value="Vehicle Importation">Vehicle Importation</option>
                  <option value="Vehicle Exportation">Vehicle Exportation</option>
                  <option value="Bespoke Individual Sourcing">
                    Bespoke Individual Sourcing
                  </option>
                  <option value="Corporate Fleet Procurement">
                    Corporate Fleet Procurement
                  </option>
                </select>
                {fieldErrors["details.serviceCategory"] && (
                  <p className="mt-1 text-xs text-red-700">
                    {fieldErrors["details.serviceCategory"]}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Preferred Condition
                </label>
                <select
                  value={details.vehicleCondition || "Brand New"}
                  onChange={(e) => updateDetail("vehicleCondition", e.target.value)}
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                >
                  <option value="Brand New">Brand New (Zero Mileage)</option>
                  <option value="Certified Pre-Owned">Certified Pre-Owned</option>
                  <option value="Open to Both">Open to Both Options</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Make, Model & Year Range <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={details.vehicleSpec || ""}
                  onChange={(e) => updateDetail("vehicleSpec", e.target.value)}
                  placeholder="e.g., Toyota Land Cruiser 300 / Hilux Fleet (2024+)"
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                />
                {fieldErrors["details.vehicleSpec"] && (
                  <p className="mt-1 text-xs text-red-700">
                    {fieldErrors["details.vehicleSpec"]}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Destination Country / Delivery City <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={details.destinationLocation || ""}
                  onChange={(e) =>
                    updateDetail("destinationLocation", e.target.value)
                  }
                  placeholder="e.g., Lagos, Nigeria / Tin Can or Apapa Port"
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                />
                {fieldErrors["details.destinationLocation"] && (
                  <p className="mt-1 text-xs text-red-700">
                    {fieldErrors["details.destinationLocation"]}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Estimated Units / Quantity
                </label>
                <input
                  type="text"
                  value={details.quantity || ""}
                  onChange={(e) => updateDetail("quantity", e.target.value)}
                  placeholder="e.g., 1 Unit / 5 Fleet Units"
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Target Delivery Timeline
                </label>
                <select
                  value={details.timeline || "Immediate (30-60 Days)"}
                  onChange={(e) => updateDetail("timeline", e.target.value)}
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                >
                  <option value="Immediate (30-60 Days)">
                    Immediate (30–60 Days)
                  </option>
                  <option value="Quarter Ahead (60-90 Days)">
                    Quarter Ahead (60–90 Days)
                  </option>
                  <option value="Exploratory Quotation">
                    Exploratory Budget Quotation
                  </option>
                </select>
              </div>
            </div>
          </div>
        )}

        {enquiryType === "CONSULTANCY" && (
          <div className="rounded-sm border border-ivory-200 bg-ivory-50/70 p-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-700">
              Consultancy & Advisory Brief
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Primary Advisory Domain <span className="text-red-600">*</span>
                </label>
                <select
                  value={details.advisoryDomain || ""}
                  onChange={(e) => updateDetail("advisoryDomain", e.target.value)}
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                >
                  <option value="">Select advisory focus...</option>
                  <option value="Corporate Strategy & Structuring">
                    Corporate Strategy & Structuring
                  </option>
                  <option value="Market Entry & Cross-Border Expansion">
                    Market Entry & Cross-Border Expansion
                  </option>
                  <option value="Operational & Procurement Governance">
                    Operational & Procurement Governance
                  </option>
                  <option value="Commercial Due Diligence">
                    Commercial Due Diligence
                  </option>
                </select>
                {fieldErrors["details.advisoryDomain"] && (
                  <p className="mt-1 text-xs text-red-700">
                    {fieldErrors["details.advisoryDomain"]}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Industry Sector <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={details.industrySector || ""}
                  onChange={(e) => updateDetail("industrySector", e.target.value)}
                  placeholder="e.g., Manufacturing, Logistics, Energy, Agribusiness"
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                />
                {fieldErrors["details.industrySector"] && (
                  <p className="mt-1 text-xs text-red-700">
                    {fieldErrors["details.industrySector"]}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Organization Stage / Size
                </label>
                <select
                  value={details.orgSize || "Established SME"}
                  onChange={(e) => updateDetail("orgSize", e.target.value)}
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                >
                  <option value="New Venture / Market Entrant">
                    New Venture / International Market Entrant
                  </option>
                  <option value="Established SME">Established SME</option>
                  <option value="Corporate / Institutional">
                    Corporate / Institutional Enterprise
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Preferred Consultation Format
                </label>
                <select
                  value={details.consultationFormat || "Virtual Executive Briefing"}
                  onChange={(e) =>
                    updateDetail("consultationFormat", e.target.value)
                  }
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                >
                  <option value="Virtual Executive Briefing">
                    Virtual Executive Briefing
                  </option>
                  <option value="In-Person Consultation">
                    In-Person Consultation
                  </option>
                  <option value="Written Proposal Request">
                    Written Proposal Request
                  </option>
                </select>
              </div>
            </div>
          </div>
        )}

        {enquiryType === "SOLAR" && (
          <div className="rounded-sm border border-ivory-200 bg-ivory-50/70 p-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-700">
              Solar Energy & Storage Assessment Details
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Project / Enquiry Category <span className="text-red-600">*</span>
                </label>
                <select
                  value={details.applicationScale || ""}
                  onChange={(e) => updateDetail("applicationScale", e.target.value)}
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                >
                  <option value="">Select category...</option>
                  <option value="Commercial Office / Retail Facility">
                    Commercial Office / Retail Facility
                  </option>
                  <option value="Industrial / Mini-Grid Infrastructure">
                    Industrial / Mini-Grid Infrastructure
                  </option>
                  <option value="Residential Estate / Private Residence">
                    Residential Estate / Private Residence
                  </option>
                  <option value="Future Panel Distribution Partnership">
                    Future Solar Panel Distribution Partnership
                  </option>
                </select>
                {fieldErrors["details.applicationScale"] && (
                  <p className="mt-1 text-xs text-red-700">
                    {fieldErrors["details.applicationScale"]}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Site Location (City / State) <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={details.siteLocation || ""}
                  onChange={(e) => updateDetail("siteLocation", e.target.value)}
                  placeholder="e.g., Victoria Island, Lagos / Abuja FCT"
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                />
                {fieldErrors["details.siteLocation"] && (
                  <p className="mt-1 text-xs text-red-700">
                    {fieldErrors["details.siteLocation"]}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Estimated Power Load / Current Generator Rating
                </label>
                <input
                  type="text"
                  value={details.estimatedLoad || ""}
                  onChange={(e) => updateDetail("estimatedLoad", e.target.value)}
                  placeholder="e.g., 15kVA Inverter / Currently running 40kVA Diesel Gen"
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Preferred Solution Type
                </label>
                <select
                  value={details.systemTopology || "Solar + LiFePO4 Battery Hybrid"}
                  onChange={(e) => updateDetail("systemTopology", e.target.value)}
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                >
                  <option value="Solar + LiFePO4 Battery Hybrid">
                    Solar + LiFePO4 Battery Hybrid
                  </option>
                  <option value="Daytime Commercial Grid-Tied PV">
                    Daytime Commercial Grid-Tied PV
                  </option>
                  <option value="Need Full Engineering Load Audit First">
                    Need Engineering Load Audit First
                  </option>
                </select>
              </div>
            </div>
          </div>
        )}

        {enquiryType === "IMPORT_EXPORT" && (
          <div className="rounded-sm border border-ivory-200 bg-ivory-50/70 p-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-700">
              International Trade & Procurement Parameters
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Trade Direction <span className="text-red-600">*</span>
                </label>
                <select
                  value={details.tradeDirection || ""}
                  onChange={(e) => updateDetail("tradeDirection", e.target.value)}
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                >
                  <option value="">Select direction...</option>
                  <option value="Import Procurement into Nigeria">
                    Import Procurement into Nigeria
                  </option>
                  <option value="Export Supply from Nigeria">
                    Export Supply from Nigeria
                  </option>
                  <option value="General Merchandise Wholesale Supply">
                    General Merchandise Wholesale Supply
                  </option>
                  <option value="International Supplier Partnership">
                    International Supplier / Manufacturer Partnership
                  </option>
                </select>
                {fieldErrors["details.tradeDirection"] && (
                  <p className="mt-1 text-xs text-red-700">
                    {fieldErrors["details.tradeDirection"]}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Merchandise / Commodity Category <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={details.commodityCategory || ""}
                  onChange={(e) =>
                    updateDetail("commodityCategory", e.target.value)
                  }
                  placeholder="e.g., Industrial Equipment, Building Materials, Agro Commodities"
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                />
                {fieldErrors["details.commodityCategory"] && (
                  <p className="mt-1 text-xs text-red-700">
                    {fieldErrors["details.commodityCategory"]}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Estimated Order Volume / Container Load
                </label>
                <input
                  type="text"
                  value={details.estimatedVolume || ""}
                  onChange={(e) => updateDetail("estimatedVolume", e.target.value)}
                  placeholder="e.g., 1x 20ft FCL / Recurring Monthly LCL"
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy-900">
                  Preferred Incoterms (If Applicable)
                </label>
                <select
                  value={details.incoterms || "CIF / CFR"}
                  onChange={(e) => updateDetail("incoterms", e.target.value)}
                  className="mt-1 w-full rounded-sm border border-slate-300 bg-white px-3 py-2.5 text-sm text-navy-950"
                >
                  <option value="CIF / CFR">CIF / CFR (Cost, Insurance & Freight)</option>
                  <option value="FOB">FOB (Free On Board)</option>
                  <option value="EXW">EXW (Ex Works)</option>
                  <option value="DAP / Delivered">DAP / Local Delivery</option>
                  <option value="To Be Advised">Requires Advisory Guidance</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Detailed Requirements Message */}
        <div>
          <label
            htmlFor={`message-${enquiryType}`}
            className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
          >
            Detailed Requirements & Specifications{" "}
            <span className="text-red-600">*</span>
          </label>
          <textarea
            id={`message-${enquiryType}`}
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe your objectives, technical requirements, quantities, delivery expectations, or any questions for our team..."
            className="mt-1.5 w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-950 focus:border-gold-600 focus:outline-none"
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.message}</p>
          )}
        </div>

        {/* Consent Checkbox */}
        <div className="space-y-1">
          <label className="flex items-start gap-3 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded-sm border-slate-300 text-navy-950 focus:ring-gold-500"
            />
            <span>
              I confirm that the information supplied is accurate and consent to
              Eliette Company Limited storing and processing this enquiry in
              accordance with the{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-navy-950 underline decoration-gold-500 hover:text-gold-700"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {fieldErrors.consentAccepted && (
            <p className="text-xs text-red-700">{fieldErrors.consentAccepted}</p>
          )}
        </div>

        {/* Submit Bar */}
        <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-gold-600 shrink-0" />
            <span>Validated & persisted securely with reference tracking.</span>
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-navy-950 px-7 py-3.5 text-sm font-semibold text-white border border-gold-500/40 hover:bg-navy-800 disabled:opacity-60 transition-colors"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-gold-400" />
                <span>Recording Enquiry...</span>
              </>
            ) : (
              <>
                <span>Submit Formal Enquiry</span>
                <Send className="h-4 w-4 text-gold-400" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
