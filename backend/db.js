const { Pool } = require("pg");

// Long-running Express API: use Neon's pooled DATABASE_URL (from .env.local / host env).
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on("error", (error) => {
  console.error("Postgres pool error:", error.message);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool,
};
