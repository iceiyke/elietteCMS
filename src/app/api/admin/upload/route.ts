import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { db, ensureDatabaseInitialized } from "@/db";
import { mediaAssets } from "@/db/schema";
import { getCurrentAdmin, hasRolePermission } from "@/lib/auth";
import { recordAuditLog } from "@/lib/audit";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

const MAX_UPLOAD_BYTES = 3.5 * 1024 * 1024; // 3.5 MB binary payload limit

export async function POST(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!hasRolePermission(admin.role, ["SUPER_ADMIN", "CONTENT_EDITOR"])) {
    return NextResponse.json(
      { error: "Insufficient permissions to upload media files." },
      { status: 403 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Invalid multipart form upload." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!file || !(file instanceof File)) {
    return NextResponse.json(
      { error: "No image file provided." },
      { status: 400 }
    );
  }

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return NextResponse.json(
      {
        error:
          "Unsupported image format. Allowed formats: JPEG, PNG, WebP, GIF, AVIF.",
      },
      { status: 400 }
    );
  }

  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      {
        error:
          "Image exceeds the 3.5 MB maximum size limit after compression. Please choose a smaller image.",
      },
      { status: 400 }
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const dataBase64 = buffer.toString("base64");

  await ensureDatabaseInitialized();

  const id = `img_${crypto.randomBytes(10).toString("hex")}`;
  const safeFilename =
    file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120) || "upload.webp";
  const now = new Date().toISOString();

  await db.insert(mediaAssets).values({
    id,
    filename: safeFilename,
    mimeType: file.type,
    sizeBytes: buffer.byteLength,
    dataBase64,
    uploadedBy: admin.id,
    createdAt: now,
  });

  await recordAuditLog({
    userId: admin.id,
    actorEmail: admin.email,
    action: "MEDIA_ASSET_UPLOADED",
    entityType: "MEDIA_ASSET",
    entityId: id,
    metadata: {
      filename: safeFilename,
      mimeType: file.type,
      sizeBytes: buffer.byteLength,
    },
  });

  return NextResponse.json(
    {
      success: true,
      id,
      url: `/api/media/${id}`,
      filename: safeFilename,
      sizeBytes: buffer.byteLength,
    },
    { status: 201 }
  );
}
