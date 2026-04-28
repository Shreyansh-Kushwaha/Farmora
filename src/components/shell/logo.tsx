import Link from "next/link";
import { Sprout } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className, asLink = true }: { className?: string; asLink?: boolean }) {
  const inner = (
    <span className={cn("flex items-center gap-2 font-display font-semibold tracking-tight", className)}>
      <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-leaf-500 to-leaf-700 text-white shadow-soft">
        <Sprout className="h-4 w-4" />
      </span>
      <span className="text-base">Smart Farming Advisor</span>
    </span>
  );
  if (!asLink) return inner;
  return (
    <Link href="/" className="outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md">
      {inner}
    </Link>
  );
}
