import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import rateLimit from "express-rate-limit";
import pool from "../db.js";
import { requireAuth } from "../middleware/requireAuth.js";

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is not set. Check your backend/.env file.");
}
const JWT_SECRET: string = process.env.JWT_SECRET;

const router = Router();

const limit = (max: number) =>
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: max,
    skipSuccessfulRequests: true, // only failed attempts count
    message: { error: "Too many attempts. Try again in 15 minutes." },
  });

router.post("/signup", limit(5), async (req, res) => {
  const { username, email, password } = req.body ?? {};

  if (
    typeof username !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return res
      .status(400)
      .json({ error: "Username, email and password are required" });
  }

  const cleanedUsername = username.trim().toLowerCase();
  const cleanedEmail = email.trim().toLowerCase();

  if (cleanedUsername.length < 3) {
    return res
      .status(400)
      .json({ error: "Username must be at least 3 characters long" });
  }

  if (!cleanedEmail.includes("@")) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  if (password.length < 8) {
    return res
      .status(400)
      .json({ error: "Password must be at least 8 characters long" });
  }

  if (Buffer.byteLength(password) > 72) {
    return res.status(400).json({ error: "Password is too long" });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);

    const result = await pool.query(
      `insert into users (username, email, password_hash)
       values ($1, $2, $3)
       returning user_id, username, email, created_at`,
      [cleanedUsername, cleanedEmail, passwordHash],
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    if ((err as { code?: string }).code === "23505") {
      return res
        .status(409)
        .json({ error: "Username or email already in use" });
    }
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

router.post("/login", limit(10), async (req, res) => {
  const { email, password } = req.body ?? {};

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const cleanedEmail = email.trim().toLowerCase();

  try {
    const result = await pool.query(
      `select user_id, username, email, password_hash
       from users
       where email = $1`,
      [cleanedEmail],
    );
    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const passwordMatches = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatches) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = jwt.sign({ sub: user.user_id }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      token,
      user: {
        user_id: user.user_id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

router.get("/me", requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `select user_id, username, email, created_at
       from users
       where user_id = $1`,
      [res.locals.userId],
    );
    const user = result.rows[0];

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Deletes the account. Activities go too (on delete cascade)
router.delete("/me", requireAuth, limit(10), async (req, res) => {
  const { password } = req.body ?? {};

  const result = await pool.query(
    "select password_hash from users where user_id = $1",
    [res.locals.userId],
  );
  const user = result.rows[0];

  if (
    typeof password !== "string" ||
    !user ||
    !(await bcrypt.compare(password, user.password_hash))
  ) {
    return res.status(403).json({ error: "Incorrect password" });
  }

  await pool.query("delete from users where user_id = $1", [res.locals.userId]);
  res.status(204).end();
});

export default router;