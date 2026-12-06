import { Callout } from "@/components/ui/callout";
import type { ContentBlock } from "@/content/types";
import { cn } from "@/lib/utils";
import { FormulaBlock } from "./formula-block";
import { InlineText } from "./inline-text";

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="text-[1.0625rem] leading-8 text-foreground/80">
          <InlineText text={block.text} />
        </p>
      );

    case "subheading":
      return (
        <h3 className="pt-3 text-xl font-bold">
          <InlineText text={block.text} />
        </h3>
      );

    case "list": {
      const Tag = block.style === "number" ? "ol" : "ul";
      return (
        <Tag
          className={cn(
            "space-y-2 pl-6 text-[1.0625rem] leading-8 text-foreground/80 marker:text-primary",
            block.style === "number" ? "list-decimal" : "list-disc",
          )}
        >
          {block.items.map((item, index) => (
            <li key={index}>
              <InlineText text={item} />
            </li>
          ))}
        </Tag>
      );
    }

    case "formula":
      return (
        <FormulaBlock
          name={block.name}
          expression={block.expression}
          variables={block.variables}
        />
      );

    case "example":
      return (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 sm:p-6">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">
            Worked example
          </p>
          <h3 className="mt-2 text-lg font-bold">{block.title}</h3>
          <p className="mt-3 leading-7 text-foreground/80">
            <InlineText text={block.scenario} />
          </p>
          <ol className="mt-5 space-y-4">
            {block.steps.map((step, index) => (
              <li key={index} className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-charcoal"
                >
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold">{step.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    <InlineText text={step.detail} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 border-t border-primary/20 pt-4">
            <p className="font-semibold">Interpretation</p>
            <p className="mt-1 leading-7 text-foreground/80">
              <InlineText text={block.interpretation} />
            </p>
          </div>
        </div>
      );

    case "callout":
      return (
        <Callout tone={block.tone} title={block.title}>
          <InlineText text={block.text} />
        </Callout>
      );

    case "table":
      return (
        <div
          role="region"
          aria-label={block.caption}
          tabIndex={0}
          className="overflow-x-auto rounded-xl border bg-surface"
        >
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <caption className="caption-bottom border-t px-4 py-3 text-left text-xs text-muted">
              {block.caption}
            </caption>
            <thead className="border-b bg-surface-hover">
              <tr>
                {block.headers.map((header, index) => (
                  <th key={index} scope="col" className="px-4 py-3 font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-4 py-3 text-foreground/80">
                      <InlineText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </>
  );
}