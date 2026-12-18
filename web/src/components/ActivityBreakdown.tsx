import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import DashboardCard from "@/components/DashboardCard";
import {
  formatDate,
  getClimbRoutes,
  getSportName,
  getStats,
  type Activity,
  type Sport,
} from "@/lib/activities";
import { api } from "@/lib/api";

type ActivityBreakdownProps = {
  activityId: string;
  sports: Sport[];
};

export default function ActivityBreakdown({
  activityId,
  sports,
}: ActivityBreakdownProps) {
  const [activity, setActivity] = useState<Activity | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    api<Activity>(`/api/activities/${activityId}`)
      .then(setActivity)
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Something went wrong"),
      );
  }, [activityId]);

  const routes = activity ? getClimbRoutes(activity) : [];

  return (
    <DashboardCard
      title={activity ? getSportName(sports, activity.sport_id) : "Activity"}
    >
      <Link
        to="/dashboard"
        className="order-first mb-5 flex w-fit items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft className="size-4" />
        Back to dashboard
      </Link>

      {!activity && (
        <p className="mt-2 text-muted-foreground">{error || "Loading..."}</p>
      )}

      {activity && (
        <div className="flex-1 lg:min-h-0 lg:overflow-y-auto [scrollbar-width:thin]">
          <p className="text-muted-foreground">
            {formatDate(activity.started_at)}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3">
            {getStats(activity).map((stat) => (
              <div key={stat.label}>
                <dt className="text-sm text-muted-foreground">{stat.label}</dt>
                <dd className="mt-1 text-2xl font-light md:text-3xl">{stat.value}</dd>
              </div>
            ))}
          </dl>

          {routes.length > 0 && (
            <>
              <h3 className="mt-10 font-medium">Routes climbed</h3>
              <ul className="mt-2 divide-y divide-foreground/10">
                {routes.map((route, index) => (
                  <li key={index} className="flex justify-between py-3">
                    <span>{route.grade}</span>
                    <span className="text-muted-foreground">
                      {route.attempts}{" "}
                      {route.attempts === 1 ? "attempt" : "attempts"}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </DashboardCard>
  );
}