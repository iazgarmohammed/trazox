import type { ReactNode } from "react";
import { Check, X } from "lucide-react";
import type { GlossaryTerm } from "@/content/types";
import { InlineText } from "./inline-text";

export function LessonSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-2xl font-bold tracking-tight">
        {title}
      </h2>
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

export function Objectives({ items }: { items: string[] }) {
  return (
    <section
      id="objectives"
      aria-labelledby="objectives-title"
      className="rounded-2xl border bg-surface p-6"
    >
      <h2 id="objectives-title" className="text-lg font-bold">
        What you will learn
      </h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed">
            <Check
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-primary"
            />
            <span className="text-foreground/80">
              <InlineText text={item} />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function TerminologySection({ items }: { items: GlossaryTerm[] }) {
  return (
    <LessonSection id="terminology" title="Key terminology">
      <dl className="divide-y overflow-hidden rounded-xl border bg-surface">
        {items.map((entry) => (
          <div
            key={entry.term}
            className="grid gap-1 px-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6"
          >
            <dt className="font-semibold">{entry.term}</dt>
            <dd className="leading-relaxed text-foreground/80">
              <InlineText text={entry.definition} />
            </dd>
          </div>
        ))}
      </dl>
    </LessonSection>
  );
}

export function MistakesSection({ items }: { items: string[] }) {
  return (
    <LessonSection id="common-mistakes" title="Common mistakes">
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed">
            <X
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-amber-400"
            />
            <span className="text-foreground/80">
              <InlineText text={item} />
            </span>
          </li>
        ))}
      </ul>
    </LessonSection>
  );
}

export function TakeawaysSection({ items }: { items: string[] }) {
  return (
    <LessonSection id="key-takeaways" title="Key takeaways">
      <ul className="space-y-3 rounded-2xl border border-primary/30 bg-primary/5 p-6">
        {items.map((item) => (
          <li key={item} className="flex gap-3 leading-relaxed">
            <Check
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-primary"
            />
            <span className="text-foreground/90">
              <InlineText text={item} />
            </span>
          </li>
        ))}
      </ul>
    </LessonSection>
  );
}