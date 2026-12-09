import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import { getSiteSettingsMap } from "@/lib/queries";
import { COMPANY_NAME, COMPANY_TAGLINE } from "@/lib/constants";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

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
  try {
    const settings = await getSiteSettingsMap();
    contactSettings = {
      registeredAddress:
        settings["corporate.registered_address"]?.value ||
        "Flat 11, Ayodele Ogunlolu Street. NUJ Phase 1, Arepo - Ogun State.",
      primaryEmail:
        settings["corporate.primary_email"]?.value ||
        "eliette.limited@gmail.com",
      primaryPhone:
        settings["corporate.primary_phone"]?.value || "+2349057996556",
      rcNumber: settings["corporate.rc_number"]?.value || "RC 1493666",
      isPlaceholder:
        settings["corporate.primary_email"]?.isPlaceholder ?? false,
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
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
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
        <SiteHeader />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <SiteFooter contactSettings={contactSettings} />
      </body>
    </html>
  );
}
