import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { db, ensureDatabaseInitialized } from "@/db";
import { analyticsEvents } from "@/db/schema";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "127.0.0.1";
    const rl = checkRateLimit(`analytics:${ip}`, 120, 60_000);
    if (!rl.allowed) {
      return NextResponse.json({ ok: false }, { status: 429 });
    }

    const body = await request.json().catch(() => null);
    const rawPath =
      typeof body?.path === "string" ? body.path.slice(0, 200) : "/";
    if (rawPath.startsWith("/admin") || rawPath.startsWith("/api")) {
      return NextResponse.json({ ok: true });
    }

    let divisionSlug: string | null = null;
    if (rawPath.startsWith("/divisions/")) {
      divisionSlug = rawPath.split("/")[2] || null;
    }

    let referrerDomain: string | null = null;
    if (typeof body?.referrer === "string" && body.referrer.startsWith("http")) {
      try {
        referrerDomain = new URL(body.referrer).hostname.slice(0, 120);
      } catch {
        referrerDomain = null;
      }
    }

    const ua = request.headers.get("user-agent")?.toLowerCase() || "";
    const deviceType = /mobile|android|iphone/.test(ua)
      ? "mobile"
      : /ipad|tablet/.test(ua)
      ? "tablet"
      : "desktop";

    await ensureDatabaseInitialized();
    await db.insert(analyticsEvents).values({
      id: crypto.randomUUID(),
      eventType: "PAGE_VIEW",
      path: rawPath,
      divisionSlug,
      referrerDomain,
      deviceType,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
