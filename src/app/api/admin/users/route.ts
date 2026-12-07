import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import { users } from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { ADMIN_ROLES, type AdminRole } from "@/lib/constants";
import { recordAuditLog } from "@/lib/audit";

export async function POST(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasRolePermission(admin.role, ["SUPER_ADMIN"])) {
    return NextResponse.json(
      { error: "Only Super Administrators can provision staff accounts." },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const email =
    typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const fullName =
    typeof body?.fullName === "string" ? body.fullName.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  const role: AdminRole = (ADMIN_ROLES as readonly string[]).includes(
    body?.role
  )
    ? body.role
    : "CONTENT_EDITOR";

  if (!email || !fullName || password.length < 10) {
    return NextResponse.json(
      {
        error:
          "Full name, valid email, and a password of at least 10 characters are required.",
      },
      { status: 400 }
    );
  }

  await ensureDatabaseInitialized();
  const [existing] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existing) {
    return NextResponse.json(
      { error: "An administrator with that email already exists." },
      { status: 409 }
    );
  }

  const id = crypto.randomUUID();
  const passwordHash = await bcrypt.hash(password, 12);

  await db.insert(users).values({
    id,
    email,
    passwordHash,
    fullName,
    role,
    isActive: true,
    createdAt: new Date().toISOString(),
  });

  await recordAuditLog({
    userId: admin.id,
    actorEmail: admin.email,
    action: "ADMIN_USER_CREATED",
    entityType: "USER",
    entityId: id,
    metadata: { createdEmail: email, role },
  });

  return NextResponse.json({ success: true, id }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasRolePermission(admin.role, ["SUPER_ADMIN"])) {
    return NextResponse.json(
      { error: "Only Super Administrators can modify staff permissions." },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const id = typeof body?.id === "string" ? body.id : "";
  if (!id) {
    return NextResponse.json({ error: "User ID required." }, { status: 400 });
  }

  if (id === admin.id && body?.isActive === false) {
    return NextResponse.json(
      { error: "You cannot deactivate your own active Super Admin session." },
      { status: 400 }
    );
  }

  const updates: Record<string, unknown> = {};
  if (
    typeof body?.role === "string" &&
    (ADMIN_ROLES as readonly string[]).includes(body.role)
  ) {
    if (id === admin.id && body.role !== "SUPER_ADMIN") {
      return NextResponse.json(
        { error: "You cannot downgrade your own Super Admin role." },
        { status: 400 }
      );
    }
    updates.role = body.role;
  }
  if (typeof body?.isActive === "boolean") {
    updates.isActive = body.isActive;
  }

  await ensureDatabaseInitialized();
  await db.update(users).set(updates).where(eq(users.id, id));

  await recordAuditLog({
    userId: admin.id,
    actorEmail: admin.email,
    action: "ADMIN_USER_UPDATED",
    entityType: "USER",
    entityId: id,
    metadata: updates,
  });

  return NextResponse.json({ success: true });
}
