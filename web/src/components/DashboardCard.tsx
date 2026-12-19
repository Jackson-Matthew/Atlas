import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

const colors = {
  gold: { strong: "#ffffff", soft: "#ffffff" },
  green: { strong: "#ffffff", soft: "#ffffff" },
};

const directions = {
  bottom: { angle: "180deg", corner: "30% 125%" },
  "bottom-left": { angle: "200deg", corner: "0% 115%" },
  "bottom-right": { angle: "160deg", corner: "100% 115%" },
  right: { angle: "110deg", corner: "110% 100%" },
};

type DashboardCardProps = {
  title: string;
  color?: keyof typeof colors;
  from?: keyof typeof directions;
  className?: string;
  children?: ReactNode;
  to?: string;
};

export default function DashboardCard({
  title,
  color = "gold",
  from = "bottom",
  className,
  children,
  to,
}: DashboardCardProps) {
  const { strong, soft } = colors[color];
  const { angle, corner } = directions[from];

  return (
    <section
      className={cn(
        "flex min-h-40 flex-col rounded-[2rem] p-6 shadow-[0_12px_40px_rgb(20_83_45/0.30)] lg:min-h-0",
        className,
      )}
      style={{
        background: [
          `radial-gradient(120% 80% at ${corner}, ${strong}, transparent)`,
          `linear-gradient(${angle}, rgb(255 255 255 / 0.92) 30%, ${soft})`,
        ].join(", "),
      }}
    >
     <div className="flex items-start justify-between gap-3">
 <h2 className="min-w-0 text-xl font-medium wrap-anywhere">{title}</h2>
  {to && (
    <Link
      to={to}
      aria-label={`Open ${title}`}
      className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-foreground shadow-md transition-colors hover:bg-primary hover:text-primary-foreground"
    >
      <ArrowUpRight className="size-5" />
    </Link>
  )}
</div>
      {children}
    </section>
  );
}