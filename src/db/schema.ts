import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const users = sqliteTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  fullName: text("full_name").notNull(),
  role: text("role").notNull().default("CONTENT_EDITOR"), // SUPER_ADMIN | SALES_MANAGER | CONTENT_EDITOR | ANALYST
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  createdAt: text("created_at").notNull(),
});

export const sessions = sqliteTable("sessions", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  tokenHash: text("token_hash").notNull().unique(),
  expiresAt: text("expires_at").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  createdAt: text("created_at").notNull(),
});

export const businessDivisions = sqliteTable("business_divisions", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull(),
  summary: text("summary").notNull(),
  overview: text("overview").notNull(),
  heroImage: text("hero_image").notNull(),
  servicesJson: text("services_json").notNull(), // JSON array of { title, description }
  processJson: text("process_json").notNull(), // JSON array of { step, title, description }
  sortOrder: integer("sort_order").notNull().default(0),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  updatedAt: text("updated_at").notNull(),
});

export const enquiries = sqliteTable("enquiries", {
  id: text("id").primaryKey(),
  referenceCode: text("reference_code").notNull().unique(),
  enquiryType: text("enquiry_type").notNull(), // AUTOMOBILE | CONSULTANCY | SOLAR | IMPORT_EXPORT | GENERAL
  divisionId: text("division_id").references(() => businessDivisions.id, {
    onDelete: "set null",
  }),
  fullName: text("full_name").notNull(),
  companyName: text("company_name"),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  country: text("country").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  payloadJson: text("payload_json").notNull().default("{}"),
  status: text("status").notNull().default("NEW"), // NEW | IN_REVIEW | QUALIFIED | ARCHIVED
  emailDeliveryStatus: text("email_delivery_status")
    .notNull()
    .default("NOT_CONFIGURED"), // NOT_CONFIGURED | SENT | FAILED
  createdAt: text("created_at").notNull(),
});

export const leads = sqliteTable("leads", {
  id: text("id").primaryKey(),
  enquiryId: text("enquiry_id").references(() => enquiries.id, {
    onDelete: "set null",
  }),
  assignedUserId: text("assigned_user_id").references(() => users.id, {
    onDelete: "set null",
  }),
  contactName: text("contact_name").notNull(),
  organization: text("organization"),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  country: text("country").notNull().default("Nigeria"),
  divisionSlug: text("division_slug").notNull(),
  stage: text("stage").notNull().default("NEW_LEAD"), // NEW_LEAD | CONTACTED | PROPOSAL_SENT | NEGOTIATION | WON | LOST
  priority: text("priority").notNull().default("MEDIUM"), // LOW | MEDIUM | HIGH
  notes: text("notes").notNull().default(""),
  nextFollowUpAt: text("next_follow_up_at"),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const blogCategories = sqliteTable("blog_categories", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  description: text("description").notNull(),
});

export const blogPosts = sqliteTable("blog_posts", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  contentMarkdown: text("content_markdown").notNull(),
  coverImageUrl: text("cover_image_url").notNull(),
  categoryId: text("category_id").references(() => blogCategories.id, {
    onDelete: "set null",
  }),
  authorId: text("author_id").references(() => users.id, {
    onDelete: "set null",
  }),
  authorDisplayName: text("author_display_name").notNull(),
  authorRole: text("author_role").notNull(),
  isPlaceholder: integer("is_placeholder", { mode: "boolean" })
    .notNull()
    .default(false),
  status: text("status").notNull().default("PUBLISHED"), // DRAFT | PUBLISHED | ARCHIVED
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  readingTimeMins: integer("reading_time_mins").notNull().default(4),
  publishedAt: text("published_at"),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const projects = sqliteTable("projects", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  divisionId: text("division_id").references(() => businessDivisions.id, {
    onDelete: "set null",
  }),
  divisionSlug: text("division_slug").notNull(),
  location: text("location").notNull(),
  isPlaceholder: integer("is_placeholder", { mode: "boolean" })
    .notNull()
    .default(true),
  summary: text("summary").notNull(),
  challenge: text("challenge").notNull(),
  solution: text("solution").notNull(),
  outcome: text("outcome").notNull(),
  coverImageUrl: text("cover_image_url").notNull(),
  status: text("status").notNull().default("PUBLISHED"), // DRAFT | PUBLISHED
  updatedAt: text("updated_at").notNull(),
});

export const siteContent = sqliteTable("site_content", {
  key: text("key").primaryKey(),
  section: text("section").notNull(),
  label: text("label").notNull(),
  value: text("value").notNull(),
  isPlaceholder: integer("is_placeholder", { mode: "boolean" })
    .notNull()
    .default(true),
  updatedAt: text("updated_at").notNull(),
});

export const jobs = sqliteTable("jobs", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  divisionName: text("division_name").notNull(),
  location: text("location").notNull(),
  employmentType: text("employment_type").notNull(),
  summary: text("summary").notNull(),
  description: text("description").notNull(),
  requirementsJson: text("requirements_json").notNull().default("[]"),
  isPlaceholder: integer("is_placeholder", { mode: "boolean" })
    .notNull()
    .default(true),
  status: text("status").notNull().default("OPEN"), // OPEN | CLOSED | DRAFT
  updatedAt: text("updated_at").notNull(),
});

export const analyticsEvents = sqliteTable("analytics_events", {
  id: text("id").primaryKey(),
  eventType: text("event_type").notNull(), // PAGE_VIEW | ENQUIRY_SUBMITTED
  path: text("path").notNull(),
  divisionSlug: text("division_slug"),
  referrerDomain: text("referrer_domain"),
  deviceType: text("device_type").notNull().default("desktop"),
  createdAt: text("created_at").notNull(),
});

export const auditLogs = sqliteTable("audit_logs", {
  id: text("id").primaryKey(),
  userId: text("user_id").references(() => users.id, { onDelete: "set null" }),
  actorEmail: text("actor_email").notNull(),
  action: text("action").notNull(),
  entityType: text("entity_type").notNull(),
  entityId: text("entity_id"),
  metadataJson: text("metadata_json").notNull().default("{}"),
  createdAt: text("created_at").notNull(),
});

export const mediaAssets = sqliteTable("media_assets", {
  id: text("id").primaryKey(),
  filename: text("filename").notNull(),
  mimeType: text("mime_type").notNull(),
  sizeBytes: integer("size_bytes").notNull(),
  dataBase64: text("data_base64").notNull(),
  uploadedBy: text("uploaded_by").references(() => users.id, {
    onDelete: "set null",
  }),
  createdAt: text("created_at").notNull(),
});
