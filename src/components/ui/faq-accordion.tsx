import { ChevronDown } from "lucide-react";
import type { Faq } from "@/content/faqs";

export function FaqAccordion({ items }: { items: readonly Faq[] }) {
  return (
    <div className="divide-y overflow-hidden rounded-2xl border bg-surface">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-semibold transition-colors hover:bg-surface-hover sm:px-6 [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 text-muted transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <div className="px-5 pb-5 leading-relaxed text-muted sm:px-6">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}