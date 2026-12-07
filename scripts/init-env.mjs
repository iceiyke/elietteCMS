import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const envLocalPath = path.resolve(process.cwd(), ".env.local");
fs.mkdirSync(path.resolve(process.cwd(), "data"), { recursive: true });

if (!fs.existsSync(envLocalPath)) {
  const sessionSecret = crypto.randomBytes(32).toString("hex");
  const adminPassword = `Eliette!${crypto.randomBytes(8).toString("hex")}`;
  const adminEmail = "admin@eliette.local";

  const content = [
    `NEXT_PUBLIC_SITE_URL="http://localhost:3000"`,
    `DATABASE_URL="file:./data/eliette.db"`,
    `SESSION_SECRET="${sessionSecret}"`,
    `INITIAL_ADMIN_EMAIL="${adminEmail}"`,
    `INITIAL_ADMIN_PASSWORD="${adminPassword}"`,
    `INITIAL_ADMIN_NAME="Eliette Executive Admin"`,
    ``,
  ].join("\n");

  fs.writeFileSync(envLocalPath, content, "utf8");
  fs.writeFileSync(
    path.resolve(process.cwd(), "data", ".admin-bootstrap.txt"),
    [
      "ELIETTE COMPANY LIMITED — LOCAL ADMIN CREDENTIALS (GIT-IGNORED)",
      `Email: ${adminEmail}`,
      `Password: ${adminPassword}`,
    ].join("\n"),
    "utf8"
  );
  console.log("Created .env.local and data/.admin-bootstrap.txt (both git-ignored).");
} else {
  console.log(".env.local already exists.");
}
