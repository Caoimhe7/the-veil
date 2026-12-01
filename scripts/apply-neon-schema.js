const path = require("path");
const fs = require("fs");
const dotenv = require("dotenv");
const { Client } = require("pg");

dotenv.config({ path: path.join(__dirname, "../.env.local") });

async function main() {
  const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
  if (!url) {
    throw new Error("Missing DATABASE_URL from .env.local");
  }

  const client = new Client({ connectionString: url });
  await client.connect();

  const sql = fs.readFileSync(
    path.join(__dirname, "../backend/schema.sql"),
    "utf8"
  );
  await client.query(sql);

  const tables = await client.query(
    "SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename"
  );
  console.log(
    "TABLES",
    tables.rows.map((row) => row.tablename).join(",")
  );

  const info = await client.query(
    "SELECT current_database() AS db, current_user AS db_user"
  );
  console.log("DB", info.rows[0].db, "USER", info.rows[0].db_user);

  await client.end();
}

main().catch((error) => {
  console.error("FAIL", error.message);
  process.exit(1);
});
