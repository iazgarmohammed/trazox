import type { Lesson } from "@/content/types";

export const multipleTimeframeAnalysisExplained: Lesson = {
  slug: "multiple-timeframe-analysis-explained",
  title: "Multiple Timeframe Analysis Explained",
  description:
    "Learn how multiple timeframe analysis compares longer and shorter chart windows, calculate price spreads and P&L per unit and lot, and see risks.",
  intro:
    "Multiple timeframe analysis examines the same asset across more than one chart period—such as pairing a daily or hourly view with a shorter intraday timeframe—to place short-term price swings inside a broader window. Viewing multiple timeframes helps organize context rather than guaranteeing future direction or profit. This lesson covers multiple timeframe mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "multiple-timeframe-analysis",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain how multiple timeframe analysis compares broader and shorter chart timeframes on the same instrument.",
    "Calculate price ranges, spread distances, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading across multiple timeframes loses money.",
  ],
  sections: [
    {
      heading: "How multiple timeframe analysis works",
      blocks: [
        {
          type: "paragraph",
          text: "**Multiple timeframe analysis** reviews price action across two or more chart intervals—for example, a longer reference timeframe (such as a daily or 1-hour chart) alongside a shorter execution or observation timeframe (such as a 15-minute or 5-minute chart).",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Higher timeframe context:** Frames broader swings, ranges, and levels over a wider lookback window.",
            "**Lower timeframe detail:** Shows finer intrabar candles and pullbacks within those broader swings, along with more short-term noise.",
            "**Alignment versus conflict:** Longer and shorter timeframes can point in the same direction or show opposing swings at the same moment.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Timeframe pairs and contract rules vary",
          text: "Choosing which timeframes to pair varies by trader and market, and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—using multiple timeframe analysis, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses when timeframes shift or price reverses.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Agreement across multiple timeframes does not guarantee future price direction or trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Timeframe span and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Measuring the price span between a higher-timeframe reference boundary and a lower-timeframe entry or stop level shows the rupee distance involved. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Price distance and long futures P&L per unit",
          expression: "Price distance = |P_b − P_a|;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "P_a, P_b", meaning: "Two chart price levels or entry/exit prices, in rupees" },
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Higher-to-lower timeframe setup and losing scenarios on hypothetical Cauvery Alloys Ltd",
          scenario:
            "Suppose on hypothetical Cauvery Alloys Ltd the higher timeframe shows a resistance zone at ₹440 and a support zone at ₹400, while on the lower timeframe price bounces to ₹426 and then pulls back to ₹411. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate higher-timeframe range and distance from ₹426 to ₹440 resistance",
              detail:
                "Higher-timeframe range = ₹440 − ₹400 = ₹40 per unit. Distance from ₹426 to ₹440 = ₹440 − ₹426 = ₹14 per unit.",
            },
            {
              label: "Losing long futures scenario if price drops to ₹411 after a ₹426 long entry",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹426 on a lower-timeframe bounce, and price pulls back to ₹411. Long futures P&L = (₹411 − ₹426) × 100 = −₹1,500 per lot (₹15 loss per unit).",
            },
            {
              label: "Upward move comparison if price rises from ₹426 to ₹438",
              detail:
                "If price instead advances from ₹426 to ₹438 on a 100-unit long futures position, P&L = (₹438 − ₹426) × 100 = +₹1,200 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹411 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹430 call for ₹7 per unit (₹700 outlay) and price closed at ₹411 at expiry. Payoff = max(0, ₹411 − ₹430) = ₹0; net loss = −₹7 × 100 = −₹700 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, the higher timeframe spanned ₹40 from ₹400 to ₹440. Entering long at ₹426 and seeing price drop to ₹411 produced a −₹1,500 loss per lot on the 100-unit long futures trade, while buying a ₹430 call for ₹7 lost 100% of its ₹700 premium at ₹411.",
        },
      ],
    },
    {
      heading: "Limits of multiple timeframe analysis and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Checking more than one timeframe adds context, but several pitfalls can still cause losses.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Conflicting signals across timeframes:** A short-term pullback or bounce can oppose a broader swing, or a broader range can cap a short-term move.",
            "**Analysis paralysis:** Checking too many timeframes can delay decisions or lead to over-complicating a simple setup.",
            "**Overlooking seller and short-futures exposure:** Shorting or writing uncovered options when timeframes shift sharply can cause losses exceeding initial margin or collected premium.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Multiple timeframe analysis",
      definition:
        "Examining price action of the same asset across two or more chart periods—such as longer and shorter timeframes—to compare broader and finer price structure.",
    },
    {
      term: "Higher timeframe",
      definition:
        "A longer chart period (such as daily or hourly) used to view broader swings and levels over a wider window.",
    },
    {
      term: "Lower timeframe",
      definition:
        "A shorter chart period (such as 15-minute or 5-minute) showing finer intrabar price movement within a broader window.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Assuming alignment across two timeframes guarantees that price will continue moving in that direction.",
    "Ignoring how a higher-timeframe resistance or support zone can sit close to a lower-timeframe entry.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Multiple timeframe analysis compares longer and shorter chart periods on the same asset to view broader structure alongside finer price swings.",
    "Multi-timeframe context does not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is multiple timeframe analysis?",
      options: [
        "Examining the same asset across two or more chart intervals to compare broader and shorter-term price structure",
        "Trading only after an exchange guarantees a zero-loss session",
        "Using a single static number instead of any chart",
        "Calculating company taxes across multiple fiscal years",
      ],
      correctIndex: 0,
      explanation:
        "Multiple timeframe analysis pairs longer and shorter chart periods to view broader context alongside shorter-term swings.",
    },
    {
      question:
        "A higher timeframe shows resistance at ₹520 and current price on a lower timeframe is at ₹504. What is the rupee distance to resistance per unit?",
      options: ["₹16", "₹1,024", "₹520", "₹504"],
      correctIndex: 0,
      explanation:
        "Distance to resistance is ₹520 − ₹504 = ₹16 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹390 and price drops to ₹378. What is the P&L per lot before charges?",
      options: ["+₹1,200", "−₹1,200", "−₹12", "+₹37,800"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹378 − ₹390 = −₹12. Multiplied by 100 units, that is −₹1,200 per lot.",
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
        "Futures traders and uncovered option sellers hold leveraged obligations where sharp underlying price moves can exceed initial margin or collected premium.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹8 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "Why can a trade still lose money even when a shorter timeframe shows a bounce?",
      options: [
        "Because short-term bounces can fail or reverse against a broader move or range boundary, causing losses",
        "Because shorter timeframes prevent prices from falling afterward",
        "Because long trades are protected from losses when prices drop",
        "Because multi-timeframe analysis eliminates market risk",
      ],
      correctIndex: 0,
      explanation:
        "A short-term bounce on a lower timeframe does not prevent a reversal or rejection that causes losses.",
    },
  ],
  faqs: [
    {
      question: "What is the main trade-off between a longer timeframe and a shorter timeframe?",
      answer:
        "Longer timeframes show wider price structure with less short-term noise but fewer updates, whereas shorter timeframes show finer intrabar swings with more noise and faster shifts.",
    },
    {
      question: "Does checking multiple timeframes guarantee a higher win rate or profit?",
      answer:
        "No. Multi-timeframe analysis only organizes price context across intervals; price can still reverse unexpectedly and produce losses.",
    },
  ],
  related: [],
};