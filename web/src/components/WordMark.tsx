import { cn } from "@/lib/utils";

export default function Wordmark({ className }: { className?: string }) {
  return (
    <img
      src="/images/wordmark.svg"
      alt="Atlas"
      className={cn("inline-block w-auto", className)}
    />
  );
}