/**
 * Seeds `app_config` with defaults (former config.php-style app settings).
 * DB credentials must be in ../.env (copy from .env.example).
 *
 * From repo root: npm run seed
 * From server/:    npm run seed
 */
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", "..", ".env") });

const mysql = require("mysql2/promise");

const DEFAULT_CONFIG = [
  [
    "site_name",
    "GITA — Global Institute of Thinking Audit & Academy",
    "string",
    "Public site title (may duplicate metadata)",
  ],
  [
    "canonical_base_url",
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.gitainstitute.org",
    "string",
    "Canonical / OG URL base",
  ],
  [
    "organization_slug",
    "gita",
    "string",
    "Stable id for APIs and analytics",
  ],
];

async function main() {
  const connection = await mysql.createConnection({
    host: process.env.DATABASE_HOST || "127.0.0.1",
    port: Number(process.env.DATABASE_PORT || "3306"),
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
  });

  for (const [key, value, type, description] of DEFAULT_CONFIG) {
    await connection.execute(
      `INSERT INTO app_config (config_key, config_value, value_type, description)
       VALUES (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         config_value = VALUES(config_value),
         value_type = VALUES(value_type),
         description = VALUES(description)`,
      [key, value, type, description]
    );
  }

  await connection.end();
  console.log("Seed complete: app_config rows upserted.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
