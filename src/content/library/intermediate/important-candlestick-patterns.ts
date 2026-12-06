import type { Lesson } from "@/content/types";

export const importantCandlestickPatternsExplained: Lesson = {
  slug: "important-candlestick-patterns-explained",
  title: "Important Candlestick Patterns Explained",
  description:
    "Learn common single- and multi-candle patterns on charts, calculate price spans and P&L per unit and lot, and see pattern and leverage risks.",
  intro:
    "Traders group recurring open, high, low, and close formations—such as dojis, engulfing pairs, or pin-bar-style wicks—into candlestick patterns to describe past price action at a glance. Candlestick patterns organize historical chart structure rather than guaranteeing future direction or profit. This lesson covers common candle formations, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "important-candlestick-patterns",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Describe common candlestick formations—such as doji, engulfing, and long-wick candles—using open, high, low, and close relationships.",
    "Calculate candle range, body size, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading a candlestick pattern loses money.",
  ],
  sections: [
    {
      heading: "Common candlestick formations on charts",
      blocks: [
        {
          type: "paragraph",
          text: "Candlestick patterns are visual groupings of one or more **candlesticks** defined by how **open**, **high**, **low**, and **close** compare across periods:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Doji:** A candle where open and close are nearly equal, creating a very small or negligible body relative to the period's wicks.",
            "**Engulfing formation:** A two-candle sequence where the second candle's body spans across the prior candle's body in the opposite direction.",
            "**Long-wick (rejection-style) candle:** A candle with a prominent upper or lower wick extending well beyond a compact body, showing price tested an extreme before closing back closer to open.",
          ],
        },
        {
          type: "paragraph",
          text: "A pattern names what appeared on the chart; it does not lock in what price will do on the next candle. All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Pattern labels and contract rules vary",
          text: "Exact definitions and timeframes vary across chart readers, and lot sizes, margin rules, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around candlestick patterns, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses if price moves sharply against a pattern trade.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A candlestick pattern does not guarantee a reversal, continuation, or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Pattern measurements and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Total candle range is high minus low, and body size is |Close − Open|. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Candle range, body size, and long futures P&L per unit",
          expression: "Range = High − Low;  Body = |Close − Open|;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "High", meaning: "Highest traded price in the candle period, in rupees" },
            { symbol: "Low", meaning: "Lowest traded price in the candle period, in rupees" },
            { symbol: "Close", meaning: "Closing price of the candle period, in rupees" },
            { symbol: "Open", meaning: "Opening price of the candle period, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Candle anatomy and losing scenarios on hypothetical Cauvery Bearings Ltd",
          scenario:
            "Suppose a session candle on hypothetical Cauvery Bearings Ltd has Open = ₹500, High = ₹524, Low = ₹490, and Close = ₹512. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Total range and body size per unit",
              detail:
                "Range = ₹524 − ₹490 = ₹34 per unit. Body = |₹512 − ₹500| = ₹12 per unit (bullish close above open).",
            },
            {
              label: "Losing long futures scenario if price drops to ₹499 after a ₹512 long entry",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹512, and price pulls back to ₹499. Long futures P&L = (₹499 − ₹512) × 100 = −₹1,300 per lot (₹13 loss per unit).",
            },
            {
              label: "Favourable move comparison if price rises to ₹526",
              detail:
                "If price instead advances from ₹512 to ₹526 on a 100-unit long futures position, P&L = (₹526 − ₹512) × 100 = +₹1,400 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹499 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹515 call for ₹7 per unit (₹700 outlay) and price closed at ₹499 at expiry. Payoff = max(0, ₹499 − ₹515) = ₹0; net loss = −₹7 × 100 = −₹700 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical candle, the total range was ₹34 and the body was ₹12. Even with a bullish close at ₹512, a pullback to ₹499 produced a −₹1,300 loss on the 100-unit long futures position or a −₹700 full-premium loss on the ₹515 long call.",
        },
      ],
    },
    {
      heading: "Limits of candlestick patterns and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Candlestick pattern names can make chart reading feel mechanical, creating common mistakes when markets behave differently.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Treating pattern names as guarantees:** A doji or engulfing candle can appear mid-trend and be followed by continuation or chop rather than a clean reversal.",
            "**Ignoring surrounding price context:** A candle inside a tight range or against a strong momentum move has a different context from a candle at a major swing.",
            "**Overlooking seller and short-futures exposure:** Shorting or writing uncovered options on a pattern can result in steep losses if price moves sharply the other way.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Doji",
      definition:
        "A candlestick whose opening and closing prices are nearly equal, resulting in a very small body.",
    },
    {
      term: "Engulfing formation",
      definition:
        "A two-candle price formation where the second candle's body spans across the preceding candle's body.",
    },
    {
      term: "Wicks",
      definition:
        "Thin lines above and below a candlestick body showing the highest and lowest traded prices in the period.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating a candlestick pattern name as a guaranteed signal of future price direction or profit.",
    "Ignoring timeframe and broader price context when reading candle wicks and bodies.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Common candlestick formations such as dojis, engulfing pairs, and long-wick candles describe OHLC price relationships over one or two periods.",
    "Candlestick patterns summarize past price action and do not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What characterizes a doji candlestick?",
      options: [
        "Open and close prices are nearly equal, leaving a very small body",
        "The candle is guaranteed to reverse the trend on the next bar",
        "The closing price is always double the opening price",
        "The candle has zero high-to-low range",
      ],
      correctIndex: 0,
      explanation:
        "A doji forms when open and close prices are very close to each other, creating a minimal body.",
    },
    {
      question:
        "A candle has High = ₹390 and Low = ₹365. What is the candle's total range per unit?",
      options: ["₹25", "₹755", "₹365", "₹390"],
      correctIndex: 0,
      explanation:
        "Total candle range is High minus Low: ₹390 − ₹365 = ₹25 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹400 and price drops to ₹386. What is the P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹38,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹386 − ₹400 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "Why can a trade entered after a candlestick pattern still lose money?",
      options: [
        "Because past candle shapes do not guarantee what buyers and sellers will do next, and price can move against the trade",
        "Because candlestick patterns prevent prices from moving after entry",
        "Because a long position is protected from losses when prices fall",
        "Because candle wicks lock in a fixed profit",
      ],
      correctIndex: 0,
      explanation:
        "Candlestick formations reflect past price movement rather than guaranteed future outcomes, so adverse moves can cause losses.",
    },
  ],
  faqs: [
    {
      question: "Does a single candlestick pattern like a doji or engulfing bar guarantee a reversal?",
      answer:
        "No. Price can continue in the prior direction, move sideways, or reverse; no candlestick pattern guarantees the next move.",
    },
    {
      question: "Why do wicks matter when reading candlestick patterns?",
      answer:
        "Wicks show how far price reached above or below the open and close during that period, giving context on intrabar swings alongside the body.",
    },
  ],
  related: [],
};