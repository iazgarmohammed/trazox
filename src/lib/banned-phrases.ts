type BannedRule = { pattern: RegExp; reason: string; allowAfter?: RegExp };

// Same rules as content-rules.ts and glossary.ts. Merge all three in Module 15.
const RULES: BannedRule[] = [
  { pattern: /\brisk[- ]free\b/i, reason: "implies there is no risk" },
  { pattern: /\bsure[- ]?shot\b/i, reason: "promises a certain outcome" },
  { pattern: /\b(?:cannot|can't|can not) lose\b/i, reason: "promises a certain outcome" },
  { pattern: /\beasy money\b/i, reason: "promotional language" },
  { pattern: /\bget rich\b/i, reason: "promotional language" },
  { pattern: /\b100% (?:accurate|safe|profit)\b/i, reason: "absolute claim" },
  {
    pattern: /\bguaranteed (?:profits?|returns?|income|gains?)\b/i,
    reason: "implies guaranteed results",
    allowAfter: /\b(?:no|not|never|without)\s$/i,
  },
  { pattern: /\byou (?:should|must) (?:buy|sell)\b/i, reason: "reads as a recommendation" },
  { pattern: /\bwe recommend (?:buying|selling)\b/i, reason: "reads as a recommendation" },
  { pattern: /\b(?:TODO|TBD|FIXME|lorem ipsum)\b/i, reason: "placeholder text" },
];

/** Returns one message for every banned phrase found in the text. */
export function findBannedPhrases(text: string): string[] {
  const found: string[] = [];
  for (const rule of RULES) {
    const match = rule.pattern.exec(text);
    if (!match) continue;
    if (
      rule.allowAfter &&
      rule.allowAfter.test(text.slice(Math.max(0, match.index - 8), match.index))
    ) {
      continue;
    }
    found.push(`"${match[0]}" ${rule.reason}`);
  }
  return found;
}