import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import { enquiries } from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

const VALID_STATUSES = ["NEW", "IN_REVIEW", "QUALIFIED", "ARCHIVED"] as const;

export async function PATCH(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasRolePermission(admin.role, ["SUPER_ADMIN", "SALES_MANAGER"])) {
    return NextResponse.json(
      { error: "Insufficient role permissions to modify enquiries." },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const id = typeof body?.id === "string" ? body.id : "";
  const status = typeof body?.status === "string" ? body.status : "";

  if (!id || !(VALID_STATUSES as readonly string[]).includes(status)) {
    return NextResponse.json(
      { error: "Valid enquiry id and status are required." },
      { status: 400 }
    );
  }

  await ensureDatabaseInitialized();
  await db.update(enquiries).set({ status }).where(eq(enquiries.id, id));

  await recordAuditLog({
    userId: admin.id,
    actorEmail: admin.email,
    action: "ENQUIRY_STATUS_UPDATED",
    entityType: "ENQUIRY",
    entityId: id,
    metadata: { status },
  });

  return NextResponse.json({ success: true });
}
