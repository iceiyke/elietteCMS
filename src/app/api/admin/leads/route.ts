import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import { leads } from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

const VALID_STAGES = [
  "NEW_LEAD",
  "CONTACTED",
  "PROPOSAL_SENT",
  "NEGOTIATION",
  "WON",
  "LOST",
] as const;

const VALID_PRIORITIES = ["LOW", "MEDIUM", "HIGH"] as const;

export async function POST(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasRolePermission(admin.role, ["SUPER_ADMIN", "SALES_MANAGER"])) {
    return NextResponse.json(
      { error: "Insufficient permissions to create leads." },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const contactName =
    typeof body?.contactName === "string" ? body.contactName.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  const organization =
    typeof body?.organization === "string" ? body.organization.trim() : "";
  const country =
    typeof body?.country === "string" && body.country.trim()
      ? body.country.trim()
      : "Nigeria";
  const divisionSlug =
    typeof body?.divisionSlug === "string" && body.divisionSlug.trim()
      ? body.divisionSlug.trim()
      : "general";
  const priority = (VALID_PRIORITIES as readonly string[]).includes(
    body?.priority
  )
    ? body.priority
    : "MEDIUM";
  const notes = typeof body?.notes === "string" ? body.notes.trim() : "";

  if (!contactName || !email || !phone) {
    return NextResponse.json(
      { error: "Contact name, email, and phone are required." },
      { status: 400 }
    );
  }

  await ensureDatabaseInitialized();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  await db.insert(leads).values({
    id,
    enquiryId: null,
    assignedUserId: admin.id,
    contactName,
    organization: organization || null,
    email: email.toLowerCase(),
    phone,
    country,
    divisionSlug,
    stage: "NEW_LEAD",
    priority,
    notes,
    nextFollowUpAt: null,
    createdAt: now,
    updatedAt: now,
  });

  await recordAuditLog({
    userId: admin.id,
    actorEmail: admin.email,
    action: "LEAD_CREATED",
    entityType: "LEAD",
    entityId: id,
    metadata: { contactName, divisionSlug },
  });

  return NextResponse.json({ success: true, id }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasRolePermission(admin.role, ["SUPER_ADMIN", "SALES_MANAGER"])) {
    return NextResponse.json(
      { error: "Insufficient permissions to update leads." },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const id = typeof body?.id === "string" ? body.id : "";
  if (!id) {
    return NextResponse.json({ error: "Lead ID required." }, { status: 400 });
  }

  const updates: Record<string, unknown> = {
    updatedAt: new Date().toISOString(),
  };

  if (
    typeof body?.stage === "string" &&
    (VALID_STAGES as readonly string[]).includes(body.stage)
  ) {
    updates.stage = body.stage;
  }
  if (
    typeof body?.priority === "string" &&
    (VALID_PRIORITIES as readonly string[]).includes(body.priority)
  ) {
    updates.priority = body.priority;
  }
  if (typeof body?.notes === "string") {
    updates.notes = body.notes.slice(0, 4000);
  }

  await ensureDatabaseInitialized();
  await db.update(leads).set(updates).where(eq(leads.id, id));

  await recordAuditLog({
    userId: admin.id,
    actorEmail: admin.email,
    action: "LEAD_UPDATED",
    entityType: "LEAD",
    entityId: id,
    metadata: updates,
  });

  return NextResponse.json({ success: true });
}
