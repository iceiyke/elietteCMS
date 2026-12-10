"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Car,
  Briefcase,
  Sun,
  Globe,
} from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { DIVISION_ROUTES, MAIN_NAVIGATION } from "@/lib/constants";

const divisionIcons: Record<string, React.ReactNode> = {
  automobile: <Car className="h-4 w-4 text-gold-500" aria-hidden="true" />,
  consultancy: <Briefcase className="h-4 w-4 text-gold-500" aria-hidden="true" />,
  "solar-energy": <Sun className="h-4 w-4 text-gold-500" aria-hidden="true" />,
  "import-export": <Globe className="h-4 w-4 text-gold-500" aria-hidden="true" />,
};

export interface HeaderSettingsProps {
  topbarTagline?: string;
  topbarStatus?: string;
  topbarCtaLabel?: string;
  navCtaLabel?: string;
}

export function SiteHeader({
  headerSettings,
}: {
  headerSettings?: HeaderSettingsProps;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [divisionsOpen, setDivisionsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setDivisionsOpen(false);
  }, [pathname]);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDivisionsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDivisionsOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Hide public header inside /admin routes
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  const topbarTagline =
    headerSettings?.topbarTagline !== undefined
      ? headerSettings.topbarTagline
      : "Quality, Comfort, Integrity Every Time.";
  const topbarStatus =
    headerSettings?.topbarStatus !== undefined
      ? headerSettings.topbarStatus
      : "Operating from Nigeria • Serving International Markets";
  const topbarCtaLabel =
    headerSettings?.topbarCtaLabel !== undefined
      ? headerSettings.topbarCtaLabel
      : "Client & Partner Desk";
  const navCtaLabel =
    headerSettings?.navCtaLabel || "Make an Enquiry";
  const showTopbar = Boolean(topbarTagline || topbarStatus || topbarCtaLabel);

  return (
    <header className="sticky top-0 z-50 border-b border-navy-800/15 bg-white/95 backdrop-blur-md">
      {/* Top Corporate Bar */}
      {showTopbar && (
        <div className="bg-navy-950 text-ivory-100 border-b border-gold-500/20">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
            <p className="font-medium tracking-wide text-gold-300">
              {topbarTagline}
            </p>
            <div className="hidden items-center gap-6 sm:flex text-ivory-100/80">
              {topbarStatus && <span>{topbarStatus}</span>}
              {topbarStatus && topbarCtaLabel && (
                <span className="h-3 w-px bg-gold-500/30" aria-hidden="true" />
              )}
              {topbarCtaLabel && (
                <Link
                  href="/contact"
                  className="font-medium text-gold-300 hover:text-white transition-colors"
                >
                  {topbarCtaLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Eliette Company Limited — Home"
          className="focus:outline-none"
        >
          <BrandLogo variant="light" />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex lg:items-center lg:gap-0.5 xl:gap-1.5"
        >
          {MAIN_NAVIGATION.map((item) => {
            if ("hasDropdown" in item && item.hasDropdown) {
              const active = isActive(item.href);
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDivisionsOpen(true)}
                  onMouseLeave={() => setDivisionsOpen(false)}
                >
                  <div className="flex items-center whitespace-nowrap">
                    <Link
                      href={item.href}
                      className={`whitespace-nowrap px-2 xl:px-2.5 py-2 text-xs xl:text-[13px] font-medium transition-colors ${
                        active
                          ? "text-navy-950 font-semibold border-b-2 border-gold-500"
                          : "text-slate-700 hover:text-navy-950"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={divisionsOpen}
                      aria-haspopup="true"
                      aria-label="Toggle Business Divisions submenu"
                      onClick={() => setDivisionsOpen((prev) => !prev)}
                      className="p-1 text-slate-600 hover:text-navy-950"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          divisionsOpen ? "rotate-180 text-gold-600" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {divisionsOpen && (
                    <div className="absolute left-0 top-full pt-2 w-96 z-50">
                      <div className="rounded-sm border border-navy-900/15 bg-white p-3 shadow-xl ring-1 ring-black/5">
                        <div className="mb-2 border-b border-ivory-100 px-3 pb-2 flex items-center justify-between">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-600">
                            Operating Divisions
                          </span>
                          <Link
                            href="/divisions"
                            className="text-xs font-medium text-navy-900 hover:text-gold-600 inline-flex items-center gap-1"
                          >
                            All Divisions
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        </div>
                        <div className="space-y-1">
                          {DIVISION_ROUTES.map((div) => (
                            <Link
                              key={div.slug}
                              href={div.href}
                              className={`flex items-start gap-3 rounded-sm p-2.5 transition-colors ${
                                pathname === div.href
                                  ? "bg-ivory-50 border-l-2 border-gold-500"
                                  : "hover:bg-ivory-50"
                              }`}
                            >
                              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-navy-950">
                                {divisionIcons[div.slug]}
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-navy-950">
                                  {div.name}
                                </p>
                                <p className="text-xs text-slate-600 line-clamp-1">
                                  {div.subtitle}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap px-2 xl:px-2.5 py-2 text-xs xl:text-[13px] font-medium transition-colors ${
                  active
                    ? "text-navy-950 font-semibold border-b-2 border-gold-500"
                    : "text-slate-700 hover:text-navy-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex lg:items-center lg:gap-3 shrink-0">
          <Link
            href="/contact"
            className="whitespace-nowrap inline-flex items-center gap-1.5 rounded-sm bg-navy-950 px-4 py-2.5 text-xs xl:text-[13px] font-semibold text-white shadow-sm border border-gold-500/40 hover:bg-navy-800 transition-colors"
          >
            <span>{navCtaLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-sm border border-navy-900/20 p-2.5 text-navy-950 hover:bg-ivory-50 lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-ivory-200 bg-white px-4 pb-6 pt-4 shadow-xl lg:hidden"
        >
          <div className="space-y-1">
            {MAIN_NAVIGATION.map((item) => (
              <React.Fragment key={item.href}>
                <Link
                  href={item.href}
                  className={`block rounded-sm px-3 py-2.5 text-base font-medium ${
                    isActive(item.href)
                      ? "bg-ivory-50 text-navy-950 font-semibold border-l-2 border-gold-500"
                      : "text-slate-700 hover:bg-ivory-50 hover:text-navy-950"
                  }`}
                >
                  {item.label}
                </Link>
                {"hasDropdown" in item && item.hasDropdown && (
                  <div className="ml-4 space-y-1 border-l border-gold-500/30 pl-3 py-1">
                    {DIVISION_ROUTES.map((div) => (
                      <Link
                        key={div.slug}
                        href={div.href}
                        className={`block rounded-sm px-3 py-2 text-sm ${
                          pathname === div.href
                            ? "font-semibold text-navy-950 bg-ivory-50"
                            : "text-slate-600 hover:text-navy-950"
                        }`}
                      >
                        {div.name}
                      </Link>
                    ))}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="mt-5 border-t border-ivory-200 pt-4">
            <Link
              href="/contact"
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-navy-950 px-5 py-3 text-sm font-semibold text-white border border-gold-500/40"
            >
              <span>Submit a Business Enquiry</span>
              <ArrowUpRight className="h-4 w-4 text-gold-400" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
