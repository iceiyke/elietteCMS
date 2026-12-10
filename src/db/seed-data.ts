import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { count, eq } from "drizzle-orm";
import { db } from "./index";
import {
  DEFAULT_LEADERSHIP_NOTICE,
  DEFAULT_LEADERSHIP_PROFILES,
} from "@/lib/leadership";
import { CMS_FIELDS } from "@/lib/cms-schema";
import {
  businessDivisions,
  siteContent,
  blogCategories,
  blogPosts,
  projects,
  jobs,
  users,
} from "./schema";

export async function seedDatabaseIfEmpty(): Promise<void> {
  const now = new Date().toISOString();

  // 1. Business Divisions
  const [{ value: divisionCount }] = await db
    .select({ value: count() })
    .from(businessDivisions);

  if (divisionCount === 0) {
    await db.insert(businessDivisions).values([
      {
        id: "div-automobile",
        slug: "automobile",
        name: "Automobile Services",
        tagline: "Precision Vehicle Importation, Exportation & Bespoke Sourcing",
        summary:
          "Structured cross-border vehicle procurement, pre-shipment quality verification, export coordination, and corporate fleet sourcing tailored to discerning private and institutional clients.",
        overview:
          "Eliette Company Limited provides end-to-end automobile sourcing, importation, and exportation solutions connecting Nigerian buyers and international counterparties with verified global vehicle supply channels. Every mandate is governed by transparent specification matching, documented condition reporting, and disciplined customs and logistics coordination.",
        heroImage:
          "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=80",
        servicesJson: JSON.stringify([
          {
            title: "Bespoke Vehicle Sourcing",
            description:
              "Targeted acquisition of passenger vehicles, executive sedans, SUVs, and commercial utility vehicles matched to exact client trim, powertrain, and budget specifications.",
          },
          {
            title: "Automobile Importation",
            description:
              "Structured sourcing from international automotive markets with documented vehicle history checks, pre-shipment inspection coordination, marine freight, and port clearance.",
          },
          {
            title: "Automobile Exportation & Re-Export",
            description:
              "Compliant regional and international vehicle export logistics, documentation preparation, and cross-border transit management.",
          },
          {
            title: "Corporate & Institutional Fleet Procurement",
            description:
              "Multi-unit vehicle acquisition strategies designed for corporate operations, project mobility, and executive transport mandates.",
          },
        ]),
        processJson: JSON.stringify([
          {
            step: "01",
            title: "Mandate & Specification Brief",
            description:
              "Define vehicle class, target markets, condition requirements, quantity, delivery destination, and commercial budget.",
          },
          {
            step: "02",
            title: "Market Sourcing & Verification",
            description:
              "Shortlist verified inventory options accompanied by technical inspection records, provenance checks, and landed-cost estimates.",
          },
          {
            step: "03",
            title: "Acquisition & International Freight",
            description:
              "Execute secure procurement, export documentation, marine insurance arrangement, and scheduled shipping.",
          },
          {
            step: "04",
            title: "Customs Clearance & Handover",
            description:
              "Coordinate port clearance compliance, final post-arrival inspection, and documented client delivery.",
          },
        ]),
        sortOrder: 1,
        isActive: true,
        updatedAt: now,
      },
      {
        id: "div-consultancy",
        slug: "consultancy",
        name: "Consultancy Services",
        tagline: "Strategic Business Advisory, Governance & Cross-Border Growth",
        summary:
          "Practical executive advisory supporting market entry, commercial structuring, operational resilience, and cross-border trade readiness for growing enterprises and international partners.",
        overview:
          "Our Consultancy Division partners with business owners, executive teams, and international investors navigating complex commercial decisions across Nigeria and global markets. We combine analytical rigor, local market intelligence, and international governance standards to structure sustainable growth.",
        heroImage:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
        servicesJson: JSON.stringify([
          {
            title: "Corporate Strategy & Business Structuring",
            description:
              "Commercial model refinement, multi-division operating frameworks, feasibility assessments, and growth roadmaps.",
          },
          {
            title: "Market Entry & International Expansion Advisory",
            description:
              "Structured guidance for international firms evaluating Nigerian operations and domestic enterprises preparing for cross-border trade.",
          },
          {
            title: "Operational Process & Procurement Governance",
            description:
              "Internal control design, vendor qualification workflows, cost optimization, and supply-chain accountability.",
          },
          {
            title: "Commercial Due Diligence & Partnership Readiness",
            description:
              "Objective market research, counterparty risk evaluation, and documentation preparation for strategic alliances.",
          },
        ]),
        processJson: JSON.stringify([
          {
            step: "01",
            title: "Diagnostic & Discovery",
            description:
              "Structured executive briefing to clarify commercial objectives, operational bottlenecks, and regulatory context.",
          },
          {
            step: "02",
            title: "Research & Strategic Modelling",
            description:
              "Evidence-based analysis of market dynamics, financial assumptions, risk vectors, and execution pathways.",
          },
          {
            step: "03",
            title: "Actionable Advisory Blueprint",
            description:
              "Delivery of clear governance recommendations, decision matrices, and phased implementation milestones.",
          },
          {
            step: "04",
            title: "Execution Support & Review",
            description:
              "Ongoing advisory accompaniment to monitor milestones, adapt to market shifts, and embed operational discipline.",
          },
        ]),
        sortOrder: 2,
        isActive: true,
        updatedAt: now,
      },
      {
        id: "div-solar",
        slug: "solar-energy",
        name: "Solar Energy Solutions",
        tagline: "Advanced Solar Technology, Hybrid Installations & Future Panel Distribution",
        summary:
          "Engineered solar photovoltaic installations, intelligent battery energy storage systems, and a strategic roadmap toward wholesale solar panel and component distribution.",
        overview:
          "Energy reliability is foundational to modern commerce and comfortable living. Eliette Company Limited designs and deploys dependable solar power and hybrid storage architectures for residential estates, commercial offices, and industrial facilities—while building supply-chain foundations for future large-scale solar panel distribution.",
        heroImage:
          "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80",
        servicesJson: JSON.stringify([
          {
            title: "Commercial & Residential Solar Installations",
            description:
              "Custom-sized rooftop and ground-mount photovoltaic arrays engineered for high solar yield, structural safety, and clean architectural integration.",
          },
          {
            title: "Hybrid Inverter & Battery Storage Systems",
            description:
              "Seamless lithium-iron-phosphate (LiFePO4) storage and smart hybrid inverter architectures reducing diesel generator dependency.",
          },
          {
            title: "Energy Load Audits & System Engineering",
            description:
              "Detailed consumption profiling, autonomy calculation, shading analysis, and return-on-investment modelling prior to installation.",
          },
          {
            title: "Future Solar Panel & Equipment Distribution",
            description:
              "Strategic trade development program establishing direct manufacturer procurement channels for future wholesale solar panel distribution.",
          },
        ]),
        processJson: JSON.stringify([
          {
            step: "01",
            title: "Load Audit & Site Assessment",
            description:
              "Evaluate electrical load profiles, peak demand, roof/site geometry, and desired backup autonomy hours.",
          },
          {
            step: "02",
            title: "Engineering & System Specification",
            description:
              "Select PV module capacity, inverter topology, battery bank sizing, and electrical protection architecture.",
          },
          {
            step: "03",
            title: "Precision Installation & Commissioning",
            description:
              "Deploy certified electrical Balance-of-System components, clean cabling, earthing protection, and performance testing.",
          },
          {
            step: "04",
            title: "Monitoring & Lifecycle Support",
            description:
              "Client handover, system telemetry orientation, and preventive maintenance scheduling.",
          },
        ]),
        sortOrder: 3,
        isActive: true,
        updatedAt: now,
      },
      {
        id: "div-trade",
        slug: "import-export",
        name: "Import and Export",
        tagline: "General Merchandise, International Trade & Strategic Procurement",
        summary:
          "Cross-border procurement, general merchandise trading, supplier verification, and disciplined import/export coordination connecting Nigeria with global supply chains.",
        overview:
          "Our General Merchandise, International Trade & Procurement Division executes structured sourcing and cross-border trade mandates. Whether procuring international industrial and commercial goods for domestic enterprise use or facilitating compliant export flows from Nigeria, we prioritize specification integrity, transparent commercial terms, and reliable logistics.",
        heroImage:
          "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1600&q=80",
        servicesJson: JSON.stringify([
          {
            title: "International Procurement & Global Sourcing",
            description:
              "Identification, vetting, and commercial negotiation with international manufacturers and wholesale suppliers across key global trade hubs.",
          },
          {
            title: "General Merchandise Trading",
            description:
              "Structured supply of quality commercial goods, equipment, building materials, and consumer merchandise tailored to B2B demand.",
          },
          {
            title: "Export Facilitation from Nigeria",
            description:
              "Structured aggregation, quality verification, packaging compliance, and export documentation for international buyers.",
          },
          {
            title: "Supply-Chain & Documentation Coordination",
            description:
              "Alignment of proforma invoicing, Incoterms, pre-shipment quality inspection, freight forwarding partners, and regulatory compliance.",
          },
        ]),
        processJson: JSON.stringify([
          {
            step: "01",
            title: "Procurement / Trade Requisition",
            description:
              "Capture product specifications, volume requirements, quality standards, origin/destination, and target delivery window.",
          },
          {
            step: "02",
            title: "Supplier Qualification & Quotation",
            description:
              "Source competitive offers from vetted counterparties with transparent Incoterms and logistics schedules.",
          },
          {
            step: "03",
            title: "Quality Assurance & Shipment",
            description:
              "Coordinate pre-shipment inspection, export/import regulatory documentation, and multimodal freight tracking.",
          },
          {
            step: "04",
            title: "Delivery & Commercial Settlement",
            description:
              "Oversee destination clearance handoff, goods verification, and long-term repeat supply planning.",
          },
        ]),
        sortOrder: 4,
        isActive: true,
        updatedAt: now,
      },
    ]);
  }

  // 2. Site Content & Corporate Placeholders
  const [{ value: contentCount }] = await db
    .select({ value: count() })
    .from(siteContent);

  if (contentCount === 0) {
    await db.insert(siteContent).values([
      {
        key: "corporate.rc_number",
        section: "Corporate Identity",
        label: "CAC Registration Number (RC)",
        value: "RC 1493666",
        isPlaceholder: false,
        updatedAt: now,
      },
      {
        key: "corporate.registered_address",
        section: "Contact & Office",
        label: "Registered Head Office Address",
        value:
          "Flat 11, Ayodele Ogunlolu Street. NUJ Phase 1, Arepo - Ogun State.",
        isPlaceholder: false,
        updatedAt: now,
      },
      {
        key: "corporate.primary_email",
        section: "Contact & Office",
        label: "Official Corporate Email",
        value: "eliette.limited@gmail.com",
        isPlaceholder: false,
        updatedAt: now,
      },
      {
        key: "corporate.primary_phone",
        section: "Contact & Office",
        label: "Official Corporate Telephone & WhatsApp",
        value: "+2349057996556",
        isPlaceholder: false,
        updatedAt: now,
      },
      {
        key: "corporate.operating_hours",
        section: "Contact & Office",
        label: "Business Operating Hours",
        value: "Monday – Friday: 08:30 – 17:30 WAT (West Africa Time)",
        isPlaceholder: false,
        updatedAt: now,
      },
      {
        key: "about.mission_statement",
        section: "About Us",
        label: "Corporate Mission Statement",
        value:
          "To deliver dependable international trading, advanced solar energy, automobile sourcing, and executive business advisory solutions anchored on uncompromising quality, client comfort, and commercial integrity.",
        isPlaceholder: false,
        updatedAt: now,
      },
      {
        key: "about.vision_statement",
        section: "About Us",
        label: "Corporate Vision Statement",
        value:
          "To stand as a trusted African corporate enterprise recognized across international markets for disciplined execution, technological competence, and enduring commercial partnerships.",
        isPlaceholder: false,
        updatedAt: now,
      },
      {
        key: "about.leadership_visibility",
        section: "About Us",
        label: "Executive Leadership Section Visibility",
        value: "VISIBLE",
        isPlaceholder: false,
        updatedAt: now,
      },
      {
        key: "about.leadership_notice",
        section: "About Us",
        label: "Executive Leadership Intro Text",
        value: DEFAULT_LEADERSHIP_NOTICE,
        isPlaceholder: true,
        updatedAt: now,
      },
      {
        key: "about.leadership_profiles",
        section: "About Us",
        label: "Executive Leadership & Directorate Profiles",
        value: JSON.stringify(DEFAULT_LEADERSHIP_PROFILES),
        isPlaceholder: true,
        updatedAt: now,
      },
    ]);
  } else {
    const existingEmail = await db.query.siteContent.findFirst({
      where: eq(siteContent.key, "corporate.primary_email"),
    });
    if (existingEmail && existingEmail.value.startsWith("[Placeholder:")) {
      await db
        .update(siteContent)
        .set({
          value: "eliette.limited@gmail.com",
          isPlaceholder: false,
          updatedAt: now,
        })
        .where(eq(siteContent.key, "corporate.primary_email"));
    }

    await db
      .insert(siteContent)
      .values([
        {
          key: "about.leadership_visibility",
          section: "About Us",
          label: "Executive Leadership Section Visibility",
          value: "VISIBLE",
          isPlaceholder: false,
          updatedAt: now,
        },
        {
          key: "about.leadership_profiles",
          section: "About Us",
          label: "Executive Leadership & Directorate Profiles",
          value: JSON.stringify(DEFAULT_LEADERSHIP_PROFILES),
          isPlaceholder: true,
          updatedAt: now,
        },
      ])
      .onConflictDoNothing();
  }

  // Backfill any newly added dynamic CMS keys without overwriting existing customized entries
  const cmsSeedRows = CMS_FIELDS.map((field) => ({
    key: field.key,
    section: field.group,
    label: field.label,
    value: field.defaultValue,
    isPlaceholder: Boolean(field.defaultIsPlaceholder),
    updatedAt: now,
  }));

  // Insert in safe chunks of 25 for SQLite/LibSQL parameter limits
  for (let i = 0; i < cmsSeedRows.length; i += 25) {
    await db
      .insert(siteContent)
      .values(cmsSeedRows.slice(i, i + 25))
      .onConflictDoNothing();
  }

  // 3. Blog Categories & Editorial Articles
  const [{ value: catCount }] = await db
    .select({ value: count() })
    .from(blogCategories);

  if (catCount === 0) {
    await db.insert(blogCategories).values([
      {
        id: "cat-auto",
        slug: "automobile-mobility",
        name: "Automobile & Mobility",
        description:
          "Insights on cross-border vehicle procurement, fleet governance, and international automotive logistics.",
      },
      {
        id: "cat-advisory",
        slug: "business-strategy",
        name: "Business Strategy & Advisory",
        description:
          "Executive perspectives on corporate governance, market entry, and operational excellence across African and international markets.",
      },
      {
        id: "cat-solar",
        slug: "solar-clean-energy",
        name: "Solar & Clean Energy",
        description:
          "Technical briefings on commercial solar photovoltaics, hybrid battery storage, and sustainable energy infrastructure.",
      },
      {
        id: "cat-trade",
        slug: "international-trade",
        name: "International Trade & Procurement",
        description:
          "Practical frameworks for international sourcing, Incoterms risk allocation, and cross-border supply-chain resilience.",
      },
    ]);
  }

  const [{ value: postCount }] = await db
    .select({ value: count() })
    .from(blogPosts);

  if (postCount === 0) {
    await db.insert(blogPosts).values([
      {
        id: "post-1",
        slug: "structured-framework-cross-border-vehicle-sourcing",
        title: "A Structured Framework for Cross-Border Vehicle Sourcing and Fleet Procurement",
        excerpt:
          "How disciplined pre-shipment verification, total-landed-cost modelling, and documentation compliance protect private and corporate automobile buyers.",
        contentMarkdown: `## Why Structure Matters in Cross-Border Vehicle Acquisition

Acquiring vehicles across international borders involves significantly more than selecting a make and model. For both executive buyers and corporate fleet managers, unverified sourcing channels often introduce hidden mechanical liabilities, title discrepancies, and unpredictable port demurrage expenses.

### 1. Specification Discipline Before Market Search
Every successful procurement mandate starts with an unambiguous technical brief: powertrain suitability for local fuel and road profiles, tropicalized cooling specifications, serviceability of electronic modules, and clear condition thresholds.

### 2. Independent Provenance & Technical Verification
Before capital is committed to international sellers, buyers should insist on verifiable chassis/VIN history records alongside physical or third-party pre-shipment condition documentation. Transparent reporting aligns expectations before marine transit begins.

### 3. Total Landed-Cost Transparency
A credible sourcing structure models the complete commercial lifecycle:
- Ex-works or FOB acquisition price
- Inland drayage and export terminal handling
- Marine freight and comprehensive transit insurance
- Destination customs duties, levies, and statutory port clearance

### Conclusion
By treating vehicle importation and exportation as a governed supply-chain discipline rather than an informal transaction, enterprises and private clients achieve predictable budgets, superior asset longevity, and complete peace of mind.`,
        coverImageUrl:
          "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1400&q=80",
        categoryId: "cat-auto",
        authorDisplayName: "Eliette Editorial Desk",
        authorRole: "Automobile & Mobility Practice",
        isPlaceholder: false,
        status: "PUBLISHED",
        seoTitle: "Structured Cross-Border Vehicle Sourcing Framework | Eliette Company Limited",
        seoDescription:
          "Learn how pre-shipment verification, VIN provenance checks, and landed-cost modelling safeguard international automobile sourcing mandates.",
        readingTimeMins: 4,
        publishedAt: "2026-11-18T09:00:00.000Z",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "post-2",
        slug: "designing-hybrid-solar-architectures-commercial-continuity",
        title: "Designing Hybrid Solar & Battery Architectures for Commercial Continuity",
        excerpt:
          "Key engineering considerations when transitioning commercial offices and residential estates from diesel-dependent power to intelligent hybrid solar infrastructure.",
        contentMarkdown: `## Moving Beyond Reactive Backup Power

Rising fuel operating costs and power quality fluctuations have transformed solar photovoltaics from an environmental supplement into a core balance-sheet priority for Nigerian businesses and residential estates.

### Load Profiling Comes Before Equipment Selection
Installing solar panels without granular load auditing leads to undersized battery banks or premature inverter overload. An engineering-led audit separates **critical base loads** (IT servers, security, lighting, refrigeration) from **high-surge discretionary loads** (HVAC chillers, industrial pumps).

### The Role of Modern LiFePO4 Storage
Modern Lithium-Iron-Phosphate (LiFePO4) battery architectures offer deep depth-of-discharge, high cycle life, and integrated Battery Management Systems (BMS) that communicate directly with hybrid inverters to optimize charging curves between solar arrays, utility supply, and backup generators.

### Preparing for Scalable Solar Supply Chains
As commercial adoption accelerates, reliable component provenance—tier-rated PV modules, properly rated DC protection switchgear, and surge arrestors—determines whether an installation performs reliably over decades.`,
        coverImageUrl:
          "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=80",
        categoryId: "cat-solar",
        authorDisplayName: "Eliette Editorial Desk",
        authorRole: "Solar Technology & Infrastructure Desk",
        isPlaceholder: false,
        status: "PUBLISHED",
        seoTitle: "Hybrid Solar & Battery Storage for Commercial Continuity | Eliette",
        seoDescription:
          "Engineering guidelines for load auditing, LiFePO4 battery sizing, and hybrid solar installations for commercial and residential operations.",
        readingTimeMins: 4,
        publishedAt: "2026-11-24T10:30:00.000Z",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "post-3",
        slug: "governance-principles-international-procurement-trade",
        title: "Governance Principles for Resilient International Procurement and Merchandise Trade",
        excerpt:
          "Mitigating counterparty, specification, and logistics risk in cross-border procurement through clear Incoterms alignment and supplier qualification.",
        contentMarkdown: `## Building Trust Across International Supply Corridors

International trade rewards precision. When procuring general merchandise or industrial inputs across continents, minor ambiguities in product grading, packaging tolerances, or shipping terms can erode commercial margins.

### Supplier Due Diligence & Specification Schedules
Effective procurement teams translate buyer requirements into objective technical schedules—defining material grades, compliance standards, packaging durability for maritime humidity, and inspection checkpoints prior to container sealing.

### Aligning Incoterms With Operational Capability
Selecting between **EXW**, **FOB**, **CIF**, or **DAP** should reflect which party holds stronger freight leverage, insurance coverage, and terminal visibility at origin and destination ports.

### Integrated Advisory & Trade Execution
Combining strategic business advisory with hands-on procurement governance enables growing organizations to scale international trade volumes without sacrificing capital discipline.`,
        coverImageUrl:
          "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1400&q=80",
        categoryId: "cat-trade",
        authorDisplayName: "Eliette Editorial Desk",
        authorRole: "International Trade & Procurement Practice",
        isPlaceholder: false,
        status: "PUBLISHED",
        seoTitle: "Governance Principles in International Procurement & Trade | Eliette",
        seoDescription:
          "How supplier due diligence, Incoterms alignment, and pre-shipment verification strengthen international trade and procurement mandates.",
        readingTimeMins: 3,
        publishedAt: "2026-12-01T08:45:00.000Z",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "post-4",
        slug: "strategic-readiness-nigerian-enterprises-global-markets",
        title: "Strategic Readiness: Positioning Nigerian Enterprises for International Markets",
        excerpt:
          "How corporate governance, operational documentation, and service reliability unlock cross-border credibility for ambitious African businesses.",
        contentMarkdown: `## Competing on International Standards

International counterparties evaluate prospective commercial partners long before the first contract is signed. Corporate transparency, responsiveness, documented quality assurance, and contractual clarity serve as primary signals of institutional reliability.

### Core Pillars of International Commercial Readiness
1. **Governance & Compliance Clarity:** Clear corporate structure, ethical procurement standards, and transparent regulatory posture.
2. **Operational Consistency:** Standard operating procedures that deliver predictable outcomes regardless of transaction size.
3. **Digital & Communication Competence:** Structured client intake, traceable enquiry handling, and timely reporting across time zones.

At Eliette Company Limited, our advisory framework helps organizations build internal operating systems worthy of global partnerships.`,
        coverImageUrl:
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80",
        categoryId: "cat-advisory",
        authorDisplayName: "Eliette Editorial Desk",
        authorRole: "Business Consultancy & Advisory Practice",
        isPlaceholder: false,
        status: "PUBLISHED",
        seoTitle: "Positioning Nigerian Enterprises for International Markets | Eliette",
        seoDescription:
          "Advisory insights on corporate governance, operational discipline, and international market readiness for growing enterprises.",
        readingTimeMins: 3,
        publishedAt: "2026-12-04T11:15:00.000Z",
        createdAt: now,
        updatedAt: now,
      },
    ]);
  }

  // 4. Projects & Case Studies (Explicitly Marked as Placeholders per Integrity Rules)
  const [{ value: projectCount }] = await db
    .select({ value: count() })
    .from(projects);

  if (projectCount === 0) {
    await db.insert(projects).values([
      {
        id: "proj-auto-template",
        slug: "corporate-fleet-sourcing-framework-template",
        title: "[Placeholder Case Study] Corporate Executive Fleet Sourcing Mandate",
        divisionId: "div-automobile",
        divisionSlug: "automobile",
        location: "[Placeholder: Client Location Pending Release]",
        isPlaceholder: true,
        summary:
          "Structured case-study template illustrating how Eliette Company Limited documents multi-unit vehicle sourcing, inspection, and delivery engagements once client publication consent is granted.",
        challenge:
          "[Placeholder: Detailed description of client fleet specification requirements, delivery schedule constraints, and total-landed-cost targets will be inserted here for verified engagements.]",
        solution:
          "[Placeholder: Documentation of international sourcing market selection, VIN/mechanical inspection workflow, marine shipping, and port clearance execution.]",
        outcome:
          "[Placeholder: Verified handover timeline, asset compliance summary, and client sign-off metrics—no fabricated figures displayed.]",
        coverImageUrl:
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80",
        status: "PUBLISHED",
        updatedAt: now,
      },
      {
        id: "proj-solar-template",
        slug: "commercial-hybrid-solar-deployment-template",
        title: "[Placeholder Case Study] Commercial Hybrid Solar & Battery Deployment",
        divisionId: "div-solar",
        divisionSlug: "solar-energy",
        location: "[Placeholder: Facility Location Pending Release]",
        isPlaceholder: true,
        summary:
          "Structured engineering case-study template reserved for verified commercial or residential hybrid solar photovoltaic installations completed by Eliette Company Limited.",
        challenge:
          "[Placeholder: Baseline load audit findings, generator fuel expenditure challenges, and critical uptime requirements of the client facility.]",
        solution:
          "[Placeholder: Engineered PV array kWp rating, hybrid inverter architecture, LiFePO4 battery storage capacity, and electrical protection design.]",
        outcome:
          "[Placeholder: Verified post-commissioning system availability and operational performance observations.]",
        coverImageUrl:
          "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=80",
        status: "PUBLISHED",
        updatedAt: now,
      },
      {
        id: "proj-consultancy-template",
        slug: "cross-border-market-entry-advisory-template",
        title: "[Placeholder Case Study] Cross-Border Market Entry & Operational Advisory",
        divisionId: "div-consultancy",
        divisionSlug: "consultancy",
        location: "[Placeholder: Nigeria / International Corridor]",
        isPlaceholder: true,
        summary:
          "Structured advisory engagement template demonstrating our reporting format for strategic restructuring, market-entry feasibility, and governance mandates.",
        challenge:
          "[Placeholder: Client strategic objective, regulatory/market uncertainties, and organizational bottlenecks addressed during discovery.]",
        solution:
          "[Placeholder: Diagnostic methodology, commercial modelling, vendor governance design, and phased execution roadmap.]",
        outcome:
          "[Placeholder: Approved strategic deliverables and client governance milestones achieved.]",
        coverImageUrl:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
        status: "PUBLISHED",
        updatedAt: now,
      },
      {
        id: "proj-trade-template",
        slug: "international-merchandise-procurement-template",
        title: "[Placeholder Case Study] International Merchandise Procurement & Logistics",
        divisionId: "div-trade",
        divisionSlug: "import-export",
        location: "[Placeholder: Origin / Destination Trade Corridor]",
        isPlaceholder: true,
        summary:
          "Structured trade mandate template reserved for verified import, export, and general merchandise procurement engagements.",
        challenge:
          "[Placeholder: Commodity/merchandise specification tolerances, supplier qualification criteria, and cross-border transit window.]",
        solution:
          "[Placeholder: Supplier verification, Incoterms structuring, pre-shipment quality inspection, and freight documentation workflow.]",
        outcome:
          "[Placeholder: Verified cargo arrival, compliance clearance, and quality acceptance record.]",
        coverImageUrl:
          "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80",
        status: "PUBLISHED",
        updatedAt: now,
      },
    ]);
  }

  // 5. Careers / Job Postings (Transparent Talent Pool Templates)
  const [{ value: jobCount }] = await db.select({ value: count() }).from(jobs);

  if (jobCount === 0) {
    await db.insert(jobs).values([
      {
        id: "job-trade-associate",
        slug: "international-trade-procurement-associate",
        title: "[Placeholder Role] International Trade & Procurement Associate",
        divisionName: "Import and Export",
        location: "Nigeria (Hybrid / Office Pending Confirmation)",
        employmentType: "Full-Time — Talent Pool Expression of Interest",
        summary:
          "Template requisition for future procurement specialists skilled in international supplier qualification, Incoterms documentation, and cross-border logistics coordination.",
        description:
          "This listing serves as a structured role template in our Careers CMS. Candidates may submit a general expression of interest via our Contact Desk while active recruitment dates are finalized by Human Resources.",
        requirementsJson: JSON.stringify([
          "Demonstrated understanding of international trade documentation, proforma invoicing, and Incoterms 2020.",
          "Strong analytical, vendor negotiation, and written communication skills.",
          "High ethical integrity and attention to regulatory compliance.",
        ]),
        isPlaceholder: true,
        status: "OPEN",
        updatedAt: now,
      },
      {
        id: "job-solar-engineer",
        slug: "solar-pv-systems-project-engineer",
        title: "[Placeholder Role] Solar PV & Hybrid Storage Systems Engineer",
        divisionName: "Solar Energy Solutions",
        location: "Nigeria (Field & Engineering Desk)",
        employmentType: "Full-Time — Talent Pool Expression of Interest",
        summary:
          "Template requisition for electrical and renewable energy engineers experienced in commercial load auditing, hybrid inverter commissioning, and LiFePO4 battery installations.",
        description:
          "This listing serves as a structured role template in our Careers CMS. Qualified solar engineers and technicians may register early interest via our Contact Desk.",
        requirementsJson: JSON.stringify([
          "Background in Electrical Engineering, Renewable Energy Systems, or equivalent technical qualification.",
          "Hands-on familiarity with PV array sizing, DC/AC protection switchgear, and hybrid battery storage architectures.",
          "Commitment to workplace safety standards and meticulous installation quality.",
        ]),
        isPlaceholder: true,
        status: "OPEN",
        updatedAt: now,
      },
    ]);
  }

  // 6. Initial Super Admin User Bootstrap (Strictly from Environment / Git-Ignored Local File)
  const [{ value: userCount }] = await db
    .select({ value: count() })
    .from(users);

  if (userCount === 0) {
    const envEmail = process.env.INITIAL_ADMIN_EMAIL?.trim();
    const envPassword = process.env.INITIAL_ADMIN_PASSWORD?.trim();
    const envName =
      process.env.INITIAL_ADMIN_NAME?.trim() || "Eliette Super Administrator";

    let adminEmail = envEmail || "admin@eliette.local";
    let adminPassword = envPassword;

    if (!adminPassword) {
      adminPassword = `Eliette!${crypto.randomBytes(9).toString("hex")}`;
      try {
        const noticePath = path.resolve(
          process.cwd(),
          "data",
          ".admin-bootstrap.txt"
        );
        fs.mkdirSync(path.dirname(noticePath), { recursive: true });
        fs.writeFileSync(
          noticePath,
          [
            "ELIETTE COMPANY LIMITED — LOCAL GENERATED ADMIN CREDENTIALS",
            "Keep this file confidential (excluded via .gitignore).",
            `Email: ${adminEmail}`,
            `Password: ${adminPassword}`,
            `Generated At: ${now}`,
          ].join("\n"),
          "utf8"
        );
      } catch {
        // Read-only serverless filesystem fallback when env vars are omitted
      }
    }

    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await db.insert(users).values({
      id: crypto.randomUUID(),
      email: adminEmail.toLowerCase(),
      passwordHash,
      fullName: envName,
      role: "SUPER_ADMIN",
      isActive: true,
      createdAt: now,
    });
  }
}
