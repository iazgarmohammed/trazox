import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { Container } from "./container";

type PageHeaderProps = {
  breadcrumbs: Crumb[];
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  description,
  children,
}: PageHeaderProps) {
  return (
    <header className="border-b bg-[radial-gradient(60%_80%_at_80%_0%,rgb(15_185_177/0.10),transparent)]">
      <Container className="py-10 sm:py-14 lg:py-16">
        <Breadcrumbs items={breadcrumbs} />
        {eyebrow && (
          <p className="mt-8 text-sm font-semibold tracking-widest text-primary uppercase">
            {eyebrow}
          </p>
        )}
        <h1
          className={`${eyebrow ? "mt-3" : "mt-8"} max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl`}
        >
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </header>
  );
}