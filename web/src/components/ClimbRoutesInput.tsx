import { Plus, X } from "lucide-react";

export type RouteRow = { id: number; grade: string; attempts: string };

type ClimbRoutesInputProps = {
  routes: RouteRow[];
  onChange: (routes: RouteRow[]) => void;
  inputClass: string;
};

export default function ClimbRoutesInput({
  routes,
  onChange,
  inputClass,
}: ClimbRoutesInputProps) {
  function update(id: number, change: Partial<RouteRow>) {
    onChange(routes.map((row) => (row.id === id ? { ...row, ...change } : row)));
  }

  function add() {
    const id = Math.max(0, ...routes.map((row) => row.id)) + 1;
    onChange([...routes, { id, grade: "", attempts: "1" }]);
  }

  return (
    <fieldset className="sm:col-span-2">
      <legend className="mb-2 text-sm font-medium">Routes and attempts</legend>
      <div className="flex flex-col gap-2">
        {routes.map((row) => (
          <div key={row.id} className="flex items-center gap-2">
            <input
              aria-label="Grade"
              placeholder="Grade"
              value={row.grade}
              onChange={(e) => update(row.id, { grade: e.target.value })}
              className={inputClass}
            />
            <input
              aria-label="Attempts"
              type="number"
              min={1}
              value={row.attempts}
              onChange={(e) => update(row.id, { attempts: e.target.value })}
              className={inputClass}
            />
            <button
              type="button"
              aria-label="Remove route"
              onClick={() => onChange(routes.filter((r) => r.id !== row.id))}
              className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-foreground/5"
            >
              <X className="size-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={add}
          className="flex w-fit cursor-pointer items-center gap-1.5 py-2 text-sm font-medium text-primary hover:underline"
        >
          <Plus className="size-4" />
          Add a route
        </button>
      </div>
    </fieldset>
  );
}