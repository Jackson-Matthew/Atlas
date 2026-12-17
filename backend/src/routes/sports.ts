import { Router } from "express";
import pool from "../db.js";

const router = Router();

router.get("/", async (req, res) => {
  const result = await pool.query(
    "select sport_id, name from sports order by name",
  );
  res.json(result.rows);
});

export default router;