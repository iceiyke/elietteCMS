import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "@/db";
import { mediaAssets } from "@/db/schema";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const cleanId = id.trim();
  if (!cleanId || !/^[a-zA-Z0-9_-]+$/.test(cleanId)) {
    return new NextResponse("Not Found", { status: 404 });
  }

  await ensureDatabaseInitialized();
  const asset = await db.query.mediaAssets.findFirst({
    where: eq(mediaAssets.id, cleanId),
  });

  if (!asset) {
    return new NextResponse("Image Not Found", { status: 404 });
  }

  const binary = Buffer.from(asset.dataBase64, "base64");

  return new NextResponse(binary, {
    status: 200,
    headers: {
      "Content-Type": asset.mimeType,
      "Content-Length": String(binary.byteLength),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Disposition": `inline; filename="${asset.filename}"`,
    },
  });
}
