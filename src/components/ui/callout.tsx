import type { ReactNode } from "react";
import { Info, TriangleAlert, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "info" | "warning";

const tones: Record<Tone, { Icon: LucideIcon; className: string }> = {
  info: {
    Icon: Info,
    className: "border-primary/30 bg-primary/5 [&_svg]:text-primary",
  },
  warning: {
    Icon: TriangleAlert,
    className: "border-amber-500/40 bg-amber-500/5 [&_svg]:text-amber-400",
  },
};

type CalloutProps = {
  tone?: Tone;
  title?: string;
  children: ReactNode;
  className?: string;
};

export function Callout({
  tone = "info",
  title,
  children,
  className,
}: CalloutProps) {
  const { Icon, className: toneClass } = tones[tone];
  return (
    <div
      role="note"
      className={cn(
        "flex gap-3 rounded-xl border p-4 sm:p-5",
        toneClass,
        className,
      )}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <div
          className={cn("text-sm leading-relaxed text-muted", title && "mt-1")}
        >
          {children}
        </div>
      </div>
    </div>
  );
}