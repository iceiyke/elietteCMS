import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import { businessDivisions } from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

export async function PATCH(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasRolePermission(admin.role, ["SUPER_ADMIN"])) {
    return NextResponse.json(
      { error: "Only Super Administrators may modify division architecture." },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const id = typeof body?.id === "string" ? body.id : "";
  if (!id) {
    return NextResponse.json(
      { error: "Division ID is required." },
      { status: 400 }
    );
  }

  const updates: Record<string, unknown> = {
    updatedAt: new Date().toISOString(),
  };

  if (typeof body?.name === "string" && body.name.trim()) {
    updates.name = body.name.trim();
  }
  if (typeof body?.tagline === "string" && body.tagline.trim()) {
    updates.tagline = body.tagline.trim();
  }
  if (typeof body?.summary === "string" && body.summary.trim()) {
    updates.summary = body.summary.trim();
  }
  if (typeof body?.overview === "string" && body.overview.trim()) {
    updates.overview = body.overview.trim();
  }
  if (typeof body?.heroImage === "string" && body.heroImage.trim()) {
    updates.heroImage = body.heroImage.trim();
  }
  if (typeof body?.isActive === "boolean") {
    updates.isActive = body.isActive;
  }

  await ensureDatabaseInitialized();
  await db
    .update(businessDivisions)
    .set(updates)
    .where(eq(businessDivisions.id, id));

  await recordAuditLog({
    userId: admin.id,
    actorEmail: admin.email,
    action: "BUSINESS_DIVISION_UPDATED",
    entityType: "BUSINESS_DIVISION",
    entityId: id,
  });

  return NextResponse.json({ success: true });
}
