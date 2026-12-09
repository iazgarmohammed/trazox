"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { SearchItem, SearchType } from "@/lib/search-types";
import { cn } from "@/lib/utils";

const MAX_RESULTS = 40;

const FILTERS: { value: "all" | SearchType; label: string }[] = [
  { value: "all", label: "All" },
  { value: "lesson", label: "Lessons" },
  { value: "glossary", label: "Glossary" },
  { value: "article", label: "Articles" },
  { value: "market", label: "Markets" },
  { value: "guide", label: "Guides" },
];

const TYPE_LABEL: Record<SearchType, string> = {
  lesson: "Lesson",
  glossary: "Glossary",
  article: "Article",
  market: "Market",
  guide: "Guide",
};

/** Every word must match somewhere, otherwise the item is excluded (score 0). */
function scoreItem(item: SearchItem, tokens: string[]): number {
  const title = item.title.toLowerCase();
  const keywords = item.keywords.join(" ").toLowerCase();
  const meta = item.meta.toLowerCase();
  const description = item.description.toLowerCase();

  let total = 0;
  for (const token of tokens) {
    let points = 0;
    if (title.includes(token)) points += title.startsWith(token) ? 9 : 6;
    if (keywords.includes(token)) points += 4;
    if (meta.includes(token)) points += 2;
    if (description.includes(token)) points += 1;
    if (points === 0) return 0;
    total += points;
  }
  return total;
}

export function SearchBrowser({ items }: { items: SearchItem[] }) {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | SearchType>("all");

  const tokens = useMemo(
    () => query.trim().toLowerCase().split(/\s+/).filter(Boolean),
    [query],
  );

  const scored = useMemo(() => {
    if (tokens.length === 0) return [];
    return items
      .map((item) => ({ item, score: scoreItem(item, tokens) }))
      .filter((entry) => entry.score > 0)
      .sort(
        (a, b) =>
          b.score - a.score ||
          a.item.title.localeCompare(b.item.title, "en", { sensitivity: "base" }),
      );
  }, [items, tokens]);

  const counts = useMemo(() => {
    const result: Record<"all" | SearchType, number> = {
      all: scored.length,
      lesson: 0,
      glossary: 0,
      article: 0,
      market: 0,
      guide: 0,
    };
    for (const entry of scored) result[entry.item.type]++;
    return result;
  }, [scored]);

  const totals = useMemo(() => {
    const result: Record<SearchType, number> = {
      lesson: 0,
      glossary: 0,
      article: 0,
      market: 0,
      guide: 0,
    };
    for (const item of items) result[item.type]++;
    return result;
  }, [items]);

  const visible = scored.filter((entry) => filter === "all" || entry.item.type === filter);
  const shown = visible.slice(0, MAX_RESULTS);
  const searching = tokens.length > 0;

  const pillClass =
    "inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors";

  return (
    <div>
      <div className="relative">
        <label htmlFor={inputId} className="sr-only">
          Search lessons, glossary terms, articles, markets and guides
        </label>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted"
        />
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search, for example stop-loss or implied volatility"
          autoComplete="off"
          autoFocus
          className="h-12 w-full rounded-xl border bg-surface pr-12 pl-12 text-base placeholder:text-muted [&::-webkit-search-cancel-button]:appearance-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute top-1/2 right-2 inline-flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>

      {searching && (
        <div role="group" aria-label="Filter by type" className="mt-5 flex flex-wrap gap-2">
          {FILTERS.map((entry) => (
            <button
              key={entry.value}
              type="button"
              aria-pressed={filter === entry.value}
              onClick={() => setFilter(entry.value)}
              className={cn(
                pillClass,
                filter === entry.value
                  ? "border-primary bg-primary text-charcoal"
                  : "bg-surface hover:border-primary/60",
              )}
            >
              {entry.label}
              <span className="text-xs font-medium opacity-80">{counts[entry.value]}</span>
            </button>
          ))}
        </div>
      )}

      <p role="status" className="mt-5 text-sm text-muted">
        {!searching
          ? `Search ${totals.lesson} lessons, ${totals.glossary} glossary terms, ${totals.article} articles, ${totals.market} market pages and ${totals.guide} guides.`
          : visible.length === 0
            ? `No results for “${query.trim()}”. Try fewer or different words.`
            : visible.length > MAX_RESULTS
              ? `Showing the first ${MAX_RESULTS} of ${visible.length} results. Add a word to narrow them.`
              : `${visible.length} ${visible.length === 1 ? "result" : "results"}`}
      </p>

      {shown.length > 0 && (
        <ul className="mt-6 divide-y overflow-hidden rounded-2xl border bg-surface">
          {shown.map(({ item }) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group block px-5 py-4 transition-colors hover:bg-surface-hover sm:px-6"
              >
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <Badge variant="outline" className="px-2.5 py-0.5 text-[10px]">
                    {TYPE_LABEL[item.type]}
                  </Badge>
                  <span className="text-xs text-muted">{item.meta}</span>
                </span>
                <span className="mt-2 block font-semibold transition-colors group-hover:text-primary">
                  {item.title}
                </span>
                <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-muted">
                  {item.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}