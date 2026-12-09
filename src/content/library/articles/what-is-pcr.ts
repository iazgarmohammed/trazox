import type { Article } from "@/content/article-types";

export const whatIsPcrArticle: Article = {
  slug: "what-is-pcr",
  title: "What Is PCR in F&O?",
  description:
    "Learn what the Put-Call Ratio (PCR) means in futures and options, how OI and volume PCR differ, see a worked example, and understand its limits.",
  category: "derivatives",
  tags: ["pcr", "put call ratio", "open interest", "volume", "options"],
  featured: false,
  intro:
    "In futures and options (F&O), the Put-Call Ratio (PCR) compares put option activity to call option activity across a selected set of contracts or strikes. Different data sources can calculate PCR using open interest or trading volume, and a PCR value alone does not predict market direction or guarantee profit.",
  sections: [
    {
      heading: "What PCR measures in options markets",
      blocks: [
        {
          type: "paragraph",
          text: "The **Put-Call Ratio** (commonly called **PCR**) divides put option activity by call option activity for an underlying stock or index over a chosen scope. Participants look at PCR alongside price action and option chain data to observe positioning balance rather than treat it as a standalone forecast.",
        },
        {
          type: "paragraph",
          text: "Data platforms, brokers, and analysts can define or display PCR differently depending on whether they use **open interest** or **trading volume**, which strikes or expiries they include, and how they aggregate contracts. Always verify exact definitions and contract rules with NSE, BSE, SEBI, or your broker.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Data sources and contract specifications vary",
          text: "PCR calculation conventions, strike selections, lot sizes, margin requirements, expiry schedules, and transaction charges vary across platforms, exchanges, and brokers and change over time. Check NSE, BSE, SEBI, or your broker for current rules.",
        },
      ],
    },
    {
      heading: "Open interest PCR versus volume PCR",
      blocks: [
        {
          type: "paragraph",
          text: "Two common ways to compute PCR in F&O are **open interest PCR** and **volume PCR**. Open interest tracks unsettled open contracts at a point in time, whereas trading volume tracks contracts traded during a period; [Understanding Open Interest](/resources/articles/understanding-open-interest) explains that distinction in detail.",
        },
        {
          type: "formula",
          name: "Put-Call Ratio by open interest and by volume",
          expression: "OI PCR = Put OI ÷ Call OI;  Volume PCR = Put Volume ÷ Call Volume",
          variables: [
            { symbol: "Put OI", meaning: "Total put option open interest across the selected contracts" },
            { symbol: "Call OI", meaning: "Total call option open interest across the selected contracts" },
            { symbol: "Put Volume", meaning: "Total put option trading volume across the selected contracts and period" },
            { symbol: "Call Volume", meaning: "Total call option trading volume across the selected contracts and period" },
          ],
        },
        {
          type: "table",
          caption: "Comparing open interest PCR and volume PCR",
          headers: ["Metric", "Formula", "What it reflects", "Key limitation"],
          rows: [
            ["Open interest PCR", "Put OI ÷ Call OI", "Standing unsettled put vs. call contracts", "Different platforms may aggregate different strikes or expiries"],
            ["Volume PCR", "Put Volume ÷ Call Volume", "Traded put vs. call contracts over a period", "Short-term spikes in activity may not reflect lasting open positions"],
          ],
        },
      ],
    },
    {
      heading: "Worked example: computing PCR and a losing option trade",
      blocks: [
        {
          type: "example",
          title: "Hypothetical option chain PCR and a losing call purchase",
          scenario:
            "Suppose for a hypothetical index option chain on a single session, total put open interest is 1,80,000 contracts and total call open interest is 1,50,000 contracts, while put trading volume is 90,000 contracts and call trading volume is 1,20,000 contracts. Separate from the chain, a trader buys 1 hypothetical lot of 100 units of a ₹310 call on hypothetical Cauvery Power Ltd at ₹9 per unit (9 × 100 = ₹900 cost). Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Open interest PCR calculation",
              detail:
                "OI PCR = 1,80,000 ÷ 1,50,000 = 1.20 (verification: 1.20 × 1,50,000 = 1,80,000).",
            },
            {
              label: "Volume PCR calculation",
              detail:
                "Volume PCR = 90,000 ÷ 1,20,000 = 0.75 (verification: 0.75 × 1,20,000 = 90,000).",
            },
            {
              label: "Losing call expiry case if underlying closes at ₹302 at expiry",
              detail:
                "Call payoff = max(0, 302 − 310) = ₹0. Buyer net P&L = (0 − 9) × 100 = −₹900, losing 100% of the ₹900 upfront premium paid.",
            },
            {
              label: "Favourable call expiry comparison if underlying closes at ₹325 at expiry",
              detail:
                "Call payoff = max(0, 325 − 310) = ₹15 per unit. Buyer net P&L = (15 − 9) × 100 = 6 × 100 = +₹600.",
            },
          ],
          interpretation:
            "Here OI PCR is 1.20 while volume PCR is 0.75, showing how the two ratios can differ at the same time—and neither ratio prevents a call option from expiring worth ₹0 with a full ₹900 premium loss if the underlying finishes below ₹310.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about PCR in F&O",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**A high or low PCR alone predicts market direction.** Put or call activity can reflect portfolio hedging, spread structures, or short-term adjustments rather than a single directional forecast.",
            "**Every data source calculates PCR identically.** Different platforms may use OI or volume, include all strikes or near-ATM strikes, or cover different expiries, producing different PCR numbers.",
            "**Buying options with a favourable PCR reading eliminates loss risk.** Standalone long option buyers can still lose 100% of the upfront premium paid if price moves unfavorably or fails to clear strike plus cost.",
            "**Uncovered option sellers and futures traders have capped losses.** Futures traders and uncovered option sellers can lose more than initial margin or premium collected on sharp adverse moves.",
          ],
        },
      ],
    },
    {
      heading: "Limits of using PCR in derivative analysis",
      blocks: [
        {
          type: "paragraph",
          text: "PCR aggregates contract counts across strikes and cannot show whether put or call positions are speculative, hedged, or part of multi-leg spreads. Rapid shifts around expiry, earnings, or macro news can distort raw ratios, and PCR offers no guarantee of profitable trades.",
        },
        {
          type: "paragraph",
          text: "For related concepts, read [How to Read an Option Chain](/resources/articles/how-to-read-an-option-chain), [Put-Call Ratio Explained](/learn/advanced/put-call-ratio/put-call-ratio-explained), and [Options Trading Introduction](/learn/specialisations/options-trading/options-trading-introduction).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Educational information only",
          text: "PCR is a descriptive ratio, not a price forecast or trading signal. Nothing here is a recommendation to buy or sell; consult a SEBI-registered investment adviser for personal guidance.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "PCR compares put activity to call activity in F&O and can be calculated using open interest (Put OI ÷ Call OI) or volume (Put Volume ÷ Call Volume).",
    "Different sources and platforms may calculate or display PCR differently, so check how a ratio is defined.",
    "A PCR value alone does not establish market direction or guarantee profitable trades.",
    "Standalone long option buyers risk up to the upfront premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
  ],
  faqs: [
    {
      question: "How is Put-Call Ratio (PCR) calculated in F&O?",
      answer:
        "Commonly, open interest PCR is Put OI ÷ Call OI and volume PCR is Put Volume ÷ Call Volume across a chosen set of contracts, though data providers can differ in how they compute or display it.",
    },
    {
      question: "Does a high or low PCR tell me whether the market will rise or fall?",
      answer:
        "No. PCR alone does not predict market direction because put and call positions can serve hedging, spread, or risk-management purposes alongside directional views.",
    },
    {
      question: "Who can lose more than the premium or initial margin in F&O?",
      answer:
        "Futures traders and uncovered option sellers can lose more than initial margin or premium collected on sharp adverse moves, whereas a standalone long option buyer's loss is capped at the upfront premium paid.",
    },
  ],
  related: [
    "how-to-read-an-option-chain",
    "understanding-open-interest",
    "what-are-call-and-put-options",
  ],
  lessons: [
    "advanced/put-call-ratio/put-call-ratio-explained",
    "advanced/open-interest/open-interest-explained",
    "advanced/option-chain/option-chain-explained",
    "specialisations/options-trading/options-trading-introduction",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};