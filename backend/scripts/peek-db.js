/**
 * Quick peek at Neon/local DB users + recent reservations.
 * Usage from repo root: npm run peek-db --prefix backend
 */
const path = require("path");
const dotenv = require("dotenv");
const { Pool } = require("pg");

dotenv.config({ path: path.join(__dirname, "../.env") });
dotenv.config({ path: path.join(__dirname, "../../.env.local"), override: true });

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is missing.");
    process.exit(1);
  }

  const isLocal = /localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL);
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: isLocal ? false : { rejectUnauthorized: false },
  });

  try {
    const users = await pool.query(
      `SELECT id, email, first_name, last_name, phone, created_at
       FROM users
       ORDER BY created_at DESC`
    );
    const reservations = await pool.query(
      `SELECT id, user_id, first_name, last_name, email, guests,
              booking_date, booking_time, created_at
       FROM reservations
       ORDER BY created_at DESC
       LIMIT 20`
    );
    const contacts = await pool.query(
      `SELECT id, name, email, subject, created_at
       FROM contact_messages
       ORDER BY created_at DESC
       LIMIT 20`
    );

    console.log(`\nConnected to: ${isLocal ? "LOCAL Postgres" : "NEON (live)"}`);
    console.log(`\n=== USERS (${users.rows.length}) ===`);
    console.table(users.rows);
    console.log(`=== RESERVATIONS (latest ${reservations.rows.length}) ===`);
    console.table(reservations.rows);
    console.log(`=== CONTACT MESSAGES (latest ${contacts.rows.length}) ===`);
    console.table(contacts.rows);
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
