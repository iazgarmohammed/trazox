"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ChapterScroller({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    const current = container?.querySelector<HTMLElement>(
      '[data-current="true"]',
    );
    if (!container || !current) return;
    const offset =
      current.getBoundingClientRect().top -
      container.getBoundingClientRect().top +
      container.scrollTop;
    container.scrollTop = Math.max(0, offset - container.clientHeight / 3);
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}