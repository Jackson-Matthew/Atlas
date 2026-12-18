import { useOutletContext } from "react-router";
import DashboardCard from "@/components/DashboardCard";
import type { User } from "@/lib/api";

export default function DashboardPage() {
  const user = useOutletContext<User>();

  return (
    <div className="flex h-full flex-col gap-6">
      <h1 className="truncate text-5xl leading-tight font-light">
        Hey, <span className="font-medium text-primary">{user.username}</span>
      </h1>

      <div className="grid min-h-0 flex-1 gap-5 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        <div className="grid min-h-0 gap-5 sm:grid-cols-2 lg:grid-cols-[3fr_3fr_2.3fr] lg:grid-rows-[1fr_1fr_1.3fr]">
          <DashboardCard title="Explore nearby" to="/explore" color="green" from="bottom" className="lg:row-span-2" />
          <DashboardCard title="My stats" to="/stats" color="gold" from="bottom-left" className="lg:row-span-2" />
          <DashboardCard title="Log an activity" to="/log-activity" color="green" from="right" />
          <DashboardCard title="Upload an activity" to="/upload-activity" color="gold" from="bottom-right" />
          <DashboardCard title="Recent routes" to="/routes" color="gold" from="right" className="sm:col-span-2 lg:col-span-3" /> 
        </div>
          <DashboardCard title="My activity" to="/activity" color="green" from="bottom-right" />
      </div>
    </div>
  );
}