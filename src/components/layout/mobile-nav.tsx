"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { primaryCta, primaryNav, type NavLink } from "@/lib/navigation";
import { cn } from "@/lib/utils";

// Same matching logic as desktop-nav.tsx. Consolidate in Module 15 cleanup.
function matches(pathname: string, link: Pick<NavLink, "href" | "exact">) {
  if (link.href === "/" || link.exact) return pathname === link.href;
  return pathname === link.href || pathname.startsWith(`${link.href}/`);
}

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    const desktop = window.matchMedia("(min-width: 1024px)");
    function onChange(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  const close = () => setOpen(false);

  const rowClass =
    "flex h-12 w-full items-center justify-between gap-3 rounded-lg px-3 text-base font-medium transition-colors hover:bg-surface";

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => {
          if (!open) setExpanded(null);
          setOpen(!open);
        }}
        className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg text-foreground transition-colors hover:bg-surface"
      >
        {open ? (
          <X aria-hidden="true" className="size-6" />
        ) : (
          <Menu aria-hidden="true" className="size-6" />
        )}
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-65px)] overflow-y-auto bg-charcoal"
        >
          <Container className="py-4">
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {primaryNav.map((item) => {
                  if (!item.children) {
                    const active = matches(pathname, { href: item.href });
                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={close}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            rowClass,
                            active ? "text-primary" : "text-foreground",
                          )}
                        >
                          <span>{item.label}</span>
                          {item.badge && (
                            <Badge
                              variant="outline"
                              className="px-2 py-0.5 text-[10px]"
                            >
                              {item.badge}
                            </Badge>
                          )}
                        </Link>
                      </li>
                    );
                  }

                  const isExpanded = expanded === item.label;
                  const groupActive = item.children.some((child) =>
                    matches(pathname, child),
                  );
                  const panelId = `mobile-group-${item.label.toLowerCase()}`;

                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        onClick={() =>
                          setExpanded(isExpanded ? null : item.label)
                        }
                        className={cn(
                          rowClass,
                          "cursor-pointer",
                          groupActive ? "text-primary" : "text-foreground",
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "size-5 transition-transform duration-200",
                            isExpanded && "rotate-180",
                          )}
                        />
                      </button>

                      {isExpanded && (
                        <ul
                          id={panelId}
                          className="mt-1 mb-2 ml-3 space-y-1 border-l pl-3"
                        >
                          {item.children.map((child) => {
                            const childActive = matches(pathname, child);
                            return (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={close}
                                  aria-current={childActive ? "page" : undefined}
                                  className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-surface"
                                >
                                  <span
                                    className={cn(
                                      "block text-sm font-semibold",
                                      childActive
                                        ? "text-primary"
                                        : "text-foreground",
                                    )}
                                  >
                                    {child.label}
                                  </span>
                                  {child.description && (
                                    <span className="mt-0.5 block text-xs text-muted">
                                      {child.description}
                                    </span>
                                  )}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-6 border-t pt-6 pb-8">
              <ButtonLink
                href={primaryCta.href}
                size="lg"
                className="w-full"
                onClick={close}
              >
                {primaryCta.label}
              </ButtonLink>
            </div>
          </Container>
        </div>
      )}
    </div>
  );
}