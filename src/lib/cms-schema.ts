export type CmsFieldType = "single" | "richtext" | "markdown" | "toggle";

export interface CmsFieldDefinition {
  key: string;
  tab: CmsTabId;
  group: string;
  label: string;
  defaultValue: string;
  type: CmsFieldType;
  rows?: number;
  defaultIsPlaceholder?: boolean;
  helperText?: string;
}

export type CmsTabId =
  | "about"
  | "home"
  | "global"
  | "divisions"
  | "projects"
  | "blog"
  | "careers"
  | "contact"
  | "legal";

export const CMS_TABS: { id: CmsTabId; label: string; description: string }[] = [
  {
    id: "about",
    label: "About Us (Profile & Governance)",
    description:
      "Corporate Profile & Governance hero, Who We Are narrative, Mission & Vision, 4 Institutional Value cards, and Executive Leadership & Directorate.",
  },
  {
    id: "home",
    label: "Home Page",
    description:
      "Scroll-scrubbed Mist Hero, Deep Navy Executive Hero, Operating Standard & 3 Ethos cards, Division grid headings, Projects preview, and Insights band.",
  },
  {
    id: "global",
    label: "Global Brand, Header & Footer",
    description:
      "Company registration, address, phone/WhatsApp, email, operating hours, top announcement bar, navigation CTA, and global footer copy.",
  },
  {
    id: "divisions",
    label: "Business Divisions (All 4)",
    description:
      "Divisions overview hero, shared landing page headings, and full editors for Automobile, Consultancy, Solar Energy, and Import & Export (images, pillars, services, 4-stage process, callouts).",
  },
  {
    id: "projects",
    label: "Projects & Case Studies",
    description:
      "Projects hub hero, case study section headings, and full editor to add, edit, upload images for, or remove project case studies.",
  },
  {
    id: "careers",
    label: "Careers & Open Roles",
    description:
      "Careers hero, 3 Workplace Culture Pillar cards, and full editor to create, edit, close, or delete job requisitions.",
  },
  {
    id: "contact",
    label: "Contact & Enquiry Desk",
    description:
      "Contact Us hero, Corporate Directory labels, Verified Lead Persistence box, and Enquiry Form headings & consent copy.",
  },
  {
    id: "blog",
    label: "Blog & Insights Page Copy",
    description:
      "Blog index hero, empty-state messages, and article template headings (individual articles are published in Blog & Publishing).",
  },
  {
    id: "legal",
    label: "Privacy Policy & Terms",
    description:
      "Full editable headers and formatted legal text for both the Privacy Policy and Terms & Conditions pages.",
  },
];

export interface DivisionHighlight {
  title: string;
  detail: string;
}

export interface DivisionCallout {
  visible: boolean;
  eyebrow: string;
  title: string;
  description: string;
}

export const DEFAULT_DIVISION_EXTRAS: Record<
  string,
  { highlights: DivisionHighlight[]; callout: DivisionCallout }
> = {
  automobile: {
    highlights: [
      {
        title: "Verified Provenance",
        detail:
          "Comprehensive chassis/VIN history checks and pre-shipment condition documentation before purchase commitment.",
      },
      {
        title: "Landed-Cost Clarity",
        detail:
          "Transparent itemization of acquisition price, marine freight, insurance, and statutory customs clearance.",
      },
      {
        title: "Individual & Fleet Scale",
        detail:
          "Tailored sourcing for private executive vehicles as well as multi-unit corporate and operational fleets.",
      },
      {
        title: "Bi-Directional Logistics",
        detail:
          "Structured capability covering both international vehicle importation and compliant regional/global exportation.",
      },
    ],
    callout: {
      visible: true,
      eyebrow: "Fleet & Bespoke Procurement Desk",
      title: "Specification-First Vehicle Acquisition",
      description:
        "We do not push mismatched inventory. Every automobile mandate begins with your exact technical, trim, durability, and budget parameters, matched against vetted international supply channels.",
    },
  },
  consultancy: {
    highlights: [
      {
        title: "Local & Global Context",
        detail:
          "Grounded understanding of Nigerian commercial realities paired with international governance expectations.",
      },
      {
        title: "Decision-Grade Analysis",
        detail:
          "Structured feasibility assessments, risk matrices, and practical operating models built for implementation.",
      },
      {
        title: "Operational Discipline",
        detail:
          "Internal controls, vendor governance, and process redesign that protect margins as enterprises scale.",
      },
      {
        title: "Cross-Border Readiness",
        detail:
          "Preparing domestic companies for international trade partnerships and guiding foreign entrants into Nigeria.",
      },
    ],
    callout: {
      visible: true,
      eyebrow: "Executive Advisory Practice",
      title: "Practical Strategy Anchored in Commercial Reality",
      description:
        "Our advisory engagements focus on measurable operational clarity—helping founders, boards, and international investors structure resilient enterprises.",
    },
  },
  "solar-energy": {
    highlights: [
      {
        title: "Engineering Load Audits",
        detail:
          "Every installation is sized from empirical load profiling rather than guesswork, protecting system lifespan.",
      },
      {
        title: "Hybrid LiFePO4 Storage",
        detail:
          "Intelligent inverter and lithium storage architectures engineered for seamless commercial and residential uptime.",
      },
      {
        title: "Safety & Protection",
        detail:
          "Properly rated DC/AC switchgear, surge protection, earthing, and clean architectural cable management.",
      },
      {
        title: "Distribution Roadmap",
        detail:
          "Building structured international supply pathways for future wholesale solar panel and component distribution.",
      },
    ],
    callout: {
      visible: true,
      eyebrow: "Strategic Supply Roadmap",
      title: "Future Wholesale Solar Panel & Component Distribution",
      description:
        "Alongside turnkey commercial and residential solar installations, Eliette Company Limited is actively developing direct manufacturer procurement corridors to serve installers, developers, and institutional buyers through future solar panel distribution. Prospective manufacturer partners and off-takers are invited to register interest via the enquiry desk below.",
    },
  },
  "import-export": {
    highlights: [
      {
        title: "Global Supplier Vetting",
        detail:
          "Structured due diligence on international manufacturers and wholesalers prior to commercial commitment.",
      },
      {
        title: "Specification Integrity",
        detail:
          "Clear technical schedules, quality grading, and pre-shipment inspection alignment.",
      },
      {
        title: "Incoterms & Compliance",
        detail:
          "Disciplined trade documentation, proforma structuring, and customs clearance coordination.",
      },
      {
        title: "Bi-Directional Trade",
        detail:
          "Supporting both international merchandise procurement into Nigeria and structured export facilitation abroad.",
      },
    ],
    callout: {
      visible: true,
      eyebrow: "Global Trade & Procurement Desk",
      title: "Connecting Nigerian Commerce with International Supply Chains",
      description:
        "Whether fulfilling recurring B2B general merchandise orders or executing specialized international procurement requisitions, our trade desk safeguards quality, documentation accuracy, and delivery predictability.",
    },
  },
};

