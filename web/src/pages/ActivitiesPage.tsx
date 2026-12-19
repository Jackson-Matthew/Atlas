import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router";
import ActivityBreakdown from "@/components/ActivityBreakdown";
import ActivityList from "@/components/ActivityList";
import DashboardCard from "@/components/DashboardCard";
import type { Activity, Sport } from "@/lib/activities";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 20;

function loadActivities(sportId: string, offset: number) {
  const query = new URLSearchParams({
    limit: String(PAGE_SIZE),
    offset: String(offset),
  });
  if (sportId) query.set("sport", sportId);
  return api<Activity[]>(`/api/activities?${query}`);
}

export default function ActivitiesPage() {
  const navigate = useNavigate();
  const { activityId } = useParams();
  const [sports, setSports] = useState<Sport[]>([]);
  const [sportId, setSportId] = useState(""); // Empty means every sport
  const [activities, setActivities] = useState<Activity[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    api<Sport[]>("/api/sports")
      .then(setSports)
      .catch(() => setStatus("error"));
  }, []);

  useEffect(() => {
    let ignore = false; // Skips an old answer if the filter changes again

    loadActivities(sportId, 0)
      .then((page) => {
        if (ignore) return;
        setActivities(page);
        setHasMore(page.length === PAGE_SIZE);
        setStatus("ready");
      })
      .catch(() => {
        if (!ignore) setStatus("error");
      });

    return () => {
      ignore = true;
    };
  }, [sportId]);

  function chooseSport(id: string) {
    if (id === sportId) return;
    setStatus("loading");
    setHasMore(false);
    setSportId(id);
    if (activityId) navigate("/activities");
  }

  async function loadMore() {
    setLoadingMore(true);
    try {
      const page = await loadActivities(sportId, activities.length);
      setActivities([...activities, ...page]);
      setHasMore(page.length === PAGE_SIZE);
    } catch {
      setStatus("error");
    }
    setLoadingMore(false);
  }

  function handleDeleted(id: string) {
    setActivities((list) => list.filter((item) => item.activity_id !== id));
    navigate("/activities");
  }

  let message = "";
  if (status === "loading") message = "Loading...";
  else if (status === "error") message = "Couldn't load your activities.";
  else if (activities.length === 0) message = "No activities yet.";

  return (
    <div className="flex h-full flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-5xl leading-tight font-light">
          My <span className="font-medium text-primary">activities</span>
        </h1>
        <Link
          to="/log-activity"
          state={{ backTo: "/activities" }}
          className="flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
        >
          <Plus className="size-4" />
          Log an activity
        </Link>
      </div>

      <div role="group" aria-label="Filter by sport" className="flex flex-wrap gap-2">
        {[{ sport_id: "", name: "All" }, ...sports].map((sport) => (
          <button
            key={sport.sport_id}
            type="button"
            aria-pressed={sport.sport_id === sportId}
            onClick={() => chooseSport(sport.sport_id)}
            className={cn(
              "h-10 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors",
              sport.sport_id === sportId
                ? "bg-primary text-primary-foreground"
                : "bg-white hover:bg-foreground/10",
            )}
          >
            {sport.name}
          </button>
        ))}
      </div>

      <div
        className={cn(
          "grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] gap-5 lg:grid-rows-[minmax(0,1fr)]",
          activityId && "lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]",
        )}
      >
        {activityId && (
          <ActivityBreakdown
            key={activityId}
            activityId={activityId}
            sports={sports}
            backTo="/activities"
            onDeleted={handleDeleted}
          />
        )}

        <DashboardCard
          title={sports.find((sport) => sport.sport_id === sportId)?.name ?? "All sports"}
          className={activityId ? "hidden lg:flex" : undefined}
        >
          <ActivityList
            activities={activities}
            sports={sports}
            selectedId={activityId}
            message={message}
            basePath="/activities"
          />
          {hasMore && !message && (
            <button
              type="button"
              onClick={loadMore}
              disabled={loadingMore}
              className="mx-auto mt-4 h-10 shrink-0 cursor-pointer rounded-full bg-foreground/5 px-5 text-sm font-medium transition-colors hover:bg-foreground/10 disabled:opacity-50"
            >
              {loadingMore ? "Loading..." : "Load more"}
            </button>
          )}
        </DashboardCard>
      </div>
    </div>
  );
}
