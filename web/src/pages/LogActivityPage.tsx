import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router";
import ActivityForm from "@/components/ActivityForm";
import type { Activity, Sport } from "@/lib/activities";
import { api } from "@/lib/api";

// Used for both logging a new activity and editing a saved one
export default function LogActivityPage() {
  const { activityId } = useParams();
  const backTo: string = useLocation().state?.backTo ?? "/dashboard";
  const [sports, setSports] = useState<Sport[]>([]);
  const [activity, setActivity] = useState<Activity>();
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    window.scrollTo(0, 0);
    Promise.all([
      api<Sport[]>("/api/sports"),
      activityId ? api<Activity>(`/api/activities/${activityId}`) : undefined,
    ])
      .then(([sports, activity]) => {
        setSports(sports);
        setActivity(activity);
        setMessage("");
      })
      .catch((err) =>
        setMessage(err instanceof Error ? err.message : "Something went wrong"),
      );
  }, [activityId]);

  return (
    <div className="mx-auto w-full max-w-3xl pb-10">
      <h1 className="mb-6 text-5xl leading-tight font-light">
        {activityId ? "Edit" : "Log an"}{" "}
        <span className="font-medium text-primary">activity</span>
      </h1>

      {message ? (
        <p className="text-muted-foreground">{message}</p>
      ) : (
        <ActivityForm sports={sports} activity={activity} backTo={backTo} />
      )}
    </div>
  );
}
