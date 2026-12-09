import Link from "next/link";
import { Search } from "lucide-react";

export function SearchLink() {
  return (
    <Link
      href="/search"
      aria-label="Search TRAZOX"
      className="inline-flex size-10 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
    >
      <Search aria-hidden="true" className="size-5" />
    </Link>
  );
}