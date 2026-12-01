const path = require("path");
const dotenv = require("dotenv");
const { Client } = require("pg");

dotenv.config({ path: path.join(__dirname, "../.env.local") });

async function main() {
  const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
  if (!url) throw new Error("Missing DATABASE_URL");

  const client = new Client({ connectionString: url });
  await client.connect();
  await client.query(
    "ALTER TABLE reservations ALTER COLUMN user_id DROP NOT NULL"
  );

  const result = await client.query(
    `SELECT is_nullable
     FROM information_schema.columns
     WHERE table_name = 'reservations' AND column_name = 'user_id'`
  );

  console.log("user_id_nullable", result.rows[0].is_nullable);
  await client.end();
}

main().catch((error) => {
  console.error("FAIL", error.message);
  process.exit(1);
});
