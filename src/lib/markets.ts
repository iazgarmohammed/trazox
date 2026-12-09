import type { Market, MarketGroup, MarketPlanEntry } from "@/content/market-types";
import { marketEntries } from "@/content/library/markets";
import { marketGroups, marketPlan } from "@/content/markets-plan";
import type { Lesson } from "@/content/types";
import {
  baseAllowedPaths,
  blockStrings,
  checkText,
  collectStrings,
  countWords,
  DATE_PATTERN,
  validateBlock,
} from "./content-checks";
import { getLessonId, publishedLessons } from "./lessons";
import { slugify } from "./slugify";

/** Floor against stub pages. Real pages should be 700 to 1,100 words. */
const MIN_WORDS = 450;

function validatePlan(): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  const groups = new Set<string>(marketGroups.map((group) => group.slug));
  for (const entry of marketPlan) {
    if (slugify(entry.slug) !== entry.slug) {
      problems.push(`plan/${entry.slug}: slug must be lowercase letters, numbers and hyphens only`);
    }
    if (seen.has(entry.slug)) problems.push(`plan/${entry.slug}: duplicate slug`);
    seen.add(entry.slug);
    if (!groups.has(entry.group)) problems.push(`plan/${entry.slug}: unknown group "${entry.group}"`);
  }
  return problems;
}

function validateMarkets(list: Market[]): string[] {
  const problems: string[] = [];
  const planSlugs = new Set(marketPlan.map((entry) => entry.slug));
  const seen = new Set<string>();
  const published = list.filter((entry) => entry.published);
  const publishedSlugs = new Set(published.map((entry) => entry.slug));
  const publishedLessonIds = new Set(publishedLessons.map((lesson) => getLessonId(lesson)));
  const allowedPaths = baseAllowedPaths();
  for (const entry of published) allowedPaths.add(`/markets/${entry.slug}`);

  for (const entry of list) {
    const where = `market/${entry.slug || "(no slug)"}`;
    const fail = (message: string) => {
      problems.push(`${where}: ${message}`);
    };

    if (!planSlugs.has(entry.slug)) fail("slug is not listed in src/content/markets-plan.ts");
    if (seen.has(entry.slug)) fail("duplicate slug");
    seen.add(entry.slug);

    // Drafts may be incomplete. Everything below applies to published pages.
    if (!entry.published) continue;

    if (entry.description.length < 40 || entry.description.length > 160) {
      fail(`description must be 40 to 160 characters (found ${entry.description.length})`);
    }
    if (!entry.intro.trim()) fail("intro is empty");
    if (/\*\*|\]\(/.test(entry.intro)) fail("intro must be plain text (no bold or links)");
    if (entry.definition.length < 40 || entry.definition.length > 400) {
      fail(`definition must be 40 to 400 characters (found ${entry.definition.length})`);
    }
    if (entry.howItWorks.length < 3) fail("howItWorks needs at least 3 blocks");
    for (const block of entry.howItWorks) validateBlock(block, "howItWorks", fail);

    if (entry.concepts.length < 3 || entry.concepts.length > 8) {
      fail(`concepts: expected 3 to 8, found ${entry.concepts.length}`);
    }
    for (const concept of entry.concepts) {
      if (!concept.title.trim()) fail("a concept has an empty title");
      if (countWords([concept.text]) < 15) fail(`concept "${concept.title}" is too short (minimum 15 words)`);
    }
    if (entry.terminology.length < 4 || entry.terminology.length > 10) {
      fail(`terminology: expected 4 to 10, found ${entry.terminology.length}`);
    }
    if (entry.faqs.length < 2 || entry.faqs.length > 4) {
      fail(`faqs: expected 2 to 4, found ${entry.faqs.length}`);
    }
    if (entry.lessons.length < 2 || entry.lessons.length > 6) {
      fail(`lessons: expected 2 to 6, found ${entry.lessons.length}`);
    }
    if (!DATE_PATTERN.test(entry.updatedAt)) fail("updatedAt must look like 2026-12-09");

    const words = countWords([
      entry.definition,
      ...entry.howItWorks.flatMap(blockStrings),
      ...entry.concepts.flatMap((concept) => [concept.title, concept.text]),
    ]);
    if (words < MIN_WORDS) {
      fail(`definition, howItWorks and concepts contain only ${words} words (minimum ${MIN_WORDS})`);
    }

    for (const slug of entry.related) {
      if (slug === entry.slug) fail("a page cannot be related to itself");
      else if (!publishedSlugs.has(slug)) {
        fail(`related market "${slug}" does not exist or is not published`);
      }
    }
    for (const id of entry.lessons) {
      if (!publishedLessonIds.has(id)) fail(`related lesson "${id}" does not exist or is not published`);
    }

    checkText(
      collectStrings([
        entry.description,
        entry.intro,
        entry.definition,
        entry.howItWorks,
        entry.concepts,
        entry.terminology,
        entry.faqs,
      ]),
      allowedPaths,
      fail,
    );

    if (process.env.NODE_ENV === "production" && !entry.reviewedBy?.trim()) {
      fail("published pages must have reviewedBy set before a production build");
    }
  }

  return problems;
}

const problems = [...validatePlan(), ...validateMarkets(marketEntries)];
if (problems.length > 0) {
  throw new Error(`Invalid market content:\n- ${problems.join("\n- ")}`);
}

export const publishedMarkets: Market[] = marketEntries.filter((entry) => entry.published);

export function getMarketPlanEntry(slug: string): MarketPlanEntry | undefined {
  return marketPlan.find((entry) => entry.slug === slug);
}

export function getMarket(slug: string): Market | undefined {
  return publishedMarkets.find((entry) => entry.slug === slug);
}

export type MarketCard = MarketPlanEntry & { published: boolean };

export function getMarketCards(group: MarketGroup["slug"]): MarketCard[] {
  const publishedSlugs = new Set(publishedMarkets.map((entry) => entry.slug));
  return marketPlan
    .filter((entry) => entry.group === group)
    .map((entry) => ({ ...entry, published: publishedSlugs.has(entry.slug) }));
}

export function getRelatedMarkets(market: Market): MarketPlanEntry[] {
  return market.related
    .filter((slug) => publishedMarkets.some((entry) => entry.slug === slug))
    .map((slug) => getMarketPlanEntry(slug))
    .filter((entry): entry is MarketPlanEntry => entry !== undefined);
}

export function getMarketLessons(market: Market): Lesson[] {
  return market.lessons
    .map((id) => publishedLessons.find((lesson) => getLessonId(lesson) === id))
    .filter((lesson): lesson is Lesson => lesson !== undefined);
}