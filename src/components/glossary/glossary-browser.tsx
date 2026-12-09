"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { GlossaryListItem } from "@/content/glossary-types";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export function GlossaryBrowser({ items }: { items: GlossaryListItem[] }) {
  const inputId = useId();
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!needle) return items;
    return items.filter((item) =>
      [item.term, ...item.aliases, item.shortDefinition].some((text) =>
        text.toLowerCase().includes(needle),
      ),
    );
  }, [items, needle]);

  const groups = useMemo(() => {
    const byLetter = new Map<string, GlossaryListItem[]>();
    for (const item of matches) {
      const list = byLetter.get(item.letter);
      if (list) list.push(item);
      else byLetter.set(item.letter, [item]);
    }
    return [...byLetter.entries()];
  }, [matches]);

  const available = new Set(groups.map(([letter]) => letter));

  return (
    <div>
      <div className="relative">
        <label htmlFor={inputId} className="sr-only">
          Search the glossary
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
          placeholder="Search terms, for example PCR or spread"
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

      <p role="status" className="mt-4 text-sm text-muted">
        {matches.length === 0
          ? `No terms match “${query.trim()}”.`
          : needle
            ? `Showing ${matches.length} of ${items.length} terms`
            : `${items.length} ${items.length === 1 ? "term" : "terms"}`}
      </p>

      <nav aria-label="Glossary alphabet" className="mt-6">
        <ul className="flex flex-wrap gap-1.5">
          {ALPHABET.map((letter) => (
            <li key={letter}>
              {available.has(letter) ? (
                <a
                  href={`#letter-${letter}`}
                  className="inline-flex size-9 items-center justify-center rounded-lg border bg-surface text-sm font-semibold transition-colors hover:border-primary/60 hover:text-primary"
                >
                  {letter}
                </a>
              ) : (
                <span className="inline-flex size-9 items-center justify-center rounded-lg border border-transparent text-sm text-muted/40">
                  <span className="sr-only">No terms starting with {letter}</span>
                  <span aria-hidden="true">{letter}</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-10 space-y-10">
        {groups.map(([letter, entries]) => (
          <section
            key={letter}
            id={`letter-${letter}`}
            aria-labelledby={`heading-${letter}`}
            className="scroll-mt-24"
          >
            <h2
              id={`heading-${letter}`}
              className="border-b pb-2 text-2xl font-bold text-primary"
            >
              {letter}
            </h2>
            <ul className="divide-y">
              {entries.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/resources/glossary/${item.slug}`}
                    className="group block py-4"
                  >
                    <span className="font-semibold transition-colors group-hover:text-primary">
                      {item.term}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">
                      {item.shortDefinition}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}