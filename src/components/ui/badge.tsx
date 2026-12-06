import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "teal" | "outline" | "neutral";

const variants: Record<BadgeVariant, string> = {
  teal: "bg-primary/10 text-primary border border-primary/30",
  outline: "border border-border text-muted",
  neutral: "bg-surface text-muted border border-border",
};

type BadgeProps = ComponentProps<"span"> & { variant?: BadgeVariant };

export function Badge({ variant = "teal", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}