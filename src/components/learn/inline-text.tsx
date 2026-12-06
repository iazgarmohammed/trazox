import Link from "next/link";
import { Fragment } from "react";

const TOKENS = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
const LINK = /^\[([^\]]+)\]\(([^)]+)\)$/;

export function InlineText({ text }: { text: string }) {
  const parts = text.split(TOKENS);
  return (
    <>
      {parts.map((part, index) => {
        if (part.length > 4 && part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={index} className="font-semibold text-foreground">
              {part.slice(2, -2)}
            </strong>
          );
        }
        const link = LINK.exec(part);
        if (link) {
          const [, label, href] = link;
          if (href.startsWith("/") && !href.startsWith("//")) {
            return (
              <Link
                key={index}
                href={href}
                className="text-primary underline underline-offset-4 transition-colors hover:text-primary-hover"
              >
                {label}
              </Link>
            );
          }
          return <Fragment key={index}>{label}</Fragment>;
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}