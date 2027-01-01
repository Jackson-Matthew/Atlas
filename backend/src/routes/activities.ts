import { Router } from "express";
import pool from "../db.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.use(requireAuth);

const COLUMNS = `activity_id, name, sport_id, started_at, duration_seconds,
  distance_m, elevation_gain_m, details, created_at, updated_at`;

const UUID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const MAX_INTEGER = 2147483647;
const MAX_NAME_LENGTH = 100;

function isWholeNumber(value: unknown, min: number): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= min &&
    value <= MAX_INTEGER
  );
}

function readActivity(body: any) {
  const {
    name = null,
    sport_id,
    started_at,
    duration_seconds,
    distance_m = null,
    elevation_gain_m = null,
    details = {},
  } = body ?? {};

  if (name !== null && typeof name !== "string") {
    return { error: "Name must be text" };
  }

  const tidyName = name?.trim() || null;
  if (tidyName && tidyName.length > MAX_NAME_LENGTH) {
    return { error: `Name can't be longer than ${MAX_NAME_LENGTH} characters` };
  }

  if (typeof sport_id !== "string") {
    return { error: "Sport is required" };
  }

  if (typeof started_at !== "string" || Number.isNaN(Date.parse(started_at))) {
    return { error: "A valid start time is required" };
  }

  if (!isWholeNumber(duration_seconds, 1)) {
    return { error: "Duration must be a whole number of seconds above 0" };
  }

  if (distance_m !== null && !isWholeNumber(distance_m, 0)) {
    return { error: "Distance must be a whole number of metres" };
  }

  if (elevation_gain_m !== null && !isWholeNumber(elevation_gain_m, 0)) {
    return { error: "Elevation must be a whole number of metres" };
  }

  if (
    typeof details !== "object" ||
    details === null ||
    Array.isArray(details)
  ) {
    return { error: "Details must be an object" };
  }

  return {
    values: [
      sport_id,
      new Date(started_at),
      duration_seconds,
      distance_m,
      elevation_gain_m,
      details,
      tidyName,
    ],
  };
}

function isUnknownSport(err: unknown) {
  const { code, constraint } = err as { code?: string; constraint?: string };
  return code === "23503" && constraint === "activities_sport_id_fkey";
}

// A token can outlive a deleted account
function isDeletedUser(err: unknown) {
  const { code, constraint } = err as { code?: string; constraint?: string };
  return code === "23503" && constraint === "activities_user_id_fkey";
}

router.param("id", (req, res, next, id) => {
  if (!UUID.test(id)) {
    return res.status(404).json({ error: "Activity not found" });
  }
  next();
});

router.post("/", async (req, res) => {
  const { values, error } = readActivity(req.body);
  if (!values) return res.status(400).json({ error });

  try {
    const result = await pool.query(
      `insert into activities
         (sport_id, started_at, duration_seconds, distance_m,
          elevation_gain_m, details, name, user_id)
       values ($1, $2, $3, $4, $5, $6, $7, $8)
       returning ${COLUMNS}`,
      [...values, res.locals.userId],
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (isUnknownSport(err)) {
      return res.status(400).json({ error: "Unknown sport" });
    }
    if (isDeletedUser(err)) {
      return res.status(401).json({ error: "Not logged in" });
    }
    throw err;
  }
});

router.get("/", async (req, res) => {
  const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
  const offset = Math.max(Number(req.query.offset) || 0, 0);
  const sport = typeof req.query.sport === "string" ? req.query.sport : null;

  const result = await pool.query(
    `select ${COLUMNS}
     from activities
     where user_id = $1
       and ($4::text is null or sport_id = $4)
     order by started_at desc, activity_id
     limit $2 offset $3`,
    [
      res.locals.userId,
      Math.floor(limit),
      Math.min(Math.floor(offset), MAX_INTEGER),
      sport,
    ],
  );
  res.json(result.rows);
});

router.get("/:id", async (req, res) => {
  const result = await pool.query(
    `select ${COLUMNS}
     from activities
     where activity_id = $1 and user_id = $2`,
    [req.params.id, res.locals.userId],
  );
  const activity = result.rows[0];

  if (!activity) return res.status(404).json({ error: "Activity not found" });
  res.json(activity);
});

// GPS-recorded activities (those with a route) keep their stats
router.put("/:id", async (req, res) => {
  const { values, error } = readActivity(req.body);
  if (!values) return res.status(400).json({ error });

  try {
    const result = await pool.query(
      `update activities
       set sport_id = case when details ? 'route' then sport_id else $1 end,
           started_at = case when details ? 'route' then started_at else $2 end,
           duration_seconds = case when details ? 'route' then duration_seconds else $3 end,
           distance_m = case when details ? 'route' then distance_m else $4 end,
           elevation_gain_m = case when details ? 'route' then elevation_gain_m else $5 end,
           details = case when details ? 'route' then details else $6 end,
           name = $7, updated_at = now()
       where activity_id = $8 and user_id = $9
       returning ${COLUMNS}`,
      [...values, req.params.id, res.locals.userId],
    );
    const activity = result.rows[0];

    if (!activity) return res.status(404).json({ error: "Activity not found" });
    res.json(activity);
  } catch (err) {
    if (isUnknownSport(err)) {
      return res.status(400).json({ error: "Unknown sport" });
    }
    throw err;
  }
});

// Rename only
router.patch("/:id", async (req, res) => {
  const { name } = req.body ?? {};
  if (typeof name !== "string" || name.trim().length > MAX_NAME_LENGTH) {
    return res
      .status(400)
      .json({ error: `Name must be text, up to ${MAX_NAME_LENGTH} characters` });
  }

  const result = await pool.query(
    `update activities
     set name = $1, updated_at = now()
     where activity_id = $2 and user_id = $3
     returning ${COLUMNS}`,
    [name.trim() || null, req.params.id, res.locals.userId],
  );
  const activity = result.rows[0];

  if (!activity) return res.status(404).json({ error: "Activity not found" });
  res.json(activity);
});

router.delete("/:id", async (req, res) => {
  const result = await pool.query(
    `delete from activities
     where activity_id = $1 and user_id = $2
     returning activity_id`,
    [req.params.id, res.locals.userId],
  );

  if (!result.rows[0]) {
    return res.status(404).json({ error: "Activity not found" });
  }
  res.status(204).end();
});

export default router;