export const DEFAULT_PRIVACY_POLICY_MARKDOWN = `## 1. Introduction & Data Controller

Eliette Company Limited ("Eliette", "we", "our", or "us") respects the privacy of clients, commercial counterparties, job applicants, and website visitors. This Privacy Policy describes how we collect, validate, store, and safeguard personal data in compliance with the **Nigeria Data Protection Act (NDPA)** and internationally recognized data protection principles (including GDPR standards where applicable to cross-border enquiries).

## 2. Information We Collect

We collect personal and commercial data strictly when necessary:

- **Enquiry & Mandate Data:** Full name, company or organization name, email address, telephone/WhatsApp number, country of operation, and division-specific commercial briefs submitted across our Automobile, Consultancy, Solar Energy, Import/Export, and General enquiry forms.
- **First-Party Operational Telemetry:** Non-invasive aggregate page-view events (page path, device category, and referring domain) used internally to improve website performance without third-party advertising trackers.
- **Administrative Security Logs:** Strictly for authorized staff accessing the Executive Portal, we maintain encrypted session cookies and audit logs recording administrative actions.

## 3. Lawful Basis & Purpose of Processing

Personal information is processed solely to evaluate and respond to your commercial enquiries, prepare requested quotations or advisory proposals, maintain internal CRM records, prevent automated spam or unauthorized access, and comply with statutory obligations.

## 4. Data Security, Storage & Retention

We apply technical and organizational safeguards including strict server-side input validation, role-based access controls (RBAC), cryptographic password hashing, HTTP security headers, and audit logging. We do not sell, rent, or trade client data to third parties. Enquiry records are retained only for the duration necessary to fulfill commercial follow-up and statutory record-keeping.

## 5. Your Data Protection Rights

Subject to applicable law, you have the right to request access to, rectification of, or deletion of personal data you have submitted to Eliette Company Limited, or to withdraw consent for future commercial follow-up.`;

export const DEFAULT_TERMS_MARKDOWN = `## 1. Acceptance of Terms

By accessing or using this corporate website operated by Eliette Company Limited, you agree to comply with and be bound by these Terms and Conditions. If you do not agree with any provision herein, please discontinue use of the website.

## 2. Non-Binding Commercial Information & Enquiries

Content published across our Automobile Services, Consultancy Services, Solar Energy Solutions, Import and Export, and Blog & Insights pages is provided for general corporate information only. Submission of an online enquiry form generates a reference tracking record for preliminary review and **does not constitute a binding commercial contract**, firm price quotation, or shipping commitment until a formal written agreement or proforma contract is executed by authorized officers of Eliette Company Limited.

## 3. Intellectual Property

All text, corporate branding, design elements, editorial articles, and software architecture on this website are the intellectual property of Eliette Company Limited or its licensors and may not be reproduced or misrepresented without prior written permission.

## 4. Acceptable Use & Security

Users must not submit fraudulent commercial enquiries, attempt unauthorized access to administrative routes, deploy automated scraping tools, or interfere with the security controls of this platform.

## 5. Limitation of Liability

To the maximum extent permitted by law, Eliette Company Limited shall not be liable for indirect, incidental, or consequential damages arising from reliance on general informational articles or temporary website unavailability.

## 6. Governing Law & Jurisdiction

These Terms and Conditions are governed by and construed in accordance with the laws of the **Federal Republic of Nigeria**, without prejudice to mutually agreed international arbitration or Incoterms provisions stipulated in individual cross-border commercial contracts.`;

