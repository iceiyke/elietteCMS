import fs from "node:fs";
import path from "node:path";

// Load .env.local if present when running via CLI (`npm run db:seed`)
const envLocalPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envLocalPath)) {
  const lines = fs.readFileSync(envLocalPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const rawVal = trimmed.slice(eqIndex + 1).trim();
    const cleanVal = rawVal.replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = cleanVal;
    }
  }
}

async function main() {
  const { ensureDatabaseInitialized } = await import("../src/db");
  await ensureDatabaseInitialized();
  console.log("Database schema verified and baseline seed completed.");
}

main().catch((err) => {
  console.error("Database seed error:", err);
  process.exit(1);
});
