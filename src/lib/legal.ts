import { legalDocumentList } from "@/content/legal";
import { legalSlugs, type LegalDocument, type LegalSlug } from "@/content/legal-types";
import { findBannedPhrases } from "./banned-phrases";
import { blockStrings, collectStrings, DATE_PATTERN } from "./content-checks";
import { slugify } from "./slugify";

const ALLOWED_LINKS = new Set([
  "/",
  "/about",
  "/contact",
  "/learn",
  "/simulator",
  ...legalSlugs.map((slug) => `/${slug}`),
]);

function validate(list: LegalDocument[]): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();

  for (const doc of list) {
    const fail = (message: string) => {
      problems.push(`legal/${doc.slug}: ${message}`);
    };
    if (seen.has(doc.slug)) fail("duplicate slug");
    seen.add(doc.slug);
    if (doc.description.length < 40 || doc.description.length > 160) {
      fail(`description must be 40 to 160 characters (found ${doc.description.length})`);
    }
    if (!doc.intro.trim() || /\*\*|\]\(/.test(doc.intro)) fail("intro must be plain text");
    if (!DATE_PATTERN.test(doc.updatedAt)) fail("updatedAt must look like 2026-12-11");
    if (doc.sections.length < 3) fail("needs at least 3 sections");

    const ids = new Set<string>();
    for (const section of doc.sections) {
      const id = slugify(section.heading);
      if (!id || ids.has(id)) fail(`empty or duplicate heading "${section.heading}"`);
      ids.add(id);
      if (section.blocks.length === 0) fail(`section "${section.heading}" has no content`);
    }

    const text = collectStrings([
      doc.title,
      doc.description,
      doc.intro,
      doc.sections.flatMap((section) => [section.heading, ...section.blocks.flatMap(blockStrings)]),
    ]);
    for (const piece of text) {
      for (const message of findBannedPhrases(piece)) fail(message);
      for (const link of piece.matchAll(/\]\(([^)]*)\)/g)) {
        const target = link[1];
        const path = target.split("#")[0].replace(/\/+$/, "") || "/";
        if (!target.startsWith("/") || !ALLOWED_LINKS.has(path)) {
          fail(`link "${target}" is not an allowed internal page`);
        }
      }
    }
  }

  for (const slug of legalSlugs) {
    if (!seen.has(slug)) problems.push(`legal: missing document "${slug}"`);
  }
  return problems;
}

const problems = validate(legalDocumentList);
if (problems.length > 0) {
  throw new Error(`Invalid legal content:\n- ${problems.join("\n- ")}`);
}

export const legalDocuments: LegalDocument[] = legalSlugs.map(
  (slug) => legalDocumentList.find((doc) => doc.slug === slug) as LegalDocument,
);

export function getLegalDocument(slug: LegalSlug): LegalDocument {
  return legalDocuments.find((doc) => doc.slug === slug) as LegalDocument;
}

export function isReviewed(doc: LegalDocument): boolean {
  return Boolean(doc.reviewedBy?.trim());
}

export function isInternallyReviewed(doc: LegalDocument): boolean {
  return Boolean(doc.internallyReviewedBy?.trim());
}

// A production build still works with unreviewed pages (they show a public
// draft banner), but the build log reminds you before you launch.
if (process.env.NODE_ENV === "production") {
  const pending = legalDocuments.filter((doc) => !isReviewed(doc));
  if (pending.length > 0) {
    console.warn(
      `\n[TRAZOX] Legal pages not yet reviewed by counsel (public draft banner + noindex): ${pending
        .map((doc) => doc.slug)
        .join(", ")}\n`,
    );
  }
}