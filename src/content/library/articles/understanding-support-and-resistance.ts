import type { Article } from "@/content/article-types";

export const understandingSupportAndResistanceArticle: Article = {
  slug: "understanding-support-and-resistance",
  title: "Understanding Support and Resistance",
  description:
    "Learn how support and resistance zones work in technical analysis, why zones beat exact lines, see a worked example, and understand common traps.",
  category: "technical-analysis",
  tags: ["support and resistance", "technical analysis", "breakout", "breakdown", "price action"],
  featured: false,
  intro:
    "Support and resistance describe price levels or zones where buying demand has historically slowed declines or selling supply has historically capped advances. They help frame potential decision areas and invalidation points on a chart, but they are analytical observations rather than guaranteed price floors, ceilings, or profit signals.",
  sections: [
    {
      heading: "What support and resistance mean on a chart",
      blocks: [
        {
          type: "paragraph",
          text: "**Support** refers to a price area where falling prices have previously met concentrated buying interest, slowing or halting a downward move. **Resistance** refers to a price area where rising prices have previously met concentrated selling interest, slowing or halting an upward move.",
        },
        {
          type: "paragraph",
          text: "Rather than acting as rigid walls that never bend, these levels reflect clusters of resting orders, prior swing highs and lows, round psychological numbers, or moving areas of interest. When a price moves cleanly past a level, traders sometimes watch whether former resistance turns into support on a pullback (polarity shift) or whether the move is a false break.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Market rules and contract terms vary",
          text: "Exchange trading hours, circuit limits, order types, lot sizes, margin rules, and transaction charges vary across segments, brokers, and exchanges and change over time. Verify current details with NSE, BSE, SEBI, or your broker.",
        },
      ],
    },
    {
      heading: "Zones versus single prices and role reversals",
      blocks: [
        {
          type: "paragraph",
          text: "In live markets, orders rarely sit at one exact rupee figure. Treating support and resistance as **zones**—a narrow band around recent swing lows or highs—accounts for minor overshoots, wicks, and order-book depth.",
        },
        {
          type: "table",
          caption: "Comparing support and resistance behaviour in practice",
          headers: ["Concept", "Typical chart context", "Common limitation or risk"],
          rows: [
            ["Support zone", "Prior swing low or demand area where price rebounded", "Can break down sharply on negative news or weak demand"],
            ["Resistance zone", "Prior swing high or supply area where price stalled", "Can break out forcefully or produce a false breakout"],
            ["Role reversal", "Broken resistance tested from above or broken support from below", "Does not happen on every break; price can slice right through"],
          ],
        },
        {
          type: "paragraph",
          text: "For related concepts on price levels and risk planning, see [Understanding Price Charts Explained](/learn/intermediate/understanding-price-charts/understanding-price-charts-explained), [Breakouts and Breakdowns Explained](/learn/intermediate/breakouts-and-breakdowns/breakouts-and-breakdowns-explained), and [What Is the Risk-to-Reward Ratio?](/resources/articles/what-is-risk-to-reward-ratio).",
        },
      ],
    },
    {
      heading: "Worked example: support test, breakdown, and a losing trade",
      blocks: [
        {
          type: "example",
          title: "Trading near a ₹200 support zone on 100 hypothetical shares",
          scenario:
            "Suppose a hypothetical company has established a support zone near ₹200 per share. A trader buys 100 shares at ₹204 expecting a rebound toward ₹222, with a planned stop-loss below the zone at ₹196. Ignore brokerage, taxes, and other charges.",
          steps: [
            {
              label: "Planned risk per share and total planned loss",
              detail: "Risk per share = 204 − 196 = ₹8, giving 8 × 100 = ₹800 planned loss on a ₹20,400 position (204 × 100 = ₹20,400).",
            },
            {
              label: "Planned reward per share and potential gain",
              detail: "Reward per share = 222 − 204 = ₹18, giving 18 × 100 = ₹1,800 potential gain.",
            },
            {
              label: "Losing case if support breaks down and price exits at ₹196",
              detail: "Actual P&L = (196 − 204) × 100 = −8 × 100 = −₹800 before charges.",
            },
            {
              label: "Worse gap-down losing case if overnight news opens the stock at ₹190",
              detail: "If price gaps below ₹196 to open at ₹190 and exits there, P&L = (190 − 204) × 100 = −14 × 100 = −₹1,400—exceeding the ₹800 planned stop by ₹600.",
            },
          ],
          interpretation:
            "A support zone near ₹200 does not prevent price from falling through it. If selling pressure overwhelms demand, the trade loses money, and gaps can make the loss larger than a planned stop.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about support and resistance",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**A level tested twice or three times is guaranteed to hold.** Repeated tests can absorb resting orders and weaken a zone just as easily as reinforce it.",
            "**Support and resistance must be drawn as razor-thin lines.** Exact single prices often get pierced by a few rupees or wicks before price turns—or before a real break continues.",
            "**Every break above resistance or below support is a confirmed trend.** False breaks happen frequently in choppy markets, catching late entries on sudden reversals.",
            "**Using leverage removes downside beyond initial margin.** On leveraged positions such as futures or uncovered options, sharp moves or gaps can produce losses exceeding initial margin or collected premium.",
          ],
        },
      ],
    },
    {
      heading: "Limits of support and resistance analysis",
      blocks: [
        {
          type: "paragraph",
          text: "Support and resistance levels are drawn by human observers on historical price data, so two analysts looking at the same chart can mark slightly different zones and timeframes. Macro news, earnings surprises, liquidity shifts, and sudden gaps can override prior chart levels quickly.",
        },
        {
          type: "paragraph",
          text: "To explore how stop-loss orders and position sizing interact with chart levels, read [How Does a Stop-Loss Work?](/resources/articles/how-does-a-stop-loss-work) and [Price Action Trading Introduction](/learn/specialisations/price-action-trading/price-action-trading-introduction).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Educational content only",
          text: "Chart levels do not predict price direction, prevent losses, or guarantee profitable trades. For advice tailored to your personal situation, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "Support and resistance mark price zones where buying demand or selling supply has historically slowed or reversed price moves.",
    "Treating levels as zones rather than exact single prices helps account for wicks, overshoots, and order-book depth.",
    "Price can break through support or resistance, produce false breaks, or gap past planned stops, creating real loss risk.",
    "Verify current exchange rules and consult a SEBI-registered investment adviser for personal financial guidance.",
  ],
  faqs: [
    {
      question: "Why do traders talk about support and resistance zones instead of exact prices?",
      answer:
        "Resting buy and sell orders rarely sit at one exact tick; they cluster across nearby price levels, so price often reacts slightly before or slightly past a prior swing high or low.",
    },
    {
      question: "Does a stock always bounce at support or stall at resistance?",
      answer:
        "No. Historical support and resistance show where pressure appeared in the past, not where it must appear again; strong buying or selling can push price straight through.",
    },
    {
      question: "Who can lose more than the amount put up in leveraged derivatives?",
      answer:
        "Futures traders and uncovered option sellers can lose more than initial margin or collected premium on sharp adverse moves, whereas a standalone long option buyer can lose at most the upfront premium paid.",
    },
  ],
  related: [
  "intraday-vs-swing-trading",
  "what-is-risk-to-reward-ratio",
],
  lessons: [
    "intermediate/support-and-resistance/support-and-resistance-explained",
    "intermediate/breakouts-and-breakdowns/breakouts-and-breakdowns-explained",
    "specialisations/price-action-trading/price-action-trading-introduction",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};