export const CMS_FIELDS: CmsFieldDefinition[] = [
  // ==================== TAB: GLOBAL BRAND, HEADER & FOOTER ====================
  {
    key: "corporate.rc_number",
    tab: "global",
    group: "Corporate Identity & Directory",
    label: "CAC Registration Number (RC)",
    defaultValue: "RC 1493666",
    type: "single",
  },
  {
    key: "corporate.registered_address",
    tab: "global",
    group: "Corporate Identity & Directory",
    label: "Registered Head Office Address",
    defaultValue:
      "Flat 11, Ayodele Ogunlolu Street. NUJ Phase 1, Arepo - Ogun State.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "corporate.primary_email",
    tab: "global",
    group: "Corporate Identity & Directory",
    label: "Official Corporate Email",
    defaultValue: "eliette.limited@gmail.com",
    type: "single",
  },
  {
    key: "corporate.primary_phone",
    tab: "global",
    group: "Corporate Identity & Directory",
    label: "Official Corporate Telephone & WhatsApp",
    defaultValue: "+2349057996556",
    type: "single",
  },
  {
    key: "corporate.operating_hours",
    tab: "global",
    group: "Corporate Identity & Directory",
    label: "Business Operating Hours",
    defaultValue: "Monday – Friday: 08:30 – 17:30 WAT (West Africa Time)",
    type: "richtext",
    rows: 2,
  },
  {
    key: "chrome.topbar_tagline",
    tab: "global",
    group: "Header & Navigation Bar",
    label: "Top Announcement Bar — Left Tagline",
    defaultValue: "Quality, Comfort, Integrity Every Time.",
    type: "single",
  },
  {
    key: "chrome.topbar_status",
    tab: "global",
    group: "Header & Navigation Bar",
    label: "Top Announcement Bar — Right Market Status",
    defaultValue: "Operating from Nigeria • Serving International Markets",
    type: "single",
  },
  {
    key: "chrome.topbar_cta_label",
    tab: "global",
    group: "Header & Navigation Bar",
    label: "Top Announcement Bar — Desk Link Label",
    defaultValue: "Client & Partner Desk",
    type: "single",
  },
  {
    key: "chrome.nav_cta_label",
    tab: "global",
    group: "Header & Navigation Bar",
    label: "Main Header Button Label",
    defaultValue: "Make an Enquiry",
    type: "single",
  },
  {
    key: "chrome.footer_cta_eyebrow",
    tab: "global",
    group: "Global Footer",
    label: "Footer Upper CTA Band — Eyebrow",
    defaultValue: "International Commercial Desk",
    type: "single",
  },
  {
    key: "chrome.footer_cta_heading",
    tab: "global",
    group: "Global Footer",
    label: "Footer Upper CTA Band — Main Heading",
    defaultValue:
      "Ready to initiate a sourcing, advisory, solar, or trade mandate?",
    type: "richtext",
    rows: 2,
  },
  {
    key: "chrome.footer_cta_primary",
    tab: "global",
    group: "Global Footer",
    label: "Footer Upper CTA — Primary Button Label",
    defaultValue: "Submit Formal Enquiry",
    type: "single",
  },
  {
    key: "chrome.footer_cta_secondary",
    tab: "global",
    group: "Global Footer",
    label: "Footer Upper CTA — Secondary Button Label",
    defaultValue: "Explore Business Divisions",
    type: "single",
  },
  {
    key: "chrome.footer_brand_summary",
    tab: "global",
    group: "Global Footer",
    label: "Footer Column 1 — Brand Positioning Summary",
    defaultValue:
      "An international trading, technology, automobile, and business-consultancy enterprise operating from Nigeria with structured capabilities built for regional and global commercial markets.",
    type: "richtext",
    rows: 3,
  },

  // ==================== TAB: ABOUT US (CORPORATE PROFILE & GOVERNANCE) ====================
  {
    key: "about.hero_eyebrow",
    tab: "about",
    group: "01 • Hero Banner (Corporate Profile & Governance)",
    label: "Hero Eyebrow Label",
    defaultValue: "Corporate Profile & Governance",
    type: "single",
  },
  {
    key: "about.hero_title",
    tab: "about",
    group: "01 • Hero Banner (Corporate Profile & Governance)",
    label: "Hero Main Heading",
    defaultValue: "Nigerian Foundations. International Commercial Standards.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "about.hero_subtitle",
    tab: "about",
    group: "01 • Hero Banner (Corporate Profile & Governance)",
    label: "Hero Introductory Paragraph",
    defaultValue:
      "Eliette Company Limited is a multi-divisional enterprise operating across automobile sourcing, strategic business consultancy, advanced solar energy infrastructure, and international trade & procurement.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "about.who_eyebrow",
    tab: "about",
    group: "02 • Who We Are & Statutory Disclosure",
    label: "Section Eyebrow",
    defaultValue: "Who We Are",
    type: "single",
  },
  {
    key: "about.who_title",
    tab: "about",
    group: "02 • Who We Are & Statutory Disclosure",
    label: "Section Main Heading",
    defaultValue: "Purpose-Built for High-Trust Commercial Execution",
    type: "richtext",
    rows: 2,
  },
  {
    key: "about.who_body",
    tab: "about",
    group: "02 • Who We Are & Statutory Disclosure",
    label: "Corporate Positioning Narrative",
    defaultValue:
      'Operating from Nigeria with clear ambitions to serve regional and international markets, Eliette Company Limited was structured to bridge a critical gap in cross-border and domestic commerce: the need for a disciplined, transparent, and technologically competent corporate partner.\n\nGuided by our enduring mandate—**"Quality, Comfort, Integrity Every Time."**—we bring structured documentation, thorough technical due diligence, and executive accountability to every division in our portfolio.',
    type: "markdown",
    rows: 5,
  },
  {
    key: "about.registry_visible",
    tab: "about",
    group: "02 • Who We Are & Statutory Disclosure",
    label: "Display Corporate Registry & Statutory Disclosure Box",
    defaultValue: "VISIBLE",
    type: "toggle",
  },
  {
    key: "about.registry_title",
    tab: "about",
    group: "02 • Who We Are & Statutory Disclosure",
    label: "Statutory Disclosure Box Heading",
    defaultValue: "Corporate Registry & Statutory Disclosure",
    type: "single",
  },
  {
    key: "about.registry_entity_name",
    tab: "about",
    group: "02 • Who We Are & Statutory Disclosure",
    label: "Legal Entity Display Name",
    defaultValue: "Eliette Company Limited",
    type: "single",
  },
  {
    key: "about.registry_jurisdiction",
    tab: "about",
    group: "02 • Who We Are & Statutory Disclosure",
    label: "Jurisdiction of Operation",
    defaultValue:
      "Federal Republic of Nigeria (Serving Domestic & International Markets)",
    type: "richtext",
    rows: 2,
  },
  {
    key: "about.mission_eyebrow",
    tab: "about",
    group: "03 • Mission & Vision Cards",
    label: "Mission Card Eyebrow",
    defaultValue: "Our Mission",
    type: "single",
  },
  {
    key: "about.mission_statement",
    tab: "about",
    group: "03 • Mission & Vision Cards",
    label: "Corporate Mission Statement",
    defaultValue:
      "To deliver dependable international trading, advanced solar energy, automobile sourcing, and executive business advisory solutions anchored on uncompromising quality, client comfort, and commercial integrity.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "about.vision_eyebrow",
    tab: "about",
    group: "03 • Mission & Vision Cards",
    label: "Vision Card Eyebrow",
    defaultValue: "Our Vision",
    type: "single",
  },
  {
    key: "about.vision_statement",
    tab: "about",
    group: "03 • Mission & Vision Cards",
    label: "Corporate Vision Statement",
    defaultValue:
      "To stand as a trusted African corporate enterprise recognized across international markets for disciplined execution, technological competence, and enduring commercial partnerships.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "about.values_visible",
    tab: "about",
    group: "04 • Institutional Principles (4 Core Value Cards)",
    label: "Display Institutional Principles / Core Values Section",
    defaultValue: "VISIBLE",
    type: "toggle",
  },
  {
    key: "about.values_eyebrow",
    tab: "about",
    group: "04 • Institutional Principles (4 Core Value Cards)",
    label: "Values Section Eyebrow",
    defaultValue: "Institutional Principles",
    type: "single",
  },
  {
    key: "about.values_title",
    tab: "about",
    group: "04 • Institutional Principles (4 Core Value Cards)",
    label: "Values Section Heading",
    defaultValue: "The Values Governing Every Engagement",
    type: "richtext",
    rows: 2,
  },
  {
    key: "about.value1_title",
    tab: "about",
    group: "04 • Institutional Principles (4 Core Value Cards)",
    label: "Value Card 1 — Title",
    defaultValue: "Technical Quality",
    type: "single",
  },
  {
    key: "about.value1_body",
    tab: "about",
    group: "04 • Institutional Principles (4 Core Value Cards)",
    label: "Value Card 1 — Description",
    defaultValue:
      "We verify specifications, asset provenance, and engineering tolerances rather than relying on assumptions.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "about.value2_title",
    tab: "about",
    group: "04 • Institutional Principles (4 Core Value Cards)",
    label: "Value Card 2 — Title",
    defaultValue: "Client Comfort",
    type: "single",
  },
  {
    key: "about.value2_body",
    tab: "about",
    group: "04 • Institutional Principles (4 Core Value Cards)",
    label: "Value Card 2 — Description",
    defaultValue:
      "Clear communication, structured timelines, and responsive support give clients confidence from enquiry to delivery.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "about.value3_title",
    tab: "about",
    group: "04 • Institutional Principles (4 Core Value Cards)",
    label: "Value Card 3 — Title",
    defaultValue: "Ethical Integrity",
    type: "single",
  },
  {
    key: "about.value3_body",
    tab: "about",
    group: "04 • Institutional Principles (4 Core Value Cards)",
    label: "Value Card 3 — Description",
    defaultValue:
      "Zero fabricated representations, transparent commercial terms, and strict adherence to statutory compliance.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "about.value4_title",
    tab: "about",
    group: "04 • Institutional Principles (4 Core Value Cards)",
    label: "Value Card 4 — Title",
    defaultValue: "Global Outlook",
    type: "single",
  },
  {
    key: "about.value4_body",
    tab: "about",
    group: "04 • Institutional Principles (4 Core Value Cards)",
    label: "Value Card 4 — Description",
    defaultValue:
      "Processes, documentation, and partner standards aligned with international trade and advisory expectations.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "about.leadership_eyebrow",
    tab: "about",
    group: "05 • Executive Leadership Heading & Bottom CTAs",
    label: "Leadership Section Eyebrow",
    defaultValue: "Governance & Leadership",
    type: "single",
  },
  {
    key: "about.leadership_heading",
    tab: "about",
    group: "05 • Executive Leadership Heading & Bottom CTAs",
    label: "Leadership Section Main Heading",
    defaultValue: "Executive Leadership & Directorate",
    type: "single",
  },
  {
    key: "about.cta_primary_label",
    tab: "about",
    group: "05 • Executive Leadership Heading & Bottom CTAs",
    label: "Bottom Primary Button Label",
    defaultValue: "Review Our Four Business Divisions",
    type: "single",
  },
  {
    key: "about.cta_secondary_label",
    tab: "about",
    group: "05 • Executive Leadership Heading & Bottom CTAs",
    label: "Bottom Secondary Button Label",
    defaultValue: "Contact Corporate Desk",
    type: "single",
  },

  // ==================== TAB: HOME PAGE ====================
  {
    key: "home.scroll_hero_visible",
    tab: "home",
    group: "01 • Scroll-Scrubbed Mist Hero (Top)",
    label: "Display Top Scroll-Scrubbed Mist Hero",
    defaultValue: "VISIBLE",
    type: "toggle",
  },
  {
    key: "home.scroll_kicker",
    tab: "home",
    group: "01 • Scroll-Scrubbed Mist Hero (Top)",
    label: "Mist Hero Kicker Chip",
    defaultValue: "Strategy for African SMEs",
    type: "single",
  },
  {
    key: "home.scroll_b1_title",
    tab: "home",
    group: "01 • Scroll-Scrubbed Mist Hero (Top)",
    label: "Scroll Band 1 — Headline",
    defaultValue: "Big decisions feel foggy.",
    type: "single",
  },
  {
    key: "home.scroll_b1_sub",
    tab: "home",
    group: "01 • Scroll-Scrubbed Mist Hero (Top)",
    label: "Scroll Band 1 — Subtitle",
    defaultValue:
      "Rising costs. A naira that will not sit still. Too many paths and no clear answer.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "home.scroll_b2_title",
    tab: "home",
    group: "01 • Scroll-Scrubbed Mist Hero (Top)",
    label: "Scroll Band 2 — Headline",
    defaultValue: "We clear the way.",
    type: "single",
  },
  {
    key: "home.scroll_b2_sub",
    tab: "home",
    group: "01 • Scroll-Scrubbed Mist Hero (Top)",
    label: "Scroll Band 2 — Subtitle",
    defaultValue:
      "Calm, expert guidance through the choices that shape your business.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "home.scroll_b3_title",
    tab: "home",
    group: "01 • Scroll-Scrubbed Mist Hero (Top)",
    label: "Scroll Band 3 & Mobile — Final Headline",
    defaultValue: "One clear path to a stronger bottom line.",
    type: "single",
  },
  {
    key: "home.scroll_b3_sub",
    tab: "home",
    group: "01 • Scroll-Scrubbed Mist Hero (Top)",
    label: "Scroll Band 3 — Desktop Subtitle",
    defaultValue:
      "Lower costs, healthier margins, and room to grow across Africa.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "home.scroll_mobile_sub",
    tab: "home",
    group: "01 • Scroll-Scrubbed Mist Hero (Top)",
    label: "Mist Hero — Mobile & Tablet Subtitle",
    defaultValue:
      "Eliette helps small and medium businesses across Africa cut costs, protect margins, and make big decisions with calm, expert guidance.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "home.scroll_cta1",
    tab: "home",
    group: "01 • Scroll-Scrubbed Mist Hero (Top)",
    label: "Mist Hero — Primary Button Label",
    defaultValue: "Book a free consultation",
    type: "single",
  },
  {
    key: "home.scroll_cta2",
    tab: "home",
    group: "01 • Scroll-Scrubbed Mist Hero (Top)",
    label: "Mist Hero — Secondary Button Label",
    defaultValue: "Explore our divisions",
    type: "single",
  },
  {
    key: "home.hero_badge",
    tab: "home",
    group: "02 • Deep Navy Executive Hero",
    label: "Executive Hero Top Badge",
    defaultValue: "Eliette Company Limited • Nigeria & International",
    type: "single",
  },
  {
    key: "home.hero_title",
    tab: "home",
    group: "02 • Deep Navy Executive Hero",
    label: "Executive Hero Main Headline (White Text)",
    defaultValue: "Quality, Comfort, Integrity",
    type: "single",
  },
  {
    key: "home.hero_title_gold",
    tab: "home",
    group: "02 • Deep Navy Executive Hero",
    label: "Executive Hero Headline Accent (Metallic Gold Text)",
    defaultValue: "Every Time.",
    type: "single",
  },
  {
    key: "home.hero_subtitle",
    tab: "home",
    group: "02 • Deep Navy Executive Hero",
    label: "Executive Hero Lead Paragraph",
    defaultValue:
      "An international trading, clean energy technology, automobile sourcing, and executive business-consultancy enterprise operating from Nigeria—structured to serve discerning domestic clients and global commercial counterparties.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "home.hero_cta1",
    tab: "home",
    group: "02 • Deep Navy Executive Hero",
    label: "Executive Hero — Primary CTA Label",
    defaultValue: "Explore Business Divisions",
    type: "single",
  },
  {
    key: "home.hero_cta2",
    tab: "home",
    group: "02 • Deep Navy Executive Hero",
    label: "Executive Hero — Secondary CTA Label",
    defaultValue: "Initiate a Business Mandate",
    type: "single",
  },
  {
    key: "home.hero_panel_eyebrow",
    tab: "home",
    group: "02 • Deep Navy Executive Hero",
    label: "Right Divisions Panel — Eyebrow",
    defaultValue: "Multi-Divisional Operating Structure",
    type: "single",
  },
  {
    key: "home.hero_panel_title",
    tab: "home",
    group: "02 • Deep Navy Executive Hero",
    label: "Right Divisions Panel — Heading",
    defaultValue: "Four Integrated Commercial Pillars",
    type: "single",
  },
  {
    key: "home.ethos_visible",
    tab: "home",
    group: "03 • Our Operating Standard & 3 Ethos Cards",
    label: "Display Operating Standard Section",
    defaultValue: "VISIBLE",
    type: "toggle",
  },
  {
    key: "home.ethos_eyebrow",
    tab: "home",
    group: "03 • Our Operating Standard & 3 Ethos Cards",
    label: "Operating Standard — Eyebrow",
    defaultValue: "Our Operating Standard",
    type: "single",
  },
  {
    key: "home.ethos_title",
    tab: "home",
    group: "03 • Our Operating Standard & 3 Ethos Cards",
    label: "Operating Standard — Main Heading",
    defaultValue:
      "Built on Governance, Technical Competence, and Verifiable Trust",
    type: "richtext",
    rows: 2,
  },
  {
    key: "home.ethos_subtitle",
    tab: "home",
    group: "03 • Our Operating Standard & 3 Ethos Cards",
    label: "Operating Standard — Lead Paragraph",
    defaultValue:
      "Whether sourcing cross-border vehicle assets, engineering hybrid solar power infrastructure, advising executive boards, or executing international procurement, Eliette Company Limited applies uniform commercial discipline to every mandate.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "home.ethos1_title",
    tab: "home",
    group: "03 • Our Operating Standard & 3 Ethos Cards",
    label: "Ethos Card 1 — Title",
    defaultValue: "Uncompromising Quality",
    type: "single",
  },
  {
    key: "home.ethos1_body",
    tab: "home",
    group: "03 • Our Operating Standard & 3 Ethos Cards",
    label: "Ethos Card 1 — Description",
    defaultValue:
      "Rigorous supplier qualification, documented pre-shipment verification, and engineered system specifications across every product and advisory deliverable.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "home.ethos2_title",
    tab: "home",
    group: "03 • Our Operating Standard & 3 Ethos Cards",
    label: "Ethos Card 2 — Title",
    defaultValue: "Executive Comfort",
    type: "single",
  },
  {
    key: "home.ethos2_body",
    tab: "home",
    group: "03 • Our Operating Standard & 3 Ethos Cards",
    label: "Ethos Card 2 — Description",
    defaultValue:
      "Seamless end-to-end project coordination that removes logistical friction, opaque pricing, and operational stress for private and institutional clients.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "home.ethos3_title",
    tab: "home",
    group: "03 • Our Operating Standard & 3 Ethos Cards",
    label: "Ethos Card 3 — Title",
    defaultValue: "Commercial Integrity",
    type: "single",
  },
  {
    key: "home.ethos3_body",
    tab: "home",
    group: "03 • Our Operating Standard & 3 Ethos Cards",
    label: "Ethos Card 3 — Description",
    defaultValue:
      "Transparent documentation, honest timelines, regulatory compliance, and faithful stewardship of client capital across local and international transactions.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "home.sectors_eyebrow",
    tab: "home",
    group: "04 • Divisions, Projects & Insights Section Headers",
    label: "Core Sectors Grid — Eyebrow",
    defaultValue: "Core Sectors",
    type: "single",
  },
  {
    key: "home.sectors_title",
    tab: "home",
    group: "04 • Divisions, Projects & Insights Section Headers",
    label: "Core Sectors Grid — Heading",
    defaultValue: "Dedicated Capabilities Across Four Strategic Industries",
    type: "richtext",
    rows: 2,
  },
  {
    key: "home.sectors_link",
    tab: "home",
    group: "04 • Divisions, Projects & Insights Section Headers",
    label: "Core Sectors Grid — Right Link Label",
    defaultValue: "View Comparative Division Overview",
    type: "single",
  },
  {
    key: "home.projects_visible",
    tab: "home",
    group: "04 • Divisions, Projects & Insights Section Headers",
    label: "Display Projects & Case Study Preview Band on Home Page",
    defaultValue: "VISIBLE",
    type: "toggle",
  },
  {
    key: "home.projects_eyebrow",
    tab: "home",
    group: "04 • Divisions, Projects & Insights Section Headers",
    label: "Projects Preview Band — Eyebrow",
    defaultValue: "Mandate Documentation",
    type: "single",
  },
  {
    key: "home.projects_title",
    tab: "home",
    group: "04 • Divisions, Projects & Insights Section Headers",
    label: "Projects Preview Band — Heading",
    defaultValue: "Projects & Case Study Architecture",
    type: "single",
  },
  {
    key: "home.projects_subtitle",
    tab: "home",
    group: "04 • Divisions, Projects & Insights Section Headers",
    label: "Projects Preview Band — Intro Paragraph",
    defaultValue:
      "In adherence to corporate integrity standards, Eliette Company Limited publishes only verified client case studies. Below are our structured division engagement frameworks awaiting formal client publication releases.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "home.projects_cta",
    tab: "home",
    group: "04 • Divisions, Projects & Insights Section Headers",
    label: "Projects Preview Band — Button Label",
    defaultValue: "View Portfolio Hub",
    type: "single",
  },
  {
    key: "home.blog_visible",
    tab: "home",
    group: "04 • Divisions, Projects & Insights Section Headers",
    label: "Display Latest Corporate Insights Band on Home Page",
    defaultValue: "VISIBLE",
    type: "toggle",
  },
  {
    key: "home.blog_eyebrow",
    tab: "home",
    group: "04 • Divisions, Projects & Insights Section Headers",
    label: "Insights Band — Eyebrow",
    defaultValue: "Knowledge & Perspectives",
    type: "single",
  },
  {
    key: "home.blog_title",
    tab: "home",
    group: "04 • Divisions, Projects & Insights Section Headers",
    label: "Insights Band — Heading",
    defaultValue: "Latest Corporate Insights",
    type: "single",
  },
  {
    key: "home.blog_link",
    tab: "home",
    group: "04 • Divisions, Projects & Insights Section Headers",
    label: "Insights Band — Right Link Label",
    defaultValue: "Browse All Insights",
    type: "single",
  },

  // ==================== TAB: BUSINESS DIVISIONS ====================
  {
    key: "divisions.hero_eyebrow",
    tab: "divisions",
    group: "01 • Divisions Overview Page (/divisions) Hero",
    label: "Overview Hero Eyebrow",
    defaultValue: "Enterprise Architecture",
    type: "single",
  },
  {
    key: "divisions.hero_title",
    tab: "divisions",
    group: "01 • Divisions Overview Page (/divisions) Hero",
    label: "Overview Hero Main Heading",
    defaultValue: "Our Business Divisions",
    type: "single",
  },
  {
    key: "divisions.hero_subtitle",
    tab: "divisions",
    group: "01 • Divisions Overview Page (/divisions) Hero",
    label: "Overview Hero Introductory Paragraph",
    defaultValue:
      "Eliette Company Limited operates four specialized commercial divisions unified by centralized corporate governance, disciplined due diligence, and international execution standards.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "divisions.page_eyebrow",
    tab: "divisions",
    group: "02 • Shared Division Landing Page Labels",
    label: "Division Page Hero Eyebrow",
    defaultValue: "Eliette Operating Division",
    type: "single",
  },
  {
    key: "divisions.mandate_eyebrow",
    tab: "divisions",
    group: "02 • Shared Division Landing Page Labels",
    label: "Division Mandate Section — Eyebrow",
    defaultValue: "Division Mandate",
    type: "single",
  },
  {
    key: "divisions.mandate_title",
    tab: "divisions",
    group: "02 • Shared Division Landing Page Labels",
    label: "Division Mandate Section — Main Heading",
    defaultValue:
      "Structured Execution Built for Domestic & International Clients",
    type: "richtext",
    rows: 2,
  },
  {
    key: "divisions.mandate_compliance_note",
    tab: "divisions",
    group: "02 • Shared Division Landing Page Labels",
    label: "Division Mandate Section — Compliance Assurance Note",
    defaultValue:
      "Every engagement is scoped transparently in writing with clear commercial terms, technical specifications, and compliance accountability.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "divisions.services_eyebrow",
    tab: "divisions",
    group: "02 • Shared Division Landing Page Labels",
    label: "Core Capabilities Section — Eyebrow",
    defaultValue: "Core Capabilities",
    type: "single",
  },
  {
    key: "divisions.services_title",
    tab: "divisions",
    group: "02 • Shared Division Landing Page Labels",
    label: "Core Capabilities Section — Heading",
    defaultValue: "Specialized Services & Deliverables",
    type: "single",
  },
  {
    key: "divisions.process_eyebrow",
    tab: "divisions",
    group: "02 • Shared Division Landing Page Labels",
    label: "Execution Protocol Section — Eyebrow",
    defaultValue: "Engagement Governance",
    type: "single",
  },
  {
    key: "divisions.process_title",
    tab: "divisions",
    group: "02 • Shared Division Landing Page Labels",
    label: "Execution Protocol Section — Heading",
    defaultValue: "Our Four-Stage Execution Protocol",
    type: "single",
  },
  {
    key: "divisions.projects_eyebrow",
    tab: "divisions",
    group: "02 • Shared Division Landing Page Labels",
    label: "Related Case Studies Section — Eyebrow",
    defaultValue: "Portfolio Documentation",
    type: "single",
  },
  {
    key: "divisions.projects_title",
    tab: "divisions",
    group: "02 • Shared Division Landing Page Labels",
    label: "Related Case Studies Section — Heading",
    defaultValue: "Division Case Study Frameworks",
    type: "single",
  },

  // ==================== TAB: PROJECTS & CASE STUDIES ====================
  {
    key: "projects.hero_eyebrow",
    tab: "projects",
    group: "01 • Projects Hub (/projects) & Case Study Labels",
    label: "Projects Hero Eyebrow",
    defaultValue: "Mandate Portfolio & Documentation",
    type: "single",
  },
  {
    key: "projects.hero_title",
    tab: "projects",
    group: "01 • Projects Hub (/projects) & Case Study Labels",
    label: "Projects Hero Heading",
    defaultValue: "Projects & Case Studies",
    type: "single",
  },
  {
    key: "projects.hero_subtitle",
    tab: "projects",
    group: "01 • Projects Hub (/projects) & Case Study Labels",
    label: "Projects Hero Introductory Paragraph",
    defaultValue:
      "A transparent repository of our engagement methodology across operating divisions. In strict compliance with our corporate integrity policy, template records are clearly badged until verified client engagements receive formal publication sign-off.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "projects.placeholder_banner_title",
    tab: "projects",
    group: "01 • Projects Hub (/projects) & Case Study Labels",
    label: "Case Study Placeholder Banner — Title",
    defaultValue: "Unfabricated Case Study Framework",
    type: "single",
  },
  {
    key: "projects.placeholder_banner_detail",
    tab: "projects",
    group: "01 • Projects Hub (/projects) & Case Study Labels",
    label: "Case Study Placeholder Banner — Explanation",
    defaultValue:
      "Per Eliette Company Limited's strict corporate governance policy, no unverified customer names, engagement metrics, or outcomes are invented. Authorized administrators can replace this template with verified engagement records via the Admin Portal.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "projects.label_challenge",
    tab: "projects",
    group: "01 • Projects Hub (/projects) & Case Study Labels",
    label: "Case Study Section 01 Label",
    defaultValue: "01 • Mandate Context & Challenge",
    type: "single",
  },
  {
    key: "projects.label_solution",
    tab: "projects",
    group: "01 • Projects Hub (/projects) & Case Study Labels",
    label: "Case Study Section 02 Label",
    defaultValue: "02 • Execution Methodology & Solution",
    type: "single",
  },
  {
    key: "projects.label_outcome",
    tab: "projects",
    group: "01 • Projects Hub (/projects) & Case Study Labels",
    label: "Case Study Section 03 Label",
    defaultValue: "03 • Deliverables & Verified Outcome",
    type: "single",
  },
  {
    key: "projects.cta_title",
    tab: "projects",
    group: "01 • Projects Hub (/projects) & Case Study Labels",
    label: "Case Study Bottom CTA — Heading",
    defaultValue: "Discuss a Similar Commercial Mandate",
    type: "single",
  },
  {
    key: "projects.cta_subtitle",
    tab: "projects",
    group: "01 • Projects Hub (/projects) & Case Study Labels",
    label: "Case Study Bottom CTA — Subtitle",
    defaultValue:
      "Connect directly with our division specialists through our structured intake desk.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "projects.cta_button",
    tab: "projects",
    group: "01 • Projects Hub (/projects) & Case Study Labels",
    label: "Case Study Bottom CTA — Button Label",
    defaultValue: "Initiate Division Enquiry",
    type: "single",
  },

  // ==================== TAB: CAREERS & OPEN ROLES ====================
  {
    key: "careers.hero_eyebrow",
    tab: "careers",
    group: "01 • Careers Hero Banner",
    label: "Careers Hero Eyebrow",
    defaultValue: "Human Capital & Excellence",
    type: "single",
  },
  {
    key: "careers.hero_title",
    tab: "careers",
    group: "01 • Careers Hero Banner",
    label: "Careers Hero Main Heading",
    defaultValue: "Careers at Eliette Company Limited",
    type: "single",
  },
  {
    key: "careers.hero_subtitle",
    tab: "careers",
    group: "01 • Careers Hero Banner",
    label: "Careers Hero Lead Paragraph",
    defaultValue:
      "We value analytical rigor, operational discipline, ethical integrity, and an international mindset across our trading, automobile, solar engineering, and consultancy teams.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "careers.pillars_visible",
    tab: "careers",
    group: "02 • Workplace Culture Pillars (3 Cards)",
    label: "Display Workplace Culture Pillars Section",
    defaultValue: "VISIBLE",
    type: "toggle",
  },
  {
    key: "careers.pillar1_title",
    tab: "careers",
    group: "02 • Workplace Culture Pillars (3 Cards)",
    label: "Culture Pillar 1 — Title",
    defaultValue: "High-Standard Execution",
    type: "single",
  },
  {
    key: "careers.pillar1_body",
    tab: "careers",
    group: "02 • Workplace Culture Pillars (3 Cards)",
    label: "Culture Pillar 1 — Description",
    defaultValue:
      "Work alongside professionals committed to international documentation, technical precision, and client trust.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "careers.pillar2_title",
    tab: "careers",
    group: "02 • Workplace Culture Pillars (3 Cards)",
    label: "Culture Pillar 2 — Title",
    defaultValue: "Multi-Sector Exposure",
    type: "single",
  },
  {
    key: "careers.pillar2_body",
    tab: "careers",
    group: "02 • Workplace Culture Pillars (3 Cards)",
    label: "Culture Pillar 2 — Description",
    defaultValue:
      "Contribute to cross-functional initiatives spanning clean energy, mobility, cross-border trade, and executive advisory.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "careers.pillar3_title",
    tab: "careers",
    group: "02 • Workplace Culture Pillars (3 Cards)",
    label: "Culture Pillar 3 — Title",
    defaultValue: "Merit & Equal Opportunity",
    type: "single",
  },
  {
    key: "careers.pillar3_body",
    tab: "careers",
    group: "02 • Workplace Culture Pillars (3 Cards)",
    label: "Culture Pillar 3 — Description",
    defaultValue:
      "Hiring and advancement decisions are governed strictly by competence, integrity, and measurable contribution.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "careers.roles_eyebrow",
    tab: "careers",
    group: "03 • Role Listings & Detail CTA",
    label: "Open Roles Section — Eyebrow",
    defaultValue: "Requisitions & Talent Pool",
    type: "single",
  },
  {
    key: "careers.roles_title",
    tab: "careers",
    group: "03 • Role Listings & Detail CTA",
    label: "Open Roles Section — Heading",
    defaultValue: "Open Roles & Talent Pool Specifications",
    type: "single",
  },
  {
    key: "careers.detail_cta_title",
    tab: "careers",
    group: "03 • Role Listings & Detail CTA",
    label: "Role Detail Bottom CTA — Heading",
    defaultValue: "Register Expression of Interest",
    type: "single",
  },
  {
    key: "careers.detail_cta_subtitle",
    tab: "careers",
    group: "03 • Role Listings & Detail CTA",
    label: "Role Detail Bottom CTA — Subtitle",
    defaultValue:
      "Submit your professional summary via our General Business Desk.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "careers.detail_cta_button",
    tab: "careers",
    group: "03 • Role Listings & Detail CTA",
    label: "Role Detail Bottom CTA — Button Label",
    defaultValue: "Submit Interest",
    type: "single",
  },

  // ==================== TAB: CONTACT & ENQUIRY DESK ====================
  {
    key: "contact.hero_eyebrow",
    tab: "contact",
    group: "01 • Contact Page Hero & Sidebar",
    label: "Contact Hero Eyebrow",
    defaultValue: "Client & Counterparty Intake Desk",
    type: "single",
  },
  {
    key: "contact.hero_title",
    tab: "contact",
    group: "01 • Contact Page Hero & Sidebar",
    label: "Contact Hero Main Heading",
    defaultValue: "Contact Eliette Company Limited",
    type: "single",
  },
  {
    key: "contact.hero_subtitle",
    tab: "contact",
    group: "01 • Contact Page Hero & Sidebar",
    label: "Contact Hero Lead Paragraph",
    defaultValue:
      "Select the relevant commercial division below to submit a structured enquiry, or reach our corporate desk for partnership and institutional correspondence.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "contact.dir_eyebrow",
    tab: "contact",
    group: "01 • Contact Page Hero & Sidebar",
    label: "Directory Card — Eyebrow",
    defaultValue: "Corporate Directory",
    type: "single",
  },
  {
    key: "contact.dir_title",
    tab: "contact",
    group: "01 • Contact Page Hero & Sidebar",
    label: "Directory Card — Heading",
    defaultValue: "Direct Correspondence",
    type: "single",
  },
  {
    key: "contact.security_visible",
    tab: "contact",
    group: "01 • Contact Page Hero & Sidebar",
    label: "Display Verified Lead Persistence Assurance Box",
    defaultValue: "VISIBLE",
    type: "toggle",
  },
  {
    key: "contact.security_title",
    tab: "contact",
    group: "01 • Contact Page Hero & Sidebar",
    label: "Assurance Box — Title",
    defaultValue: "Verified Lead Persistence",
    type: "single",
  },
  {
    key: "contact.security_body",
    tab: "contact",
    group: "01 • Contact Page Hero & Sidebar",
    label: "Assurance Box — Description",
    defaultValue:
      "Every enquiry submitted via this portal is validated, stored in our corporate database, assigned a unique tracking code, and routed directly to our Executive Admin Portal for follow-up.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "contact.form_eyebrow",
    tab: "contact",
    group: "02 • Enquiry Form Headers",
    label: "Enquiry Form — Eyebrow",
    defaultValue: "Structured Commercial Intake",
    type: "single",
  },
  {
    key: "contact.form_title",
    tab: "contact",
    group: "02 • Enquiry Form Headers",
    label: "Enquiry Form — Main Heading",
    defaultValue: "Submit a Commercial or Advisory Enquiry",
    type: "single",
  },
  {
    key: "contact.form_subtitle",
    tab: "contact",
    group: "02 • Enquiry Form Headers",
    label: "Enquiry Form — Subheading",
    defaultValue:
      "Choose any of our five dedicated intake desks below to display fields tailored to your specific mandate.",
    type: "richtext",
    rows: 2,
  },

  // ==================== TAB: BLOG & INSIGHTS PAGE COPY ====================
  {
    key: "blog.hero_eyebrow",
    tab: "blog",
    group: "01 • Blog Index & Article Chrome",
    label: "Blog Hero Eyebrow",
    defaultValue: "Editorial & Industry Intelligence",
    type: "single",
  },
  {
    key: "blog.hero_title",
    tab: "blog",
    group: "01 • Blog Index & Article Chrome",
    label: "Blog Hero Main Heading",
    defaultValue: "Blog & Insights",
    type: "single",
  },
  {
    key: "blog.hero_subtitle",
    tab: "blog",
    group: "01 • Blog Index & Article Chrome",
    label: "Blog Hero Lead Paragraph",
    defaultValue:
      "Practical analysis and technical guidance across international procurement, clean solar infrastructure, vehicle fleet sourcing, and corporate strategy.",
    type: "richtext",
    rows: 3,
  },
  {
    key: "blog.empty_title",
    tab: "blog",
    group: "01 • Blog Index & Article Chrome",
    label: "No Matching Articles — Heading",
    defaultValue: "No matching articles found",
    type: "single",
  },
  {
    key: "blog.empty_body",
    tab: "blog",
    group: "01 • Blog Index & Article Chrome",
    label: "No Matching Articles — Message",
    defaultValue:
      "No published insights matched your current search or category filter. Try broadening your keywords or viewing all categories.",
    type: "richtext",
    rows: 2,
  },
  {
    key: "blog.author_box_eyebrow",
    tab: "blog",
    group: "01 • Blog Index & Article Chrome",
    label: "Article Footer — Author Card Eyebrow",
    defaultValue: "Published By",
    type: "single",
  },
  {
    key: "blog.author_cta_label",
    tab: "blog",
    group: "01 • Blog Index & Article Chrome",
    label: "Article Footer — Consult Button Label",
    defaultValue: "Consult Our Desk",
    type: "single",
  },
  {
    key: "blog.related_title",
    tab: "blog",
    group: "01 • Blog Index & Article Chrome",
    label: "Article Footer — Related Insights Heading",
    defaultValue: "Related Insights",
    type: "single",
  },

  // ==================== TAB: PRIVACY POLICY & TERMS ====================
  {
    key: "legal.privacy_eyebrow",
    tab: "legal",
    group: "01 • Privacy Policy (/privacy-policy)",
    label: "Privacy Policy — Hero Eyebrow",
    defaultValue: "Data Protection & Governance",
    type: "single",
  },
  {
    key: "legal.privacy_title",
    tab: "legal",
    group: "01 • Privacy Policy (/privacy-policy)",
    label: "Privacy Policy — Main Heading",
    defaultValue: "Privacy Policy",
    type: "single",
  },
  {
    key: "legal.privacy_subtitle",
    tab: "legal",
    group: "01 • Privacy Policy (/privacy-policy)",
    label: "Privacy Policy — Effective Date Line",
    defaultValue: "Effective Date: December 2026 • Eliette Company Limited",
    type: "single",
  },
  {
    key: "legal.privacy_body",
    tab: "legal",
    group: "01 • Privacy Policy (/privacy-policy)",
    label: "Privacy Policy — Full Document Body",
    defaultValue: DEFAULT_PRIVACY_POLICY_MARKDOWN,
    type: "markdown",
    rows: 14,
  },
  {
    key: "legal.privacy_contact_heading",
    tab: "legal",
    group: "01 • Privacy Policy (/privacy-policy)",
    label: "Privacy Policy — Contact Box Heading",
    defaultValue: "6. Data Protection Correspondence",
    type: "single",
  },
  {
    key: "legal.terms_eyebrow",
    tab: "legal",
    group: "02 • Terms and Conditions (/terms-and-conditions)",
    label: "Terms & Conditions — Hero Eyebrow",
    defaultValue: "Legal & Commercial Governance",
    type: "single",
  },
  {
    key: "legal.terms_title",
    tab: "legal",
    group: "02 • Terms and Conditions (/terms-and-conditions)",
    label: "Terms & Conditions — Main Heading",
    defaultValue: "Terms and Conditions",
    type: "single",
  },
  {
    key: "legal.terms_subtitle",
    tab: "legal",
    group: "02 • Terms and Conditions (/terms-and-conditions)",
    label: "Terms & Conditions — Last Updated Line",
    defaultValue: "Last Updated: December 2026 • Eliette Company Limited",
    type: "single",
  },
  {
    key: "legal.terms_body",
    tab: "legal",
    group: "02 • Terms and Conditions (/terms-and-conditions)",
    label: "Terms & Conditions — Full Document Body",
    defaultValue: DEFAULT_TERMS_MARKDOWN,
    type: "markdown",
    rows: 14,
  },
];

