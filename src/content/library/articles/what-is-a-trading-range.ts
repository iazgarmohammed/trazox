import type { Article } from "@/content/article-types";

export const whatIsATradingRangeArticle: Article = {
  slug: "what-is-a-trading-range",
  title: "What Is a Trading Range?",
  description:
    "Learn what a trading range is in technical analysis, how range support and resistance work, see a worked example, and understand breakout risks.",
  category: "technical-analysis",
  tags: ["trading range", "consolidation", "support and resistance", "breakout", "technical analysis"],
  featured: false,
  intro:
    "A trading range occurs when a security's price oscillates repeatedly between an upper resistance zone and a lower support zone without establishing a sustained upward or downward trend. Mapping a range helps visualize boundaries and potential invalidation points, but prices can break through either boundary and no range guarantees a bounce or profit.",
  sections: [
    {
      heading: "How a trading range forms on a chart",
      blocks: [
        {
          type: "paragraph",
          text: "A **trading range** (sometimes called a sideways **consolidation** or horizontal channel) forms when buying pressure and selling pressure stay roughly balanced between two price areas over a period of time. Instead of printing higher swing highs and higher lows—or lower swing highs and lower lows—price repeatedly swings back and forth within a defined band.",
        },
        {
          type: "paragraph",
          text: "The upper boundary acts as a **range resistance** area where rallies have stalled, while the lower boundary acts as a **range support** area where declines have slowed. In practice, those edges behave as zones rather than single razor-thin prices, and price can spend sessions near the middle of the range where neither edge is close.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Exchange rules and contract specifications vary",
          text: "Circuit limits, trading sessions, order types, lot sizes, margin rules, and transaction charges vary across segments, exchanges, and brokers and change over time. Verify current details with NSE, BSE, SEBI, or your broker.",
        },
      ],
    },
    {
      heading: "Range boundaries, mid-range noise, and exits",
      blocks: [
        {
          type: "paragraph",
          text: "Traders looking at a range distinguish between back-and-forth oscillation inside the band and a directional move out of it—a **breakout** above range resistance or a **breakdown** below range support. Both are prone to false moves where price pokes past a boundary and quickly snaps back inside.",
        },
        {
          type: "table",
          caption: "Comparing price behaviour inside and outside a trading range",
          headers: ["Price zone", "Typical market behaviour", "Key risk to watch"],
          rows: [
            ["Near range support", "Prior buying interest has slowed dips toward the lower band", "Breakdown below support if sellers overwhelm demand"],
            ["Near range resistance", "Prior selling supply has capped rallies toward the upper band", "Breakout above resistance if buyers force a trend shift"],
            ["Middle of the range", "Two-way chop with no clear boundary proximity", "Frequent whipsaws and poor room before hitting either edge"],
          ],
        },
        {
          type: "paragraph",
          text: "For related concepts on chart boundaries and trade planning, see [Understanding Support and Resistance](/resources/articles/understanding-support-and-resistance), [Breakouts and Breakdowns Explained](/learn/intermediate/breakouts-and-breakdowns/breakouts-and-breakdowns-explained), and [What Is the Risk-to-Reward Ratio?](/resources/articles/what-is-risk-to-reward-ratio).",
        },
      ],
    },
    {
      heading: "Worked example: range width, planned risk, and a breakdown loss",
      blocks: [
        {
          type: "example",
          title: "Trading inside a ₹190 to ₹210 range on 100 hypothetical shares",
          scenario:
            "Suppose a hypothetical company trades inside a horizontal range between ₹190 support and ₹210 resistance. A trader buys 100 shares at ₹194 near range support with a planned stop-loss below the range at ₹186 and a planned target below resistance at ₹208. Ignore brokerage, taxes, and other charges.",
          steps: [
            {
              label: "Total range width and position size",
              detail: "Range width = 210 − 190 = ₹20 per share. Position value = 194 × 100 = ₹19,400.",
            },
            {
              label: "Planned risk per share and total planned loss",
              detail: "Risk per share = 194 − 186 = ₹8, giving 8 × 100 = ₹800 planned loss.",
            },
            {
              label: "Planned reward per share and potential gain",
              detail: "Reward per share = 208 − 194 = ₹14, giving 14 × 100 = ₹1,400 potential gain.",
            },
            {
              label: "Losing case if range support breaks down and price exits at ₹186",
              detail: "Actual P&L = (186 − 194) × 100 = −8 × 100 = −₹800 before charges.",
            },
            {
              label: "Worse gap-down losing case if overnight news opens the stock at ₹180",
              detail: "If price gaps below ₹186 to open at ₹180 and exits there, P&L = (180 − 194) × 100 = −14 × 100 = −₹1,400—exceeding the ₹800 planned stop by ₹600.",
            },
          ],
          interpretation:
            "A trading range can contain price for a while, but it does not lock price inside forever. A breakdown below ₹186 loses ₹800 at the planned stop, and an overnight gap to ₹180 increases the loss to ₹1,400.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about trading ranges",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**A trading range lasts indefinitely.** Every range eventually ends in either a continuation or a reversal out of the band—often after a period of compressed swings.",
            "**Every touch of range support bounces and every touch of resistance reverses.** A range can break cleanly on news or strong order flow without giving a tidy reversal.",
            "**The middle of a range offers the clearest setup.** Entries in the middle of a range often sit far from logical invalidation levels and face two-way noise.",
            "**Leveraged positions inside a range face limited loss.** On leveraged positions such as futures or uncovered options, sudden breakouts, breakdowns, or overnight gaps can produce losses exceeding initial margin or collected premium.",
          ],
        },
      ],
    },
    {
      heading: "Limits of range-bound analysis",
      blocks: [
        {
          type: "paragraph",
          text: "Drawing a range involves judgment on which swing highs and lows count as valid boundaries, and different timeframes can show a range on a daily chart inside a larger trend on a weekly chart. Sharp catalysts or overnight gaps can end a range abruptly.",
        },
        {
          type: "paragraph",
          text: "For related trade-execution and risk details, read [How Does a Stop-Loss Work?](/resources/articles/how-does-a-stop-loss-work) and [Consolidation and Ranges Explained](/learn/intermediate/consolidation-and-ranges/consolidation-and-ranges-explained).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Educational content only",
          text: "Identifying a trading range does not predict future price paths, prevent losses, or guarantee profitable trades. For advice tailored to your situation, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "A trading range forms when price moves back and forth between a support zone below and a resistance zone above without a sustained trend.",
    "Range boundaries act as zones rather than exact single prices, and price can break out or break down at any time.",
    "Breakdowns, false breakouts, and overnight gaps can produce losses, including losses larger than initial margin on leveraged positions.",
    "Verify current exchange rules and consult a SEBI-registered investment adviser for personal financial guidance.",
  ],
  faqs: [
    {
      question: "How does a trading range differ from a trend?",
      answer:
        "A trend shows sustained directional progression—such as higher highs and higher lows in an uptrend—whereas a trading range shows price oscillating horizontally between support and resistance zones.",
    },
    {
      question: "What happens when a security leaves a trading range?",
      answer:
        "A move above range resistance is generally called a breakout and a move below range support is generally called a breakdown, though either move can fail and return inside the range.",
    },
    {
      question: "Who can lose more than the amount put up in leveraged derivatives?",
      answer:
        "Futures traders and uncovered option sellers can lose more than initial margin or collected premium on sharp adverse moves or gaps, whereas a standalone long option buyer can lose at most the upfront premium paid.",
    },
  ],
  related: [
    "understanding-support-and-resistance",
    "how-does-a-stop-loss-work",
    "what-is-risk-to-reward-ratio",
  ],
  lessons: [
    "intermediate/consolidation-and-ranges/consolidation-and-ranges-explained",
    "intermediate/support-and-resistance/support-and-resistance-explained",
    "intermediate/breakouts-and-breakdowns/breakouts-and-breakdowns-explained",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};