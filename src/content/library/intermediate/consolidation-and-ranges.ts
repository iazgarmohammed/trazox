import type { Lesson } from "@/content/types";

export const consolidationAndRangesExplained: Lesson = {
  slug: "consolidation-and-ranges-explained",
  title: "Consolidation and Ranges Explained",
  description:
    "Learn how price consolidation and trading ranges form between support and resistance, calculate range width and P&L per unit and lot, and see risks.",
  intro:
    "Consolidation happens when price moves sideways within a relatively bounded trading range between an upper resistance zone and a lower support zone rather than advancing or declining in a sustained trend. Recognizing a range helps frame recent highs and lows, though price can break out or break down without warning. This lesson covers consolidation and range mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "consolidation-and-ranges",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define consolidation and trading ranges and explain how support and resistance frame sideways price movement.",
    "Calculate range width, midpoint levels, and profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading inside or across a consolidation range loses money.",
  ],
  sections: [
    {
      heading: "What consolidation and trading ranges show",
      blocks: [
        {
          type: "paragraph",
          text: "**Consolidation** describes a phase where an asset's price trades back and forth within a relatively bounded horizontal zone instead of making sustained higher highs or lower lows. The resulting sideways corridor is called a **trading range**.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Upper boundary (resistance zone):** The upper area where advances have repeatedly paused or pulled back during the range.",
            "**Lower boundary (support zone):** The lower area where declines have repeatedly paused or bounced during the range.",
            "**Range width:** The vertical price distance between the upper resistance level and the lower support level.",
          ],
        },
        {
          type: "paragraph",
          text: "A consolidation range records past price balance between buyers and sellers; it does not guarantee how long price will stay inside the range or which way it will exit. All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Chart conventions and contract rules vary",
          text: "Support and resistance placement depends on timeframe and chart reading, and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around consolidation ranges, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses, especially when price exits a range sharply.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Range boundaries do not guarantee a bounce, a breakout, or a profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Range width and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "For a trading range between a resistance level and a support level, range width per unit is resistance minus support, and the midpoint is the average of the two boundaries. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Trading range width and midpoint",
          expression: "Range width = R − S;  Midpoint = (R + S) ÷ 2",
          variables: [
            { symbol: "R", meaning: "Upper resistance boundary of the range, in rupees" },
            { symbol: "S", meaning: "Lower support boundary of the range, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Range calculations and losing scenarios on hypothetical Kaveri Bearings Ltd",
          scenario:
            "Suppose hypothetical Kaveri Bearings Ltd consolidates in a sideways range between ₹380 (support) and ₹410 (resistance). Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Range width and midpoint per unit",
              detail:
                "Range width = ₹410 − ₹380 = ₹30 per unit. Midpoint = (₹410 + ₹380) ÷ 2 = ₹395 per unit.",
            },
            {
              label: "Losing long futures scenario if support breaks down to ₹366",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures near support at ₹382 expecting another bounce, and price breaks below support to ₹366. Long futures P&L = (₹366 − ₹382) × 100 = −₹1,600 per lot (₹16 loss per unit).",
            },
            {
              label: "Range-bounce comparison if price rises to ₹404",
              detail:
                "If price instead rebounds from ₹382 to ₹404 on a 100-unit long futures trade, P&L = (₹404 − ₹382) × 100 = +₹2,200 per lot.",
            },
            {
              label: "Losing long call scenario if price stays stuck inside the range at ₹396 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹410 call for ₹7 per unit (₹700 outlay) anticipating an upward exit from the range, and price stayed inside the range at ₹396 at expiry. Payoff = max(0, ₹396 − ₹410) = ₹0; net loss = −₹7 × 100 = −₹700 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical ₹380 to ₹410 consolidation range (width ₹30, midpoint ₹395), trading for a bounce lost ₹1,600 per lot when price broke down to ₹366, while buying an out-of-the-money ₹410 call for an upward exit lost 100% of its ₹700 premium when price remained inside the range at ₹396.",
        },
      ],
    },
    {
      heading: "Limits of consolidation ranges and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Sideways ranges can look orderly on a chart while creating distinct traps for both range traders and breakout traders.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Assuming support or resistance holds forever:** Every range eventually ends when price breaks above resistance or below support.",
            "**Buying long options too early during quiet consolidation:** If price stays sideways while time passes, extrinsic value erodes and long options can lose value or expire worthless.",
            "**Writing uncovered options without tail protection:** Collecting small premiums during a calm range exposes uncovered sellers to sharp losses if price gaps out of the range.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Consolidation",
      definition:
        "A market phase in which price moves sideways within a relatively bounded range rather than advancing or declining in a sustained trend.",
    },
    {
      term: "Trading range",
      definition:
        "The price band bounded by an upper resistance zone and a lower support zone during sideways price movement.",
    },
    {
      term: "Support",
      definition:
        "A price level or zone where downward price moves have previously paused or rebounded.",
    },
    {
      term: "Resistance",
      definition:
        "A price level or zone where upward price moves have previously paused or pulled back.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating support and resistance boundaries in a range as guaranteed turning points that price cannot break.",
    "Holding long options through prolonged sideways consolidation without accounting for time decay.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin when price gaps out of a range.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Consolidation occurs when price moves sideways within a trading range framed by support and resistance.",
    "Range boundaries summarize past price swings and do not guarantee future bounces, breakouts, or profits.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does consolidation refer to on a price chart?",
      options: [
        "Sideways price movement within a relatively bounded trading range between support and resistance",
        "A guaranteed upward rally every week",
        "A permanent halt in trading ordered by the exchange",
        "A fixed dividend paid to derivative holders",
      ],
      correctIndex: 0,
      explanation:
        "Consolidation refers to sideways price action bounded between upper resistance and lower support levels.",
    },
    {
      question:
        "A trading range has resistance at ₹540 and support at ₹490. What are the range width and midpoint per unit?",
      options: [
        "Width ₹50; midpoint ₹515",
        "Width ₹515; midpoint ₹50",
        "Width ₹1,030; midpoint ₹25",
        "Width ₹40; midpoint ₹520",
      ],
      correctIndex: 0,
      explanation:
        "Range width = ₹540 − ₹490 = ₹50 per unit. Midpoint = (₹540 + ₹490) ÷ 2 = ₹515 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures near support at ₹250, and price breaks down to ₹239. What is the P&L per lot before charges?",
      options: ["+₹1,100", "−₹1,100", "−₹11", "+₹23,900"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹239 − ₹250 = −₹11. Multiplied by 100 units, that is −₹1,100 per lot.",
    },
    {
      question:
        "Which participant can lose more than the premium collected or initial margin if the underlying moves sharply against the position?",
      options: [
        "A standalone long call buyer",
        "A standalone long put buyer",
        "Futures traders and uncovered option sellers",
        "An investor holding cash only",
      ],
      correctIndex: 2,
      explanation:
        "Futures traders and uncovered option sellers carry leveraged obligations where sharp underlying price moves can exceed initial margin or collected premium.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹6 per unit expecting a range breakout, and the option expires out of the money with zero intrinsic value. What is the net loss per lot before charges?",
      options: ["₹0", "−₹6", "−₹600", "−₹60"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹6 × 100 = −₹600 per lot.",
    },
    {
      question:
        "Why can a prolonged consolidation range hurt a trader holding a standalone long option?",
      options: [
        "Because extrinsic value erodes over time if price stays sideways instead of clearing the strike and breakeven",
        "Because options expire immediately whenever a range forms",
        "Because strike prices rise automatically during consolidation",
        "Because long options require unlimited margin deposits",
      ],
      correctIndex: 0,
      explanation:
        "Sideways price action allows time decay to erode extrinsic value, leaving a long option with a loss or zero value at expiry.",
    },
  ],
  faqs: [
    {
      question: "How can you tell when a consolidation range has ended?",
      answer:
        "A range ends when price moves decisively beyond its upper resistance or lower support boundary, though brief false moves outside a boundary can still pull back inside the prior range.",
    },
    {
      question: "Does a narrow consolidation range guarantee a big profitable move afterward?",
      answer:
        "No. Narrow ranges show tight recent price movement, not which direction price will move next or whether any trade will be profitable.",
    },
  ],
  related: [],
};