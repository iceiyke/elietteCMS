"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Mail, Phone, ShieldCheck, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { DIVISION_ROUTES } from "@/lib/constants";
import { FormattedText } from "@/components/ui/FormattedText";

interface SiteFooterProps {
  contactSettings?: {
    registeredAddress: string;
    primaryEmail: string;
    primaryPhone: string;
    rcNumber: string;
    isPlaceholder: boolean;
    footerCtaEyebrow?: string;
    footerCtaHeading?: string;
    footerCtaPrimary?: string;
    footerCtaSecondary?: string;
    footerBrandSummary?: string;
  };
}

export function SiteFooter({ contactSettings }: SiteFooterProps) {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const address =
    contactSettings?.registeredAddress ||
    "Flat 11, Ayodele Ogunlolu Street. NUJ Phase 1, Arepo - Ogun State.";
  const email =
    contactSettings?.primaryEmail || "eliette.limited@gmail.com";
  const phone = contactSettings?.primaryPhone || "+2349057996556";
  const rcNumber = contactSettings?.rcNumber || "RC 1493666";
  const cleanDigits = phone.replace(/[^0-9]/g, "");
  const isPhoneLive = !phone.includes("Placeholder") && cleanDigits.length >= 10;
  const isEmailLive = !email.includes("Placeholder") && email.includes("@");

  const ctaEyebrow =
    contactSettings?.footerCtaEyebrow !== undefined
      ? contactSettings.footerCtaEyebrow
      : "International Commercial Desk";
  const ctaHeading =
    contactSettings?.footerCtaHeading !== undefined
      ? contactSettings.footerCtaHeading
      : "Ready to initiate a sourcing, advisory, solar, or trade mandate?";
  const ctaPrimary =
    contactSettings?.footerCtaPrimary || "Submit Formal Enquiry";
  const ctaSecondary =
    contactSettings?.footerCtaSecondary || "Explore Business Divisions";
  const brandSummary =
    contactSettings?.footerBrandSummary !== undefined
      ? contactSettings.footerBrandSummary
      : "An international trading, technology, automobile, and business-consultancy enterprise operating from Nigeria with structured capabilities built for regional and global commercial markets.";

  return (
    <footer className="bg-navy-950 text-ivory-100 border-t border-gold-500/30">
      {/* Upper CTA Band */}
      {ctaHeading && (
        <div className="border-b border-white/10 bg-navy-900/50">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div>
              {ctaEyebrow && (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                  {ctaEyebrow}
                </p>
              )}
              <h2 className="mt-1 font-serif text-2xl font-semibold text-white sm:text-3xl">
                <FormattedText content={ctaHeading} mode="inline" tone="inverse" />
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-sm bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 hover:bg-gold-400 transition-colors"
              >
                <span>{ctaPrimary}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/divisions"
                className="inline-flex items-center gap-2 rounded-sm border border-gold-500/40 bg-transparent px-6 py-3 text-sm font-semibold text-white hover:bg-white/5 transition-colors"
              >
                {ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Footer Columns */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Positioning */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="dark" showTagline />
            {brandSummary && (
              <p className="text-sm leading-relaxed text-ivory-100/75 max-w-sm">
                <FormattedText content={brandSummary} mode="inline" tone="inverse" />
              </p>
            )}
            <div className="inline-flex items-center gap-2 rounded-sm border border-gold-500/25 bg-navy-900/80 px-3 py-1.5 text-xs text-gold-300">
              <ShieldCheck className="h-4 w-4 text-gold-400 shrink-0" aria-hidden="true" />
              <span>Registration: {rcNumber}</span>
            </div>
          </div>

          {/* Column 2: Business Divisions */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              Business Divisions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/divisions"
                  className="text-ivory-100/80 hover:text-gold-300 transition-colors"
                >
                  All Business Divisions
                </Link>
              </li>
              {DIVISION_ROUTES.map((div) => (
                <li key={div.slug}>
                  <Link
                    href={div.href}
                    className="text-ivory-100/80 hover:text-gold-300 transition-colors"
                  >
                    {div.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Corporate & Governance */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              Corporate
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-ivory-100/80 hover:text-gold-300 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-ivory-100/80 hover:text-gold-300 transition-colors"
                >
                  Projects & Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-ivory-100/80 hover:text-gold-300 transition-colors"
                >
                  Blog & Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-ivory-100/80 hover:text-gold-300 transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-ivory-100/80 hover:text-gold-300 transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Registered Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
              Corporate Office & Desk
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-ivory-100/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gold-400 shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <FormattedText
                    content={address}
                    mode="inline"
                    tone="inverse"
                  />
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                {isPhoneLive ? (
                  <div className="flex flex-col gap-1">
                    <a
                      href={`tel:${phone}`}
                      className="hover:text-gold-300 transition-colors"
                    >
                      {phone} (Tel & WhatsApp)
                    </a>
                  </div>
                ) : (
                  <span>{phone}</span>
                )}
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                {isEmailLive ? (
                  <a
                    href={`mailto:${email}`}
                    className="hover:text-gold-300 transition-colors break-all"
                  >
                    {email}
                  </a>
                ) : (
                  <span className="break-all">{email}</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ivory-100/60 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Eliette Company Limited. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-gold-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-gold-300 transition-colors"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/admin"
              className="hover:text-gold-300 transition-colors"
            >
              Executive Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
