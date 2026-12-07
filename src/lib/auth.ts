import crypto from "node:crypto";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { eq, and, gt } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import { sessions, users } from "@/db/schema";
import type { AdminRole } from "@/lib/constants";

export const SESSION_COOKIE_NAME = "eliette_admin_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 12; // 12 hours

function getJwtSecretKey(): Uint8Array {
  const envSecret = process.env.SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 32) {
    return new TextEncoder().encode(envSecret);
  }
  // Deterministic per-process fallback for local dev/build if SESSION_SECRET is unset
  const globalForSecret = globalThis as unknown as { __devJwtSecret?: string };
  if (!globalForSecret.__devJwtSecret) {
    globalForSecret.__devJwtSecret = crypto.randomBytes(32).toString("hex");
  }
  return new TextEncoder().encode(globalForSecret.__devJwtSecret);
}

export function hashToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

export interface AuthenticatedAdmin {
  id: string;
  email: string;
  fullName: string;
  role: AdminRole;
  sessionId: string;
}

export async function authenticateAdminCredentials(
  email: string,
  password: string,
  ipAddress?: string,
  userAgent?: string
): Promise<{ admin: AuthenticatedAdmin; cookieJwt: string; expiresAt: Date } | null> {
  await ensureDatabaseInitialized();

  const normalizedEmail = email.trim().toLowerCase();
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, normalizedEmail))
    .limit(1);

  if (!user || !user.isActive) {
    // Perform dummy hash comparison to prevent timing enumeration
    await bcrypt.compare(
      password,
      "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4oL8E6iS2u"
    );
    return null;
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return null;
  }

  const rawSessionToken = crypto.randomBytes(32).toString("hex");
  const sessionId = crypto.randomUUID();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + SESSION_DURATION_MS);

  await db.insert(sessions).values({
    id: sessionId,
    userId: user.id,
    tokenHash: hashToken(rawSessionToken),
    expiresAt: expiresAt.toISOString(),
    ipAddress: ipAddress ?? null,
    userAgent: userAgent?.slice(0, 255) ?? null,
    createdAt: now.toISOString(),
  });

  const cookieJwt = await new SignJWT({
    sid: sessionId,
    st: rawSessionToken,
    uid: user.id,
    role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("12h")
    .sign(getJwtSecretKey());

  return {
    admin: {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role as AdminRole,
      sessionId,
    },
    cookieJwt,
    expiresAt,
  };
}

export async function getCurrentAdmin(): Promise<AuthenticatedAdmin | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;

    const { payload } = await jwtVerify(token, getJwtSecretKey());
    const rawToken = typeof payload.st === "string" ? payload.st : null;
    if (!rawToken) return null;

    await ensureDatabaseInitialized();
    const nowIso = new Date().toISOString();

    const rows = await db
      .select({
        sessionId: sessions.id,
        userId: users.id,
        email: users.email,
        fullName: users.fullName,
        role: users.role,
        isActive: users.isActive,
      })
      .from(sessions)
      .innerJoin(users, eq(sessions.userId, users.id))
      .where(
        and(
          eq(sessions.tokenHash, hashToken(rawToken)),
          gt(sessions.expiresAt, nowIso)
        )
      )
      .limit(1);

    const row = rows[0];
    if (!row || !row.isActive) return null;

    return {
      id: row.userId,
      email: row.email,
      fullName: row.fullName,
      role: row.role as AdminRole,
      sessionId: row.sessionId,
    };
  } catch {
    return null;
  }
}

export async function destroyCurrentSession(): Promise<void> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (token) {
      try {
        const { payload } = await jwtVerify(token, getJwtSecretKey());
        if (typeof payload.sid === "string") {
          await ensureDatabaseInitialized();
          await db.delete(sessions).where(eq(sessions.id, payload.sid));
        }
      } catch {
        // Ignore expired/invalid JWT during logout cleanup
      }
    }
    cookieStore.delete(SESSION_COOKIE_NAME);
  } catch {
    // Ignore cookie mutation errors outside request lifecycle
  }
}

export function hasRolePermission(
  role: AdminRole,
  allowedRoles: readonly AdminRole[]
): boolean {
  return allowedRoles.includes(role);
}
