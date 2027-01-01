import { Router } from "express";
import pool from "../db.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.use(requireAuth);

function isTimeZone(value: unknown): value is string {
  if (typeof value !== "string" || !value) return false;
  try {
    new Intl.DateTimeFormat("en", { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

router.get("/week", async (req, res) => {
  const timeZone = req.query.tz;
  if (!isTimeZone(timeZone)) {
    return res.status(400).json({ error: "A valid time zone is required" });
  }

  const result = await pool.query(
    `select extract(isodow from started_at at time zone $2)::int as weekday,
            sport_id,
            sum(duration_seconds)::int as seconds,
            coalesce(sum(distance_m), 0)::int as distance_m,
            count(*)::int as sessions
     from activities
     where user_id = $1
       and started_at >= date_trunc('week', now() at time zone $2) at time zone $2
       and started_at < (date_trunc('week', now() at time zone $2) + interval '7 days') at time zone $2
     group by 1, 2
     order by 1, 2`,
    [res.locals.userId, timeZone],
  );
  res.json(result.rows);
});

export default router;