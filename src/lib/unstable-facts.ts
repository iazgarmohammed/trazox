type Rule = { pattern: RegExp; reason: string };

/**
 * Patterns that usually signal a fact that changes: expiry days, settlement
 * cycles, trading hours, margins, tax rates and statistics about traders.
 * A match fails the build for markets and guides. Rephrase, or say the
 * rule varies and tell the reader to check the exchange, SEBI or their broker.
 */
const RULES: Rule[] = [
  {
    pattern: /\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\b/i,
    reason: "names a weekday, which usually signals an expiry, settlement or holiday rule that changes",
  },
  { pattern: /\bT\s?\+\s?[0-3]\b/, reason: "states a settlement cycle, which changes" },
  {
    pattern: /\b\d{1,2}(?:[:.]\d{2})?\s?(?:a\.m\.|p\.m\.|am|pm|IST)\b/i,
    reason: "states a clock time, and trading hours change",
  },
  { pattern: /\b(?:9:15|15:30|3:30)\b/, reason: "states a trading-hours time, which changes" },
  {
    pattern: /\blot size\b[^.]{0,30}\d/i,
    reason: "states a lot size, which changes. Write 'a hypothetical lot of N units'",
  },
  {
    pattern: /\bmargin\b[^.]{0,40}\b\d+(?:\.\d+)?\s?%/i,
    reason: "states a margin percentage, which changes",
  },
  {
    pattern: /\b\d+(?:\.\d+)?\s?%[^.]{0,20}\bmargin\b/i,
    reason: "states a margin percentage, which changes",
  },
  {
    pattern:
      /\b(?:brokerage|STT|securities transaction tax|stamp duty|GST)\b[^.]{0,40}\b\d+(?:\.\d+)?\s?%/i,
    reason: "states a charge or tax rate, which changes",
  },
  {
    pattern: /\bcircuit\b[^.]{0,40}\b\d+\s?%/i,
    reason: "states a circuit-limit percentage, which changes",
  },
  {
    pattern: /\b(?:studies|research|surveys?)\s+(?:show|shows|showed|found|finds|suggests?)\b/i,
    reason: "cites studies, which need a verified source",
  },
  {
    pattern: /\b\d+(?:\.\d+)?\s?% of (?:retail |individual )?(?:traders|investors|participants)\b/i,
    reason: "states a statistic about traders, which needs a verified source",
  },
];

export function findUnstableFacts(text: string): string[] {
  const found: string[] = [];
  for (const rule of RULES) {
    const match = rule.pattern.exec(text);
    if (match) found.push(`"${match[0]}" ${rule.reason}`);
  }
  return found;
}