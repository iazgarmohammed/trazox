import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ArticleListItem } from "@/content/article-types";
import { formatDate } from "@/lib/format";

export function ArticleCard({ item }: { item: ArticleListItem }) {
  return (
    <Link
      href={`/resources/articles/${item.slug}`}
      className="group flex h-full flex-col rounded-2xl border bg-surface p-5 transition-colors hover:border-primary/50 hover:bg-surface-hover sm:p-6"
    >
      <Badge className="self-start">{item.categoryLabel}</Badge>
      <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {item.description}
      </p>
      <span className="mt-5 flex items-center justify-between gap-3 text-xs text-muted">
        <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden="true" className="size-3.5" />
            {item.readingMinutes} min read
          </span>
          <time dateTime={item.publishedAt}>{formatDate(item.publishedAt)}</time>
        </span>
        <ArrowRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}