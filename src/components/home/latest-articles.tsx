import { ArticleCard } from "@/components/articles/article-card";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getArticleListItems } from "@/lib/articles";

export function LatestArticles() {
  const items = getArticleListItems().slice(0, 3);
  // No published articles means no section. Never show empty or invented cards.
  if (items.length === 0) return null;

  return (
    <Section id="latest-articles">
      <SectionHeading
        eyebrow="Latest Articles"
        title="Explore Financial Markets."
        description="Short explainers that answer one question at a time, with links to the full lessons."
      />
      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 [&_a>p]:!text-white/80 [&_a>span]:!text-white/70">
        {items.map((item) => (
          <li key={item.slug}>
            <ArticleCard item={item} />
          </li>
        ))}
      </ul>
      <div className="mt-10">
  <ButtonLink href="/resources/articles" variant="primary">
    View all articles
  </ButtonLink>
</div>
    </Section>
  );
}