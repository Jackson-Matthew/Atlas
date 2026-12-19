import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { cn } from "@/lib/utils";
import { api, ApiError, type User } from "@/lib/api";
import DashboardNav from "@/components/DashboardNav";
import Footer from "@/components/Footer";

const pageBackground = "#f1f0ec";

export default function AppLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
const canScroll = pathname === "/log-activity" || pathname.endsWith("/edit");
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<User>("/api/auth/me")
      .then(setUser)
      .catch((err) => {
        if (err instanceof ApiError && [401, 404].includes(err.status)) {
          localStorage.removeItem("token");
          navigate("/login", { replace: true });
          return;
        }
        setError("Couldn't reach Atlas. Is the backend running?");
      });
  }, [navigate]);

  return (
    <>
      <div className="fixed inset-0 -z-10" style={{ background: pageBackground }} />

      {user ? (
  <>
    <div
  className={cn(
    "flex min-h-svh flex-col px-6 py-5 md:px-12",
    !canScroll && "lg:h-svh lg:min-h-[700px]",
  )}
>
      <DashboardNav user={user} />

      <main className="min-h-0 flex-1">
        <Outlet context={user} />
      </main>
    </div>

    <Footer />
  </>
) : (
        <div className="flex min-h-svh items-center justify-center text-muted-foreground">
          {error || "Loading..."}
        </div>
      )}
    </>
  );
}