export const CMS_DEFAULTS_MAP: Record<string, CmsFieldDefinition> =
  Object.fromEntries(CMS_FIELDS.map((f) => [f.key, f]));

export type SiteSettingsLike = Record<
  string,
  { value: string; isPlaceholder?: boolean } | undefined
>;

/**
 * Reads a CMS key from `settings`. If the key exists in the database, returns its exact value
 * (allowing admins to intentionally blank out optional headings/subtitles). Falls back to
 * the master registry default only when the key has never been saved yet.
 */
export function cmsText(settings: SiteSettingsLike, key: string): string {
  const entry = settings[key];
  if (entry !== undefined) {
    return entry.value;
  }
  return CMS_DEFAULTS_MAP[key]?.defaultValue ?? "";
}

export function cmsVisible(settings: SiteSettingsLike, key: string): boolean {
  return cmsText(settings, key) !== "HIDDEN";
}

export function parseDivisionExtras(
  settings: SiteSettingsLike,
  slug: string
): { highlights: DivisionHighlight[]; callout: DivisionCallout } {
  const fallback = DEFAULT_DIVISION_EXTRAS[slug] || {
    highlights: [],
    callout: { visible: false, eyebrow: "", title: "", description: "" },
  };

  let highlights = fallback.highlights;
  const rawHighlights = settings[`div.${slug}.highlights_json`]?.value;
  if (rawHighlights) {
    try {
      const parsed = JSON.parse(rawHighlights);
      if (Array.isArray(parsed)) {
        highlights = parsed
          .filter((h) => h && typeof h === "object")
          .map((h) => ({
            title: typeof h.title === "string" ? h.title.trim() : "",
            detail: typeof h.detail === "string" ? h.detail.trim() : "",
          }))
          .filter((h) => h.title || h.detail);
      }
    } catch {
      // keep fallback
    }
  }

  let callout = fallback.callout;
  const rawCallout = settings[`div.${slug}.callout_json`]?.value;
  if (rawCallout) {
    try {
      const parsed = JSON.parse(rawCallout);
      if (parsed && typeof parsed === "object") {
        callout = {
          visible: parsed.visible !== false,
          eyebrow: typeof parsed.eyebrow === "string" ? parsed.eyebrow : "",
          title: typeof parsed.title === "string" ? parsed.title : "",
          description:
            typeof parsed.description === "string" ? parsed.description : "",
        };
      }
    } catch {
      // keep fallback
    }
  }

  return { highlights, callout };
}
