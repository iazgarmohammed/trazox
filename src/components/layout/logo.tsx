
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="TRAZOX home"
      className={cn(
        "inline-flex items-center gap-2.5 text-xl font-bold tracking-[0.18em] text-foreground",
        className,
      )}
    >
      <Image
        src="/logo.png"
        alt=""
        aria-hidden="true"
        width={28}
        height={28}
        priority
        className="size-7 shrink-0 rounded-md object-contain"
      />
      <span>
        TRAZO<span className="text-primary">X</span>
      </span>
    </Link>
  );
}
