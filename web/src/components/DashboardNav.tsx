import { LogOut, Users } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router";
import Logo from "@/components/Logo";
import type { User } from "@/lib/api";
import { cn } from "@/lib/utils";

const links = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "Activities", to: "/activities" },
  { label: "Stats", to: "/stats" },
];

const glass = "border border-white/80 bg-white/60 shadow-md shadow-primary/10 backdrop-blur-md";
const button = cn(
  glass,
  "flex h-12 min-w-12 items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors hover:bg-white",
);

export default function DashboardNav({ user }: { user: User }) {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <header className="mb-6 flex shrink-0 flex-wrap items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
      <Link to="/dashboard" className="flex items-center gap-3">
        <Logo className="size-12" />
        <span className="text-2xl font-bold text-primary">Atlas</span>
      </Link>

      <nav className={cn(glass, "order-last flex w-full rounded-full p-1 lg:order-none lg:w-auto")}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              cn(
                "flex h-10 flex-1 items-center justify-center rounded-full px-6 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground/70 hover:text-primary",
              )
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-2 lg:justify-self-end">
        <Link to="/community" aria-label="Atlas community" className={cn(button, "xl:px-5")}>
          <Users className="size-5 text-primary" />
          <span className="hidden xl:inline">Atlas community</span>
        </Link>

        <Link to="/profile" aria-label="My Profile" className={cn(button, "xl:pr-5 xl:pl-2")}>
          <span className="flex size-8 items-center justify-center rounded-full bg-gold font-semibold text-primary uppercase">
            {user.username[0]}
          </span>
          <span className="hidden xl:inline">My Profile</span>
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          aria-label="Log out"
          title="Log out"
          className={cn(button, "cursor-pointer")}
        >
          <LogOut className="size-5 text-primary" />
        </button>
      </div>
    </header>
  );
}