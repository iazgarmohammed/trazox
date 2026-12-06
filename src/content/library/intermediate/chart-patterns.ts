import type { Lesson } from "@/content/types";

export const chartPatternsExplained: Lesson = {
  slug: "chart-patterns-explained",
  title: "Chart Patterns Explained",
  description:
    "Learn how recurring price chart patterns frame ranges and boundaries, calculate P&L per unit and per lot, and see pattern and leverage risks.",
  intro:
    "Chart patterns are recognizable shapes formed by price swings over time—such as ranges, triangles, or head-and-shoulders structures—that traders use to organize recent highs, lows, and boundaries. A chart pattern summarizes past price action rather than guaranteeing future direction or profit. This lesson covers chart pattern mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "chart-patterns",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain how chart patterns group recurring price swings, swing highs, and swing lows over a chart window.",
    "Calculate pattern height, reference levels, and profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading a chart pattern loses money.",
  ],
  sections: [
    {
      heading: "What chart patterns represent",
      blocks: [
        {
          type: "paragraph",
          text: "A **chart pattern** is a visual grouping of **swing highs** and **swing lows** on a price chart over a chosen lookback period. Traders often group patterns into broad buckets such as **continuation** shapes (where price pauses or consolidates before potentially resuming a prior move) or **reversal** shapes (where a prior trend shows a change in swing structure), while recognizing that any pattern can fail or shift shape.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Consolidation / range:** Price oscillates between relatively defined upper and lower swing levels.",
            "**Converging / triangle-like swings:** Successive highs and lows narrow into a tighter price band over time.",
            "**Multi-peak / multi-trough structures:** Price forms distinct peaks or troughs—such as double tops/bottoms or head-and-shoulders-style swings—that highlight key reference levels.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Pattern interpretation and contract rules vary",
          text: "Chart pattern labels depend on timeframe and lookback window, and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around chart patterns, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses when price moves unexpectedly against a pattern trade.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Recognizing a chart pattern does not guarantee future price direction, pattern completion, or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Pattern range and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Traders frequently measure the vertical height of a pattern as upper reference level minus lower reference level. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Pattern height and long futures P&L per unit",
          expression: "Pattern height = High_ref − Low_ref;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "High_ref", meaning: "Upper reference level of the chart pattern, in rupees" },
            { symbol: "Low_ref", meaning: "Lower reference level of the chart pattern, in rupees" },
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Pattern height and losing scenarios on hypothetical Bhavani Steels Ltd",
          scenario:
            "Suppose a chart pattern on hypothetical Bhavani Steels Ltd spans from a lower reference level of ₹450 to an upper reference level of ₹480. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate vertical pattern height",
              detail: "Pattern height = ₹480 − ₹450 = ₹30 per unit.",
            },
            {
              label: "Losing long futures scenario if price drops to ₹468 after a ₹480 long entry",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹480, and price pulls back to ₹468. Long futures P&L = (₹468 − ₹480) × 100 = −₹1,200 per lot (₹12 loss per unit).",
            },
            {
              label: "Upward move comparison if price rises to ₹496",
              detail:
                "If price instead rises from ₹480 to ₹496 on a 100-unit long futures position, P&L = (₹496 − ₹480) × 100 = +₹1,600 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹468 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹480 call for ₹9 per unit (₹900 outlay) and price closed at ₹468 at expiry. Payoff = max(0, ₹468 − ₹480) = ₹0; net loss = −₹9 × 100 = −₹900 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, the pattern has a ₹30 vertical span between ₹450 and ₹480. While a move from ₹480 to ₹496 on a 100-unit long futures trade would show +₹1,600 per lot, a pullback to ₹468 produced a −₹1,200 loss on the long futures trade or a −₹900 full-premium loss on the ₹480 long call.",
        },
      ],
    },
    {
      heading: "Limits of chart patterns and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Chart patterns organize historical price swings into familiar shapes, but several traps arise when applying them.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Seeing patterns after the fact (hindsight):** Shapes are clearer looking backward on historical charts than in real time as price develops.",
            "**Pattern failure:** Price can move in the opposite direction of what a pattern typically associates with, turning a trade into a loss.",
            "**Overlooking seller and short-futures risk:** Shorting or writing uncovered options against a pattern move exposes leveraged accounts to sharp adverse losses if price surges.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Chart pattern",
      definition:
        "A recognizable configuration of price highs and lows over a chart period used to organize recent price structure.",
    },
    {
      term: "Swing high",
      definition:
        "A local peak on a price chart where price reaches a high point and then pulls back over subsequent periods.",
    },
    {
      term: "Swing low",
      definition:
        "A local trough on a price chart where price reaches a low point and then rebounds over subsequent periods.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating a chart pattern as a guaranteed outcome rather than a summary of past price swings.",
    "Ignoring how timeframe and lookback choice can change whether a pattern appears formed or incomplete.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price changes or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Chart patterns group recurring swing highs and swing lows over a chart window to frame price structure.",
    "Chart patterns do not guarantee future price direction, pattern follow-through, or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is a chart pattern on a price chart?",
      options: [
        "A configuration of price highs and lows over a period used to frame recent price structure",
        "A guaranteed future return set by the exchange",
        "A company's annual tax filing",
        "A fixed commission charged on every trade",
      ],
      correctIndex: 0,
      explanation:
        "Chart patterns organize recent price highs and lows over a chart period without guaranteeing future price movement.",
    },
    {
      question:
        "A chart pattern has an upper reference level of ₹620 and a lower reference level of ₹585. What is the vertical pattern height per unit?",
      options: ["₹35", "₹1,205", "₹585", "₹620"],
      correctIndex: 0,
      explanation:
        "Pattern height is upper reference level minus lower reference level: ₹620 − ₹585 = ₹35 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹550 and price falls to ₹538. What is the P&L per lot before charges?",
      options: ["+₹1,200", "−₹1,200", "−₹12", "+₹53,800"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹538 − ₹550 = −₹12. Multiplied by 100 units, that is −₹1,200 per lot.",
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
        "Why can a trade based on a chart pattern still lose money?",
      options: [
        "Because price can fail to follow the expected move and reverse against the position",
        "Because chart patterns force prices to stop moving after entry",
        "Because long trades are protected from losses when prices drop",
        "Because pattern boundaries are guaranteed by law",
      ],
      correctIndex: 0,
      explanation:
        "Chart patterns reflect past swings rather than guaranteed future outcomes, so price can reverse and cause losses.",
    },
  ],
  faqs: [
    {
      question: "Do all traders identify the exact same chart pattern on the same stock?",
      answer:
        "Not always. Different timeframes, lookback windows, and whether someone focuses on candle bodies or wicks can lead to different pattern interpretations.",
    },
    {
      question: "Does a chart pattern work on every timeframe?",
      answer:
        "Price structures can be viewed across intraday or daily timeframes, but short timeframes generally contain more noise and rapid reversals, and no timeframe guarantees profit.",
    },
  ],
  related: [],
};