import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="TRAZOX home"
      className={cn(
        "inline-flex items-center text-xl font-bold tracking-[0.18em] text-foreground",
        className,
      )}
    >
      TRAZO<span className="text-primary">X</span>
    </Link>
  );
}