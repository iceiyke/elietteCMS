import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createClient, type Client } from "@libsql/client";
import { drizzle, type LibSQLDatabase } from "drizzle-orm/libsql";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as {
  libsqlClient?: Client;
  drizzleDb?: LibSQLDatabase<typeof schema>;
  dbInitPromise?: Promise<void>;
};

function resolveDatabaseUrl(): string {
  const configured =
    process.env.DATABASE_URL?.trim() ||
    process.env.TURSO_DATABASE_URL?.trim();
  if (configured) {
    if (configured.startsWith("file:")) {
      const relPath = configured.slice("file:".length);
      const absPath = path.resolve(process.cwd(), relPath);
      try {
        fs.mkdirSync(path.dirname(absPath), { recursive: true });
        return `file:${absPath}`;
      } catch {
        return `file:${path.join(os.tmpdir(), "eliette.db")}`;
      }
    }
    return configured;
  }
  if (process.env.VERCEL) {
    return `file:${path.join(os.tmpdir(), "eliette.db")}`;
  }
  try {
    const defaultPath = path.resolve(process.cwd(), "data", "eliette.db");
    fs.mkdirSync(path.dirname(defaultPath), { recursive: true });
    return `file:${defaultPath}`;
  } catch {
    return `file:${path.join(os.tmpdir(), "eliette.db")}`;
  }
}

export const client: Client =
  globalForDb.libsqlClient ??
  createClient({
    url: resolveDatabaseUrl(),
    authToken:
      process.env.DATABASE_AUTH_TOKEN?.trim() ||
      process.env.TURSO_AUTH_TOKEN?.trim() ||
      undefined,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.libsqlClient = client;
}

export const db: LibSQLDatabase<typeof schema> =
  globalForDb.drizzleDb ?? drizzle(client, { schema });

if (process.env.NODE_ENV !== "production") {
  globalForDb.drizzleDb = db;
}

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'CONTENT_EDITOR',
    is_active INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash TEXT NOT NULL UNIQUE,
    expires_at TEXT NOT NULL,
    ip_address TEXT,
    user_agent TEXT,
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS business_divisions (
    id TEXT PRIMARY KEY NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    tagline TEXT NOT NULL,
    summary TEXT NOT NULL,
    overview TEXT NOT NULL,
    hero_image TEXT NOT NULL,
    services_json TEXT NOT NULL,
    process_json TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_active INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS enquiries (
    id TEXT PRIMARY KEY NOT NULL,
    reference_code TEXT NOT NULL UNIQUE,
    enquiry_type TEXT NOT NULL,
    division_id TEXT REFERENCES business_divisions(id) ON DELETE SET NULL,
    full_name TEXT NOT NULL,
    company_name TEXT,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    country TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    payload_json TEXT NOT NULL DEFAULT '{}',
    status TEXT NOT NULL DEFAULT 'NEW',
    email_delivery_status TEXT NOT NULL DEFAULT 'NOT_CONFIGURED',
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS leads (
    id TEXT PRIMARY KEY NOT NULL,
    enquiry_id TEXT REFERENCES enquiries(id) ON DELETE SET NULL,
    assigned_user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    contact_name TEXT NOT NULL,
    organization TEXT,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    country TEXT NOT NULL DEFAULT 'Nigeria',
    division_slug TEXT NOT NULL,
    stage TEXT NOT NULL DEFAULT 'NEW_LEAD',
    priority TEXT NOT NULL DEFAULT 'MEDIUM',
    notes TEXT NOT NULL DEFAULT '',
    next_follow_up_at TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS blog_categories (
    id TEXT PRIMARY KEY NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    description TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS blog_posts (
    id TEXT PRIMARY KEY NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content_markdown TEXT NOT NULL,
    cover_image_url TEXT NOT NULL,
    category_id TEXT REFERENCES blog_categories(id) ON DELETE SET NULL,
    author_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    author_display_name TEXT NOT NULL,
    author_role TEXT NOT NULL,
    is_placeholder INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'PUBLISHED',
    seo_title TEXT,
    seo_description TEXT,
    reading_time_mins INTEGER NOT NULL DEFAULT 4,
    published_at TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS projects (
    id TEXT PRIMARY KEY NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    division_id TEXT REFERENCES business_divisions(id) ON DELETE SET NULL,
    division_slug TEXT NOT NULL,
    location TEXT NOT NULL,
    is_placeholder INTEGER NOT NULL DEFAULT 1,
    summary TEXT NOT NULL,
    challenge TEXT NOT NULL,
    solution TEXT NOT NULL,
    outcome TEXT NOT NULL,
    cover_image_url TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'PUBLISHED',
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS site_content (
    key TEXT PRIMARY KEY NOT NULL,
    section TEXT NOT NULL,
    label TEXT NOT NULL,
    value TEXT NOT NULL,
    is_placeholder INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS jobs (
    id TEXT PRIMARY KEY NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    division_name TEXT NOT NULL,
    location TEXT NOT NULL,
    employment_type TEXT NOT NULL,
    summary TEXT NOT NULL,
    description TEXT NOT NULL,
    requirements_json TEXT NOT NULL DEFAULT '[]',
    is_placeholder INTEGER NOT NULL DEFAULT 1,
    status TEXT NOT NULL DEFAULT 'OPEN',
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS analytics_events (
    id TEXT PRIMARY KEY NOT NULL,
    event_type TEXT NOT NULL,
    path TEXT NOT NULL,
    division_slug TEXT,
    referrer_domain TEXT,
    device_type TEXT NOT NULL DEFAULT 'desktop',
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS audit_logs (
    id TEXT PRIMARY KEY NOT NULL,
    user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    actor_email TEXT NOT NULL,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT,
    metadata_json TEXT NOT NULL DEFAULT '{}',
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS media_assets (
    id TEXT PRIMARY KEY NOT NULL,
    filename TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    size_bytes INTEGER NOT NULL,
    data_base64 TEXT NOT NULL,
    uploaded_by TEXT REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL
  )`,
];

export async function ensureDatabaseInitialized(): Promise<void> {
  if (!globalForDb.dbInitPromise) {
    globalForDb.dbInitPromise = (async () => {
      for (const stmt of SCHEMA_STATEMENTS) {
        await client.execute(stmt);
      }
      const { seedDatabaseIfEmpty } = await import("./seed-data");
      await seedDatabaseIfEmpty();
    })();
  }
  return globalForDb.dbInitPromise;
}
