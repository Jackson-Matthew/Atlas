import { Pool } from "pg";


if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set. Check your backend/.env file.");
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // dev only; we'll tighten this before deploying
  },
});

pool.on("error", (err) => {
  console.error("Unexpected database error", err);
});

pool
  .query("SELECT 1")
  .then(() => {
    console.log("Connected to the database");
  })
  .catch((err) => {
    console.error("Error connecting to the database", err);
  });

export default pool;