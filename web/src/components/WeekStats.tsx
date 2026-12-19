import { useEffect, useState } from "react";
import { formatDuration } from "@/lib/activities";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

type WeekRow = {
  weekday: number; // 
  sport_id: string;
  seconds: number;
  sessions: number;
};

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function WeekStats() {
  const [rows, setRows] = useState<WeekRow[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    api<WeekRow[]>(`/api/stats/week?tz=${encodeURIComponent(timeZone)}`)
      .then(setRows)
      .catch(() => setError(true));
  }, []);

  if (!rows) {
    return (
      <p className="my-auto text-center text-sm text-muted-foreground">
        {error ? "Couldn't load your stats." : "Loading..."}
      </p>
    );
  }

  const days = DAYS.map((name, index) => ({
    name,
    seconds: rows
      .filter((row) => row.weekday === index + 1)
      .reduce((sum, row) => sum + row.seconds, 0),
  }));

  const total = days.reduce((sum, day) => sum + day.seconds, 0);
  const longest = Math.max(...days.map((day) => day.seconds), 1);
  const sessions = rows.reduce((sum, row) => sum + row.sessions, 0);
  const sportCount = new Set(rows.map((row) => row.sport_id)).size;
  const today = (new Date().getDay() + 6) % 7;

  return (
    <>
      <ul
        aria-label="Time active each day this week"
        className="mt-4 flex min-h-32 flex-1 justify-between lg:min-h-0"
      >
        {days.map((day, index) => (
          <li
            key={day.name}
            className="group relative flex min-w-0 flex-1 flex-col items-center gap-2"
          >
            <span className="sr-only">
              {day.name}: {day.seconds ? formatDuration(day.seconds) : "no activity"}
            </span>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-1 z-10 rounded-lg bg-foreground px-2 py-1 text-xs whitespace-nowrap text-background opacity-0 transition-opacity group-hover:opacity-100"
            >
              {day.seconds ? formatDuration(day.seconds) : "Rest"}
            </span>

            <span className="flex min-h-0 w-3 flex-1 items-end overflow-hidden rounded-full bg-foreground/8 xl:w-4">
              <span
                className="w-full rounded-full bg-primary transition-[height] duration-500"
                style={{
                  height: `${(day.seconds / longest) * 100}%`,
                  minHeight: day.seconds ? "1rem" : 0,
                }}
              />
            </span>

            <span
              aria-hidden="true"
              className={cn(
                "rounded-md px-1 py-0.5 text-xs text-muted-foreground",
                index === today && "bg-gold font-medium text-foreground",
              )}
            >
              {day.name.slice(0, 2)}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-x-2 gap-y-1">
        <p className="text-sm text-muted-foreground">
          {sessions} {sessions === 1 ? "activity" : "activities"}
          <br />
          {sportCount} {sportCount === 1 ? "sport" : "sports"}
        </p>
        <p className="text-2xl font-light whitespace-nowrap xl:text-3xl">
          {total ? formatDuration(total) : "0m"}
        </p>
      </div>
    </>
  );
}