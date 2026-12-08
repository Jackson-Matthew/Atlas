import { Router } from "express";
import bcrypt from "bcryptjs";
import pool from "../db.js";

const router = Router();

router.post("/signup", async (req, res) => {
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

export default router;
