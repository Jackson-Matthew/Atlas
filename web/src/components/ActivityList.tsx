import { Link } from "react-router";
import {
  formatDate,
  getMainNumber,
  getSportName,
  type Activity,
  type Sport,
} from "@/lib/activities";
import { cn } from "@/lib/utils";

type ActivityListProps = {
  activities: Activity[];
  sports: Sport[];
  selectedId?: string;
  message: string;
};

export default function ActivityList({
  activities,
  sports,
  selectedId,
  message,
}: ActivityListProps) {
  if (message) {
    return (
      <p className="my-auto py-10 text-center text-muted-foreground">{message}</p>
    );
  }

  return (
    <ul className="-mx-3 mt-4 flex-1 divide-y divide-foreground/10 lg:min-h-0 lg:overflow-y-auto [scrollbar-width:thin]">
      {activities.map((activity) => {
        const selected = activity.activity_id === selectedId;

        return (
          <li key={activity.activity_id}>
            <Link
              to={`/dashboard/${activity.activity_id}`}
              aria-current={selected ? "true" : undefined}
              className={cn(
                "flex items-center justify-between gap-4 rounded-2xl px-3 py-3.5 transition-colors hover:bg-foreground/5",
                selected && "bg-primary text-primary-foreground hover:bg-primary",
              )}
            >
              <span>
                <span className="block font-medium">
                  {getSportName(sports, activity.sport_id)}
                </span>
                <span className="block text-sm opacity-60">
                  {formatDate(activity.started_at)}
                </span>
              </span>
              <span className="text-2xl font-light whitespace-nowrap">
                {getMainNumber(activity)}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}