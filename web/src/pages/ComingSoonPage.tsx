import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";

export default function ComingSoonPage({ title }: { title: string }) {
  return (
    <div className="flex h-full min-h-80 flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-5xl font-light">{title}</h1>
      <p className="text-muted-foreground">We're still building this page.</p>
      <Link to="/dashboard" className={buttonVariants()}>
        Back to dashboard
      </Link>
    </div>
  );
}