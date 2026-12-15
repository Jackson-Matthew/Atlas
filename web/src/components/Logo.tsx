import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/images/logo.png"
      alt="Atlas logo"
     className={cn("aspect-square rounded-xl object-contain", className)}
    />
  );
}