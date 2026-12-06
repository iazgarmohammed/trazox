import { Fragment } from "react";
import type { FormulaVariable } from "@/content/types";
import { CopyButton } from "./copy-button";

type FormulaBlockProps = {
  name: string;
  expression: string;
  variables: FormulaVariable[];
};

export function FormulaBlock({ name, expression, variables }: FormulaBlockProps) {
  return (
    <figure className="rounded-xl border bg-surface p-5">
      <figcaption className="flex items-center justify-between gap-3 text-xs font-semibold tracking-widest text-primary uppercase">
        <span>Formula · {name}</span>
        <CopyButton text={expression} label={name} />
      </figcaption>
      <p className="mt-3 overflow-x-auto font-mono text-base font-semibold sm:text-lg">
        {expression}
      </p>
      <dl className="mt-4 grid gap-x-6 gap-y-2 border-t pt-4 text-sm sm:grid-cols-[auto_1fr]">
        {variables.map((variable) => (
          <Fragment key={variable.symbol}>
            <dt className="font-mono font-semibold">{variable.symbol}</dt>
            <dd className="mb-2 text-muted sm:mb-0">{variable.meaning}</dd>
          </Fragment>
        ))}
      </dl>
    </figure>
  );
}