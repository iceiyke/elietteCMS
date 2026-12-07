import crypto from "node:crypto";
import { db, ensureDatabaseInitialized } from "@/db";
import { auditLogs } from "@/db/schema";

export async function recordAuditLog(params: {
  userId: string | null;
  actorEmail: string;
  action: string;
  entityType: string;
  entityId?: string | null;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  await ensureDatabaseInitialized();
  await db.insert(auditLogs).values({
    id: crypto.randomUUID(),
    userId: params.userId,
    actorEmail: params.actorEmail,
    action: params.action,
    entityType: params.entityType,
    entityId: params.entityId ?? null,
    metadataJson: JSON.stringify(params.metadata ?? {}),
    createdAt: new Date().toISOString(),
  });
}
