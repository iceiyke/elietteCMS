import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import { getSiteSettingsMap } from "@/lib/queries";
import { COMPANY_NAME, COMPANY_TAGLINE } from "@/lib/constants";
import { cmsText } from "@/lib/cms-schema";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${COMPANY_NAME} | ${COMPANY_TAGLINE}`,
    template: `%s | ${COMPANY_NAME}`,
  },
  description:
    "Eliette Company Limited is an international trading, technology, automobile sourcing, solar energy, and business-consultancy company operating from Nigeria to serve global markets.",
  keywords: [
    "Eliette Company Limited",
    "Nigeria international trade",
    "automobile importation exportation Nigeria",
    "business consultancy Nigeria",
    "commercial solar energy solutions Nigeria",
    "international procurement general merchandise",
  ],
  openGraph: {
    type: "website",
    siteName: COMPANY_NAME,
    title: `${COMPANY_NAME} — ${COMPANY_TAGLINE}`,
    description:
      "International trading, advanced solar energy, automobile sourcing, and executive business advisory operating from Nigeria with global standards.",
    locale: "en_NG",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let contactSettings = undefined;
  let headerSettings = undefined;
  try {
    const settings = await getSiteSettingsMap();
    headerSettings = {
      topbarTagline: cmsText(settings, "chrome.topbar_tagline"),
      topbarStatus: cmsText(settings, "chrome.topbar_status"),
      topbarCtaLabel: cmsText(settings, "chrome.topbar_cta_label"),
      navCtaLabel: cmsText(settings, "chrome.nav_cta_label"),
    };
    contactSettings = {
      registeredAddress:
        cmsText(settings, "corporate.registered_address") ||
        "Flat 11, Ayodele Ogunlolu Street. NUJ Phase 1, Arepo - Ogun State.",
      primaryEmail:
        cmsText(settings, "corporate.primary_email") ||
        "eliette.limited@gmail.com",
      primaryPhone:
        cmsText(settings, "corporate.primary_phone") || "+2349057996556",
      rcNumber: cmsText(settings, "corporate.rc_number") || "RC 1493666",
      isPlaceholder:
        settings["corporate.primary_email"]?.isPlaceholder ?? false,
      footerCtaEyebrow: cmsText(settings, "chrome.footer_cta_eyebrow"),
      footerCtaHeading: cmsText(settings, "chrome.footer_cta_heading"),
      footerCtaPrimary: cmsText(settings, "chrome.footer_cta_primary"),
      footerCtaSecondary: cmsText(settings, "chrome.footer_cta_secondary"),
      footerBrandSummary: cmsText(settings, "chrome.footer_brand_summary"),
    };
  } catch {
    // Fallback gracefully during static error views
  }

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_NAME,
    slogan: COMPANY_TAGLINE,
    url: siteUrl,
    email: contactSettings?.primaryEmail || "eliette.limited@gmail.com",
    telephone: contactSettings?.primaryPhone || "+2349057996556",
    description:
      "International trading, solar energy technology, automobile sourcing, and business consultancy enterprise operating from Nigeria.",
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-navy-950 antialiased selection:bg-gold-500 selection:text-navy-950">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-gold-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-950"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />

        <PageViewTracker />
        <SiteHeader headerSettings={headerSettings} />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <SiteFooter contactSettings={contactSettings} />
      </body>
    </html>
  );
}
