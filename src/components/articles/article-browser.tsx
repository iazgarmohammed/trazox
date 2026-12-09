"use client";

import { useId, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { ArticleListItem, CategoryCount } from "@/content/article-types";
import { cn } from "@/lib/utils";
import { ArticleCard } from "./article-card";

type ArticleBrowserProps = {
  items: ArticleListItem[];
  categories: CategoryCount[];
};

export function ArticleBrowser({ items, categories }: ArticleBrowserProps) {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");

  const needle = query.trim().toLowerCase();
  const isFiltering = needle !== "" || category !== "all";

  const results = useMemo(
    () =>
      items.filter((item) => {
        if (category !== "all" && item.category !== category) return false;
        if (!needle) return true;
        return [item.title, item.description, item.categoryLabel, ...item.tags].some(
          (text) => text.toLowerCase().includes(needle),
        );
      }),
    [items, category, needle],
  );

  const featured = isFiltering ? [] : items.filter((item) => item.featured).slice(0, 3);
  const featuredSlugs = new Set(featured.map((item) => item.slug));
  const rest = isFiltering
    ? results
    : items.filter((item) => !featuredSlugs.has(item.slug));

  function clearFilters() {
    setQuery("");
    setCategory("all");
  }

  const pillClass =
    "inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors";

  return (
    <div>
      <div className="relative">
        <label htmlFor={inputId} className="sr-only">
          Search articles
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
          placeholder="Search articles, for example options or risk"
          autoComplete="off"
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

      <div role="group" aria-label="Filter by category" className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={category === "all"}
          onClick={() => setCategory("all")}
          className={cn(
            pillClass,
            category === "all"
              ? "border-primary bg-primary text-charcoal"
              : "bg-surface hover:border-primary/60",
          )}
        >
          All
          <span className="text-xs font-medium opacity-80">{items.length}</span>
        </button>
        {categories.map((entry) => (
          <button
            key={entry.slug}
            type="button"
            aria-pressed={category === entry.slug}
            onClick={() => setCategory(entry.slug)}
            className={cn(
              pillClass,
              category === entry.slug
                ? "border-primary bg-primary text-charcoal"
                : "bg-surface hover:border-primary/60",
            )}
          >
            {entry.label}
            <span className="text-xs font-medium opacity-80">{entry.count}</span>
          </button>
        ))}
      </div>

      <p role="status" className="mt-5 text-sm text-muted">
        {isFiltering
          ? results.length === 0
            ? "No articles match your search."
            : `Showing ${results.length} of ${items.length} articles`
          : `${items.length} ${items.length === 1 ? "article" : "articles"}`}
      </p>

      {featured.length > 0 && (
        <section aria-labelledby="featured-heading" className="mt-10">
          <h2 id="featured-heading" className="text-2xl font-bold">
            Featured articles
          </h2>
          <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => (
              <li key={item.slug}>
                <ArticleCard item={item} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {rest.length > 0 && (
        <section aria-labelledby="latest-heading" className="mt-10">
          <h2 id="latest-heading" className="text-2xl font-bold">
            {isFiltering ? "Results" : "Latest articles"}
          </h2>
          <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((item) => (
              <li key={item.slug}>
                <ArticleCard item={item} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {isFiltering && results.length === 0 && (
        <div className="mt-6">
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex h-10 cursor-pointer items-center rounded-lg border bg-surface px-4 text-sm font-semibold transition-colors hover:border-primary/60"
          >
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}