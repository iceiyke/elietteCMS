import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  authenticateAdminCredentials,
  SESSION_COOKIE_NAME,
} from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { recordAuditLog } from "@/lib/audit";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "127.0.0.1";
    const rl = checkRateLimit(`admin-login:${ip}`, 8, 15 * 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        {
          error: `Too many failed login attempts. Try again in ${rl.retryAfterSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const userAgent = request.headers.get("user-agent") || undefined;
    const authResult = await authenticateAdminCredentials(
      email,
      password,
      ip,
      userAgent
    );

    if (!authResult) {
      await recordAuditLog({
        userId: null,
        actorEmail: email.toLowerCase(),
        action: "ADMIN_LOGIN_FAILED",
        entityType: "AUTH",
        metadata: { ip },
      });
      return NextResponse.json(
        { error: "Invalid email address or password." },
        { status: 401 }
      );
    }

    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, authResult.cookieJwt, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      expires: authResult.expiresAt,
    });

    await recordAuditLog({
      userId: authResult.admin.id,
      actorEmail: authResult.admin.email,
      action: "ADMIN_LOGIN_SUCCESS",
      entityType: "AUTH",
      entityId: authResult.admin.sessionId,
      metadata: { role: authResult.admin.role },
    });

    return NextResponse.json({
      success: true,
      admin: {
        email: authResult.admin.email,
        fullName: authResult.admin.fullName,
        role: authResult.admin.role,
      },
    });
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json(
      { error: "Authentication service error." },
      { status: 500 }
    );
  }
}
