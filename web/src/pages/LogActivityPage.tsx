import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import ClimbRoutesInput, { type RouteRow } from "@/components/ClimbRoutesInput";
import type { Activity, Sport } from "@/lib/activities";
import { api, ApiError } from "@/lib/api";
import { getSportForm } from "@/lib/sportForms";
import { cn } from "@/lib/utils";

const inputClass =
  "h-11 w-full min-w-0 rounded-xl border border-foreground/15 bg-white px-3 outline-none focus:border-primary focus:ring-3 focus:ring-primary/15";
const labelClass = "mb-2 block text-sm font-medium";

function currentLocalTime() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
}

export default function LogActivityPage() {
  const navigate = useNavigate();
  const [sports, setSports] = useState<Sport[]>([]);
  const [sportId, setSportId] = useState("run");
  const [routes, setRoutes] = useState<RouteRow[]>([
    { id: 1, grade: "", attempts: "1" },
  ]);
  const [defaultStart] = useState(currentLocalTime);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const sportForm = getSportForm(sportId);

  useEffect(() => {
    window.scrollTo(0, 0);
    api<Sport[]>("/api/sports")
      .then(setSports)
      .catch(() => setError("Couldn't load the sports. Is the backend running?"));
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const form = new FormData(e.currentTarget);
    const text = (name: string) => String(form.get(name) ?? "").trim();

    const startedAt = new Date(text("started_at"));
    if (startedAt > new Date()) {
      setError("The start time can't be in the future");
      return;
    }

    const duration =
      Number(text("hours")) * 3600 +
      Number(text("minutes")) * 60 +
      Number(text("seconds"));
    if (duration <= 0) {
      setError("Enter how long the activity took");
      return;
    }

    const details: Record<string, unknown> = {};
    for (const field of sportForm.fields) {
      const value = text(field.key);
      if (value) details[field.key] = field.type === "number" ? Number(value) : value;
    }

    const climbed = routes.filter((row) => row.grade.trim());
    if (sportForm.hasRoutes && climbed.length > 0) {
      details.routes = climbed.map((row) => ({
        grade: row.grade.trim(),
        attempts: Number(row.attempts) || 1,
      }));
    }

    const distance = text("distance");
    const elevation = text("elevation");
    const metres = sportForm.distanceUnit === "km" ? 1000 : 1;

    setSaving(true);
    try {
      const activity = await api<Activity>("/api/activities", {
        method: "POST",
        body: JSON.stringify({
          sport_id: sportId,
          started_at: startedAt.toISOString(),
          duration_seconds: duration,
          distance_m: distance ? Math.round(Number(distance) * metres) : null,
          elevation_gain_m: elevation ? Math.round(Number(elevation)) : null,
          details,
        }),
      });
      navigate(`/dashboard/${activity.activity_id}`);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
        return;
      }
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-3xl pb-10">
      <h1 className="mb-6 text-5xl leading-tight font-light">
        Log an <span className="font-medium text-primary">activity</span>
      </h1>

      <form
        onSubmit={handleSubmit}
        className="rounded-[2rem] bg-white p-6 shadow-[0_12px_40px_rgb(20_83_45/0.15)] md:p-8"
      >
        <fieldset>
          <legend className={labelClass}>Sport</legend>
          <div className="flex flex-wrap gap-2">
            {sports.map((sport) => (
              <button
                key={sport.sport_id}
                type="button"
                aria-pressed={sport.sport_id === sportId}
                onClick={() => setSportId(sport.sport_id)}
                className={cn(
                  "h-11 cursor-pointer rounded-full px-5 text-sm font-medium transition-colors",
                  sport.sport_id === sportId
                    ? "bg-primary text-primary-foreground"
                    : "bg-foreground/5 hover:bg-foreground/10",
                )}
              >
                {sport.name}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="started_at" className={labelClass}>
              Start time
            </label>
            <input
              id="started_at"
              name="started_at"
              type="datetime-local"
              defaultValue={defaultStart}
              required
              className={inputClass}
            />
          </div>

          <fieldset>
            <legend className={labelClass}>Duration</legend>
            <div className="flex gap-2">
              <input name="hours" type="number" min={0} placeholder="Hrs" aria-label="Hours" className={inputClass} />
              <input name="minutes" type="number" min={0} max={59} placeholder="Min" aria-label="Minutes" className={inputClass} />
              <input name="seconds" type="number" min={0} max={59} placeholder="Sec" aria-label="Seconds" className={inputClass} />
            </div>
          </fieldset>
        </div>

        <div key={sportId} className="mt-6 grid gap-6 sm:grid-cols-2">
          {sportForm.distanceUnit && (
            <div>
              <label htmlFor="distance" className={labelClass}>
                Distance ({sportForm.distanceUnit})
              </label>
              <input
                id="distance"
                name="distance"
                type="number"
                min={0}
                step={sportForm.distanceUnit === "km" ? 0.01 : 1}
                className={inputClass}
              />
            </div>
          )}

          {sportForm.elevationLabel && (
            <div>
              <label htmlFor="elevation" className={labelClass}>
                {sportForm.elevationLabel}
              </label>
              <input id="elevation" name="elevation" type="number" min={0} className={inputClass} />
            </div>
          )}

          {sportForm.fields.map((field) => (
            <div key={field.key}>
              <label htmlFor={field.key} className={labelClass}>
                {field.label}
              </label>
              {field.type === "select" ? (
                <select id={field.key} name={field.key} className={inputClass}>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={field.key}
                  name={field.key}
                  type={field.type}
                  min={field.type === "number" ? 0 : undefined}
                  placeholder={field.placeholder}
                  className={inputClass}
                />
              )}
            </div>
          ))}

          {sportForm.hasRoutes && (
            <ClimbRoutesInput
              routes={routes}
              onChange={setRoutes}
              inputClass={inputClass}
            />
          )}
        </div>

        {error && (
          <p role="alert" className="mt-6 text-sm text-destructive">
            {error}
          </p>
        )}

        <div className="mt-8 flex items-center justify-end gap-6">
          <Link to="/dashboard" className="text-sm font-medium hover:underline">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving || sports.length === 0}
            className="h-11 cursor-pointer rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save activity"}
          </button>
        </div>
      </form>
    </div>
  );
}