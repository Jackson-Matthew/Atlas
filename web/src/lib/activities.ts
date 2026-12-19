export type Sport = {
  sport_id: string;
  name: string;
};

export type ClimbRoute = {
  grade: string;
  attempts: number;
};

export type Activity = {
  activity_id: string;
  name: string | null;
  sport_id: string;
  started_at: string;
  duration_seconds: number;
  distance_m: number | null;
  elevation_gain_m: number | null;
  details: Record<string, unknown>;
};

export type Stat = { label: string; value: string };

// Names for the extra details saved with each sport
const DETAIL_LABELS: Record<string, string> = {
  pool_length_m: "Pool length (m)",
  laps: "Laps",
  stroke: "Stroke",
  type: "Climb type",
  grade_system: "Grading system",
  format: "Format",
  score: "Score",
};

export function getSportName(sports: Sport[], sportId: string) {
  return sports.find((sport) => sport.sport_id === sportId)?.name ?? sportId;
}

// The name the user gave it, or the sport if it has no name
export function getTitle(activity: Activity, sports: Sport[]) {
  return activity.name || getSportName(sports, activity.sport_id);
}

// For example "Wed, Dec 16, 7:30 AM", with the year if it wasn't this year
export function formatDate(value: string) {
  const date = new Date(value);
  const thisYear = date.getFullYear() === new Date().getFullYear();

  return date.toLocaleString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: thisYear ? undefined : "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatDuration(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  if (hours > 0) return `${hours}h ${minutes}m`;
  if (minutes > 0) return `${minutes}m`;
  return `${totalSeconds}s`;
}

export function formatDistance(sportId: string, metres: number) {
  return sportId === "swim"
    ? `${metres} m`
    : `${(metres / 1000).toFixed(2)} km`;
}

// The big number in the list: distance, or time if there's no distance
export function getMainNumber(activity: Activity) {
  return activity.distance_m
    ? formatDistance(activity.sport_id, activity.distance_m)
    : formatDuration(activity.duration_seconds);
}

function formatPace(secondsPerUnit: number) {
  const rounded = Math.round(secondsPerUnit);
  const seconds = String(rounded % 60).padStart(2, "0");
  return `${Math.floor(rounded / 60)}:${seconds}`;
}

function getRate(activity: Activity): Stat | null {
  const { sport_id, duration_seconds, distance_m, elevation_gain_m } = activity;

  if (sport_id === "climb") {
    if (!elevation_gain_m) return null;
    const rate = elevation_gain_m / (duration_seconds / 60);
    return { label: "Ascent rate", value: `${rate.toFixed(1)} m/min` };
  }

  if (!distance_m) return null;

  if (sport_id === "swim") {
    const pace = formatPace(duration_seconds / (distance_m / 100));
    return { label: "Pace", value: `${pace} /100m` };
  }

  if (sport_id === "run" || sport_id === "hike") {
    const pace = formatPace(duration_seconds / (distance_m / 1000));
    return { label: "Pace", value: `${pace} /km` };
  }

  const speed = distance_m / 1000 / (duration_seconds / 3600);
  return { label: "Average speed", value: `${speed.toFixed(1)} km/h` };
}

function tidyText(value: unknown) {
  const text = String(value).replaceAll("_", " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function getStats(activity: Activity) {
  const { sport_id, distance_m, elevation_gain_m, details } = activity;

  const stats: Stat[] = [
    { label: "Time", value: formatDuration(activity.duration_seconds) },
  ];

  if (distance_m) {
    stats.push({
      label: "Distance",
      value: formatDistance(sport_id, distance_m),
    });
  }

  const rate = getRate(activity);
  if (rate) stats.push(rate);

  if (elevation_gain_m) {
    stats.push({
      label: sport_id === "climb" ? "Height climbed" : "Elevation gain",
      value: `${elevation_gain_m} m`,
    });
  }

  for (const [key, label] of Object.entries(DETAIL_LABELS)) {
    if (details[key]) stats.push({ label, value: tidyText(details[key]) });
  }

  return stats;
}

export function getClimbRoutes(activity: Activity) {
  const { routes } = activity.details;
  return Array.isArray(routes) ? (routes as ClimbRoute[]) : [];
}