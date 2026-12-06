import { Check } from "lucide-react";
import type { LearningLevel } from "@/lib/learning-levels";

const labelClass =
  "text-xs font-semibold tracking-widest text-muted uppercase";

export function LevelFacts({ level }: { level: LearningLevel }) {
  return (
    <aside
      aria-label={`About the ${level.label} level`}
      className="space-y-6 rounded-2xl border bg-surface p-6 lg:col-start-2 lg:row-start-1 lg:self-start lg:sticky lg:top-24"
    >
      <div>
        <h2 className={labelClass}>Who it is for</h2>
        <p className="mt-2 leading-relaxed">{level.audience}</p>
      </div>
      <div>
        <h2 className={labelClass}>Prerequisite</h2>
        <p className="mt-2 leading-relaxed">{level.prerequisite}</p>
      </div>
      <div>
        <h2 className={labelClass}>What you will cover</h2>
        <ul className="mt-3 space-y-3">
          {level.covers.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed">
              <Check
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
              <span className="text-muted">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}