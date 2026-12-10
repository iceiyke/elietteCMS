import React from "react";
import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";
import { DivisionEnquiryForm } from "@/components/forms/DivisionEnquiryForm";
import { getSiteSettingsMap } from "@/lib/queries";
import { PlaceholderNotice } from "@/components/ui/PlaceholderBadge";
import { FormattedText } from "@/components/ui/FormattedText";
import { cmsText, cmsVisible } from "@/lib/cms-schema";
import type { EnquiryType } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Eliette Company Limited. Submit structured enquiries for Automobile Sourcing, Business Consultancy, Solar Energy Installations, Import/Export, or General Business.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const [settings, resolvedParams] = await Promise.all([
    getSiteSettingsMap(),
    searchParams,
  ]);

  const rawType = resolvedParams.type?.toUpperCase();
  const validTypes: EnquiryType[] = [
    "AUTOMOBILE",
    "CONSULTANCY",
    "SOLAR",
    "IMPORT_EXPORT",
    "GENERAL",
  ];
  const initialType: EnquiryType = validTypes.includes(rawType as EnquiryType)
    ? (rawType as EnquiryType)
    : "GENERAL";

  const address =
    settings["corporate.registered_address"]?.value ||
    "Flat 11, Ayodele Ogunlolu Street. NUJ Phase 1, Arepo - Ogun State.";
  const email =
    settings["corporate.primary_email"]?.value ||
    "eliette.limited@gmail.com";
  const phone =
    settings["corporate.primary_phone"]?.value || "+2349057996556";
  const hours =
    settings["corporate.operating_hours"]?.value ||
    "Monday – Friday: 08:30 – 17:30 WAT";
  const hasPlaceholders =
    settings["corporate.registered_address"]?.isPlaceholder ||
    settings["corporate.primary_email"]?.isPlaceholder ||
    settings["corporate.primary_phone"]?.isPlaceholder;
  const isPhoneLive = !settings["corporate.primary_phone"]?.isPlaceholder && !phone.includes("Placeholder");
  const isEmailLive = !settings["corporate.primary_email"]?.isPlaceholder && !email.includes("Placeholder");
  const cleanDigits = phone.replace(/[^0-9]/g, "");

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-architectural text-white py-20 lg:py-24 border-b border-gold-500/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            {cmsText(settings, "contact.hero_eyebrow") && (
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
                {cmsText(settings, "contact.hero_eyebrow")}
              </p>
            )}
            {cmsText(settings, "contact.hero_title") && (
              <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">
                {cmsText(settings, "contact.hero_title")}
              </h1>
            )}
            {cmsText(settings, "contact.hero_subtitle") && (
              <div className="text-base leading-relaxed text-ivory-100/85">
                <FormattedText
                  content={cmsText(settings, "contact.hero_subtitle")}
                  mode="blocks"
                  tone="inverse"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24 bg-ivory-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Sidebar: Corporate Channels */}
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-sm border border-navy-900/15 bg-white p-7 shadow-sm space-y-6">
                <div>
                  {cmsText(settings, "contact.dir_eyebrow") && (
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                      {cmsText(settings, "contact.dir_eyebrow")}
                    </p>
                  )}
                  {cmsText(settings, "contact.dir_title") && (
                    <h2 className="mt-1 font-serif text-2xl font-bold text-navy-950">
                      {cmsText(settings, "contact.dir_title")}
                    </h2>
                  )}
                </div>

                {hasPlaceholders && (
                  <PlaceholderNotice
                    variant="banner"
                    label="Official Contact Channels Pending Final Release"
                    detail="Placeholder entries below can be updated centrally by authorized staff inside the Admin Portal (Website Content)."
                  />
                )}

                <ul className="space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <MapPin className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                        Registered Office
                      </p>
                      <p className="mt-1 text-slate-600">
                        <FormattedText content={address} mode="inline" />
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Phone className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                        Telephone / WhatsApp Desk
                      </p>
                      {isPhoneLive ? (
                        <div className="mt-1 space-y-1">
                          <a
                            href={`tel:${phone}`}
                            className="block font-medium text-navy-950 hover:text-gold-700"
                          >
                            {phone}
                          </a>
                          <a
                            href={`https://wa.me/${cleanDigits}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block text-xs font-semibold text-gold-700 underline hover:text-navy-950"
                          >
                            Message on WhatsApp →
                          </a>
                        </div>
                      ) : (
                        <p className="mt-1 text-slate-600">{phone}</p>
                      )}
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Mail className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                        Electronic Mail
                      </p>
                      {isEmailLive ? (
                        <a
                          href={`mailto:${email}`}
                          className="mt-1 block font-medium text-navy-950 hover:text-gold-700 break-all"
                        >
                          {email}
                        </a>
                      ) : (
                        <p className="mt-1 text-slate-600 break-all">{email}</p>
                      )}
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <Clock className="h-5 w-5 text-gold-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                        Operating Hours
                      </p>
                      <p className="mt-1 text-slate-600">
                        <FormattedText content={hours} mode="inline" />
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {cmsVisible(settings, "contact.security_visible") && (
                <div className="rounded-sm border border-gold-500/35 bg-navy-950 p-7 text-white space-y-3">
                  <div className="flex items-center gap-2 text-gold-400">
                    <ShieldCheck className="h-5 w-5" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {cmsText(settings, "contact.security_title")}
                    </span>
                  </div>
                  <div className="text-xs leading-relaxed text-ivory-100/80">
                    <FormattedText
                      content={cmsText(settings, "contact.security_body")}
                      mode="blocks"
                      tone="inverse"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right: Unified 5-Type Enquiry Hub */}
            <div className="lg:col-span-8">
              <DivisionEnquiryForm
                defaultType={initialType}
                allowTypeSwitch={true}
                eyebrow={cmsText(settings, "contact.form_eyebrow")}
                heading={cmsText(settings, "contact.form_title")}
                subheading={cmsText(settings, "contact.form_subtitle")}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
