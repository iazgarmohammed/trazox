
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { footerColumns } from "@/lib/footer";
import { siteConfig } from "@/lib/site";
import { Logo } from "./logo";

export function Footer() {
  const { email, social } = siteConfig.contact;

  return (
    <footer className="border-t bg-charcoal">
      <Container className="py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-6">
          <div className="col-span-2">
            <Logo />
            <p className="mt-3 text-sm font-semibold text-primary">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>

            <ul className="mt-5 space-y-2 text-sm">
              {email && (
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="text-muted transition-colors hover:text-foreground"
                  >
                    {email}
                  </a>
                </li>
              )}

              {social.instagram && (
                <li>
                  <a
                    href={`https://www.instagram.com/${social.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted transition-colors hover:text-foreground"
                  >
                    Instagram: @{social.instagram}
                    <span className="sr-only">
                      {" "}
                      (opens in a new tab)
                    </span>
                  </a>
                </li>
              )}
            </ul>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.title} aria-label={`Footer: ${column.title}`}>
              <h2 className="text-sm font-semibold text-foreground">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 border-t pt-8">
          <p className="max-w-4xl text-xs leading-relaxed text-muted">
            TRAZOX provides educational content for informational and learning
            purposes only. Nothing on this website is investment advice or a
            recommendation to buy or sell any financial instrument. Trading in
            derivatives involves substantial financial risk, including the
            possible loss of more than your initial capital.
          </p>

          <p className="mt-4 text-xs text-muted">
  &copy; 2026 {siteConfig.name}. All rights reserved.
</p>
        </div>
      </Container>
    </footer>
  );
}
