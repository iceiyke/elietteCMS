export const COMPANY_NAME = "Eliette Company Limited";
export const COMPANY_TAGLINE = "Quality, Comfort, Integrity Every Time.";

export const DIVISION_ROUTES = [
  {
    slug: "automobile",
    name: "Automobile Services",
    shortName: "Automobile",
    href: "/divisions/automobile",
    enquiryType: "AUTOMOBILE" as const,
    subtitle: "Vehicle Importation, Exportation & Bespoke Fleet Sourcing",
  },
  {
    slug: "consultancy",
    name: "Consultancy Services",
    shortName: "Consultancy",
    href: "/divisions/consultancy",
    enquiryType: "CONSULTANCY" as const,
    subtitle: "Business Strategy, Advisory & Market-Entry Governance",
  },
  {
    slug: "solar-energy",
    name: "Solar Energy Solutions",
    shortName: "Solar Energy",
    href: "/divisions/solar-energy",
    enquiryType: "SOLAR" as const,
    subtitle: "Advanced Solar Installations, Hybrid Storage & Panel Distribution Roadmap",
  },
  {
    slug: "import-export",
    name: "Import and Export",
    shortName: "Import & Export",
    href: "/divisions/import-export",
    enquiryType: "IMPORT_EXPORT" as const,
    subtitle: "General Merchandise, International Trade & Strategic Procurement",
  },
] as const;

export const MAIN_NAVIGATION = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Business Divisions", href: "/divisions", hasDropdown: true },
  { label: "Projects & Case Studies", href: "/projects" },
  { label: "Blog & Insights", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const ENQUIRY_TYPES = [
  "AUTOMOBILE",
  "CONSULTANCY",
  "SOLAR",
  "IMPORT_EXPORT",
  "GENERAL",
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export const ADMIN_ROLES = [
  "SUPER_ADMIN",
  "SALES_MANAGER",
  "CONTENT_EDITOR",
  "ANALYST",
] as const;

export type AdminRole = (typeof ADMIN_ROLES)[number];
