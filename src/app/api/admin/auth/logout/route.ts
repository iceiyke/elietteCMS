import { NextResponse } from "next/server";
import { destroyCurrentSession, getCurrentAdmin } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

export async function POST() {
  const admin = await getCurrentAdmin();
  if (admin) {
    await recordAuditLog({
      userId: admin.id,
      actorEmail: admin.email,
      action: "ADMIN_LOGOUT",
      entityType: "AUTH",
      entityId: admin.sessionId,
    });
  }
  await destroyCurrentSession();
  return NextResponse.json({ success: true });
}
