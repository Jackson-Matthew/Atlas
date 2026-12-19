import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router";
import ActivityBreakdown from "@/components/ActivityBreakdown";
import ActivityList from "@/components/ActivityList";
import DashboardCard from "@/components/DashboardCard";
import type { Activity, Sport } from "@/lib/activities";
import { api, type User } from "@/lib/api";
import WeekStats from "@/components/WeekStats";

export default function DashboardPage() {
  const user = useOutletContext<User>();
  const { activityId } = useParams();
  const navigate = useNavigate();
  const [sports, setSports] = useState<Sport[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    Promise.all([
      api<Sport[]>("/api/sports"),
      api<Activity[]>("/api/activities?limit=10"),
    ])
      .then(([sports, activities]) => {
        setSports(sports);
        setActivities(activities);
        setMessage(activities.length === 0 ? "No activities yet." : "");
      })
      .catch(() => setMessage("Couldn't load your activities."));
  }, []);

  function handleDeleted(id: string) {
    const remaining = activities.filter((item) => item.activity_id !== id);
    setActivities(remaining);
    if (remaining.length === 0) setMessage("No activities yet.");
    navigate("/dashboard");
  }

  return (
    <div className="flex h-full flex-col gap-6">
      <h1 className="truncate text-5xl leading-tight font-light">
        Hey, <span className="font-medium text-primary">{user.username}</span>
      </h1>

      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)]">
        {activityId ? (
          <ActivityBreakdown
            key={activityId}
            activityId={activityId}
            sports={sports}
            backTo="/dashboard"
            onDeleted={handleDeleted}
          />
        ) : (
         <div className="grid min-h-0 gap-5 sm:grid-cols-2 lg:grid-cols-[minmax(0,3fr)_minmax(0,3fr)_minmax(0,2.3fr)] lg:grid-rows-[1fr_1fr_1.3fr]">
            <DashboardCard title="Explore nearby" to="/explore" color="green" from="bottom" className="lg:row-span-2" />
            <DashboardCard title="My stats" to="/stats" color="gold" from="bottom-left" className="lg:row-span-2">
  <WeekStats />
</DashboardCard>
            <DashboardCard title="Log an activity" to="/log-activity" color="green" from="right">
  <p className="mt-auto text-sm text-muted-foreground">Add something you've done.</p>
</DashboardCard>
            <DashboardCard title="Upload an activity" to="/upload-activity" color="gold" from="bottom-right" />
            <DashboardCard title="Recent routes" to="/routes" color="gold" from="right" className="sm:col-span-2 lg:col-span-3" />
          </div>
        )}

        <DashboardCard
          title="My activity"
          to="/activities"
          color="green"
          from="bottom-right"
          className={activityId ? "hidden lg:flex" : undefined}
        >
          <ActivityList
            activities={activities}
            sports={sports}
            selectedId={activityId}
            message={message}
          />
        </DashboardCard>
      </div>
    </div>
  );
}