import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import ClimbRoutesInput, { type RouteRow } from "@/components/ClimbRoutesInput";
import { getClimbRoutes, type Activity, type Sport } from "@/lib/activities";
import { api, ApiError } from "@/lib/api";
import { getSportForm, type FormField } from "@/lib/sportForms";
import { cn } from "@/lib/utils";

const inputClass =
  "h-11 w-full min-w-0 rounded-xl border border-foreground/15 bg-white px-3 outline-none focus:border-primary focus:ring-3 focus:ring-primary/15";
const labelClass = "mb-2 block text-sm font-medium";

function toLocalInput(value?: string) {
  const date = value ? new Date(value) : new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}

function getStartRoutes(activity?: Activity): RouteRow[] {
  const saved = activity ? getClimbRoutes(activity) : [];
  if (saved.length === 0) return [{ id: 1, grade: "", attempts: "1" }];
  return saved.map((route, index) => ({
    id: index + 1,
    grade: route.grade,
    attempts: String(route.attempts),
  }));
}

// Keeps a saved value in the list even if it isn't one of our options
function getOptions(field: FormField, saved: string) {
  const options = field.options ?? [];
  if (!saved || options.some((option) => option.value === saved)) return options;
  return [{ value: saved, label: saved }, ...options];
}

type ActivityFormProps = {
  sports: Sport[];
  activity?: Activity; // Only when editing
  backTo: string;
};

export default function ActivityForm({ sports, activity, backTo }: ActivityFormProps) {
  const navigate = useNavigate();
  const [sportId, setSportId] = useState(activity?.sport_id ?? "run");
  const [routes, setRoutes] = useState(() => getStartRoutes(activity));
  const [defaultStart] = useState(() => toLocalInput(activity?.started_at));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const sportForm = getSportForm(sportId);
  const metres = sportForm.distanceUnit === "km" ? 1000 : 1;

  // The saved values only fit the sport they were saved with
  const saved = activity?.sport_id === sportId ? activity : undefined;
  const savedDetail = (key: string) => String(saved?.details[key] ?? "");
  const savedSeconds = activity?.duration_seconds;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const form = new FormData(e.currentTarget);
    const text = (name: string) => String(form.get(name) ?? "").trim();

    // The input has no seconds, so keep the original time if it wasn't changed
    const startedAt =
      activity && text("started_at") === defaultStart
        ? new Date(activity.started_at)
        : new Date(text("started_at"));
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

    const details: Record<string, unknown> = { ...saved?.details };
    for (const field of sportForm.fields) {
      const value = text(field.key);
      if (value) details[field.key] = field.type === "number" ? Number(value) : value;
      else delete details[field.key];
    }

    if (sportForm.hasRoutes) {
      const climbed = routes.filter((row) => row.grade.trim());
      if (climbed.length > 0) {
        details.routes = climbed.map((row) => ({
          grade: row.grade.trim(),
          attempts: Number(row.attempts) || 1,
        }));
      } else {
        delete details.routes;
      }
    }

    const distance = text("distance");
    const elevation = text("elevation");

    setSaving(true);
    try {
      const result = await api<Activity>(
        activity ? `/api/activities/${activity.activity_id}` : "/api/activities",
        {
          method: activity ? "PUT" : "POST",
          body: JSON.stringify({
            name: text("name") || null,
            sport_id: sportId,
            started_at: startedAt.toISOString(),
            duration_seconds: duration,
            distance_m: distance ? Math.round(Number(distance) * metres) : null,
            elevation_gain_m: elevation ? Math.round(Number(elevation)) : null,
            details,
          }),
        },
      );
      navigate(`${backTo}/${result.activity_id}`, { replace: Boolean(activity) });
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

      <div className="mt-6">
        <label htmlFor="name" className={labelClass}>
          Name (optional)
        </label>
        <input
          id="name"
          name="name"
          maxLength={100}
          placeholder="Morning run on the promenade"
          defaultValue={activity?.name ?? ""}
          className={inputClass}
        />
      </div>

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
            <input
              name="hours"
              type="number"
              min={0}
              placeholder="Hrs"
              aria-label="Hours"
              defaultValue={savedSeconds && Math.floor(savedSeconds / 3600)}
              className={inputClass}
            />
            <input
              name="minutes"
              type="number"
              min={0}
              max={59}
              placeholder="Min"
              aria-label="Minutes"
              defaultValue={savedSeconds && Math.floor((savedSeconds % 3600) / 60)}
              className={inputClass}
            />
            <input
              name="seconds"
              type="number"
              min={0}
              max={59}
              placeholder="Sec"
              aria-label="Seconds"
              defaultValue={savedSeconds && savedSeconds % 60}
              className={inputClass}
            />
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
              step={1 / metres}
              defaultValue={saved?.distance_m ? saved.distance_m / metres : ""}
              className={inputClass}
            />
          </div>
        )}

        {sportForm.elevationLabel && (
          <div>
            <label htmlFor="elevation" className={labelClass}>
              {sportForm.elevationLabel}
            </label>
            <input
              id="elevation"
              name="elevation"
              type="number"
              min={0}
              defaultValue={saved?.elevation_gain_m ?? ""}
              className={inputClass}
            />
          </div>
        )}

        {sportForm.fields.map((field) => (
          <div key={field.key}>
            <label htmlFor={field.key} className={labelClass}>
              {field.label}
            </label>
            {field.type === "select" ? (
              <select
                id={field.key}
                name={field.key}
                defaultValue={savedDetail(field.key) || undefined}
                className={inputClass}
              >
                {getOptions(field, savedDetail(field.key)).map((option) => (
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
                defaultValue={savedDetail(field.key)}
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
        <Link
          to={activity ? `${backTo}/${activity.activity_id}` : backTo}
          className="text-sm font-medium hover:underline"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={saving}
          className="h-11 cursor-pointer rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-50"
        >
          {saving ? "Saving..." : activity ? "Save changes" : "Save activity"}
        </button>
      </div>
    </form>
  );
}
