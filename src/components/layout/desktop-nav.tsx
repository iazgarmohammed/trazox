"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { primaryNav, type NavItem, type NavLink } from "@/lib/navigation";
import { cn } from "@/lib/utils";

function matches(pathname: string, link: Pick<NavLink, "href" | "exact">) {
  if (link.href === "/" || link.exact) return pathname === link.href;
  return pathname === link.href || pathname.startsWith(`${link.href}/`);
}

function isActive(pathname: string, item: NavItem) {
  if (item.children) {
    return item.children.some((child) => matches(pathname, child));
  }
  return matches(pathname, { href: item.href });
}

export function DesktopNav() {
  const pathname = usePathname();
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenLabel(null);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenLabel(null);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      className="hidden items-center gap-1 lg:flex"
    >
      {primaryNav.map((item) => {
        const active = isActive(pathname, item);
        const triggerClass = cn(
          "inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium whitespace-nowrap transition-colors hover:bg-surface hover:text-foreground",
          active ? "text-foreground" : "text-muted",
        );

        if (!item.children) {
          return (
            <Link
              key={item.label}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(triggerClass, "gap-2")}
            >
              {item.label}
              {item.badge && (
                <Badge variant="outline" className="px-2 py-0.5 text-[10px]">
                  {item.badge}
                </Badge>
              )}
            </Link>
          );
        }

        const open = openLabel === item.label;

        return (
          <div
            key={item.label}
            className="relative"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setOpenLabel(item.label);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") {
                setOpenLabel((current) =>
                  current === item.label ? null : current,
                );
              }
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setOpenLabel((current) =>
                  current === item.label ? null : current,
                );
              }
            }}
          >
            <button
              type="button"
              aria-expanded={open}
              className={cn(triggerClass, "cursor-pointer")}
              onClick={(e) => {
                // detail === 0 means keyboard (Enter/Space): toggle.
                // Mouse click: keep it open (hover already opened it).
                if (e.detail === 0) {
                  setOpenLabel(open ? null : item.label);
                } else {
                  setOpenLabel(item.label);
                }
              }}
            >
              {item.label}
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "size-4 transition-transform duration-200",
                  open && "rotate-180",
                )}
              />
            </button>

            {open && (
              <div className="absolute top-full left-0 z-50 w-72 pt-2">
                <ul className="rounded-xl border bg-surface p-2 shadow-xl shadow-black/40">
                  {item.children.map((child) => {
                    const childActive = matches(pathname, child);
                    return (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          aria-current={childActive ? "page" : undefined}
                          onClick={() => setOpenLabel(null)}
                          className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-surface-hover"
                        >
                          <span
                            className={cn(
                              "block text-sm font-semibold",
                              childActive ? "text-primary" : "text-foreground",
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
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}