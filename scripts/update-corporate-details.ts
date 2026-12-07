import { eq } from "drizzle-orm";
import { db, ensureDatabaseInitialized } from "../src/db";
import { siteContent } from "../src/db/schema";

async function main() {
  await ensureDatabaseInitialized();
  const now = new Date().toISOString();

  await db
    .update(siteContent)
    .set({
      value: "RC 1493666",
      isPlaceholder: false,
      updatedAt: now,
    })
    .where(eq(siteContent.key, "corporate.rc_number"));

  await db
    .update(siteContent)
    .set({
      value:
        "Flat 11, Ayodele Ogunlolu Street. NUJ Phase 1, Arepo - Ogun State.",
      isPlaceholder: false,
      updatedAt: now,
    })
    .where(eq(siteContent.key, "corporate.registered_address"));

  await db
    .update(siteContent)
    .set({
      label: "Official Corporate Telephone & WhatsApp",
      value: "+2349057996556",
      isPlaceholder: false,
      updatedAt: now,
    })
    .where(eq(siteContent.key, "corporate.primary_phone"));

  console.log("Updated verified corporate CAC RC, registered address, and telephone/WhatsApp in live database.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
