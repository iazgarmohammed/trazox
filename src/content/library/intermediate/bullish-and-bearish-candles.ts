import type { Lesson } from "@/content/types";

export const bullishAndBearishCandlesExplained: Lesson = {
  slug: "bullish-and-bearish-candles-explained",
  title: "Bullish and Bearish Candles Explained",
  description:
    "Learn how bullish and bearish candlesticks show open, high, low, and close prices, calculate P&L per unit and per lot, and see trading risks.",
  intro:
    "Candlestick charts summarize price movement over a chosen period using four values: open, high, low, and close. A bullish candle shows a close above the open over that period, while a bearish candle shows a close below the open—neither guarantees what the next candle will do. This lesson covers candle structure, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "bullish-and-bearish-candles",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain how open, high, low, and close prices form a candlestick's body and wicks (shadows) for bullish and bearish periods.",
    "Calculate candle range, body size, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a trade entered after a bullish or bearish candle loses money.",
  ],
  sections: [
    {
      heading: "How bullish and bearish candles are read",
      blocks: [
        {
          type: "paragraph",
          text: "A **candlestick** summarizes price action over a fixed timeframe—such as 5 minutes, 1 hour, or 1 day—using four price points: **open**, **high**, **low**, and **close**.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Bullish candle:** The closing price for the period is higher than the opening price (close > open). The rectangular **body** spans from open to close.",
            "**Bearish candle:** The closing price for the period is lower than the opening price (close < open). The rectangular body spans from close to open.",
            "**Wicks (or shadows):** Thin lines extending above and below the body show the period's highest and lowest traded prices relative to the body.",
          ],
        },
        {
          type: "paragraph",
          text: "A single candle records what happened during a past window; it does not lock in the direction of the next window. All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Chart conventions and contract rules vary",
          text: "Candlestick colours, timeframes, lot sizes, margin rules, expiry schedules, and transaction charges vary across platforms and markets and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—alongside candlestick charts, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A bullish or bearish candle does not guarantee continuation or profit on the next candle or trade. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Candle metrics and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "From a candle's OHLC values, total range is high minus low, and body size is the absolute difference between open and close. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Candlestick range and body size",
          expression: "Candle range = High − Low;  Body size = |Close − Open|",
          variables: [
            { symbol: "High", meaning: "Highest traded price during the candle period, in rupees" },
            { symbol: "Low", meaning: "Lowest traded price during the candle period, in rupees" },
            { symbol: "Open", meaning: "First traded price of the candle period, in rupees" },
            { symbol: "Close", meaning: "Last traded price of the candle period, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Reading candles and a losing trade on hypothetical Noyyal Polymers Ltd",
          scenario:
            "Suppose a session candle for hypothetical Noyyal Polymers Ltd has Open = ₹400, High = ₹425, Low = ₹392, and Close = ₹418. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Candle classification, range, and body size",
              detail:
                "Because Close (₹418) is above Open (₹400), this period's candle is bullish. Candle range = ₹425 − ₹392 = ₹33 per unit. Body size = |₹418 − ₹400| = ₹18 per unit.",
            },
            {
              label: "Losing long futures scenario if price drops to ₹405",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹418 after the bullish candle, and price falls to ₹405. Long futures P&L = (₹405 − ₹418) × 100 = −₹1,300 per lot (₹13 loss per unit).",
            },
            {
              label: "Sustained move comparison if price rises to ₹430",
              detail:
                "If price instead advances to ₹430 from a ₹418 long futures entry, P&L = (₹430 − ₹418) × 100 = +₹1,200 per lot.",
            },
            {
              label: "Losing long call scenario if price drops to ₹405 at expiry",
              detail:
                "If a trader instead bought 1 lot of a ₹420 call for ₹6 per unit (₹600 outlay) and price closed at ₹405 at expiry, payoff = max(0, ₹405 − ₹420) = ₹0; net loss = −₹6 × 100 = −₹600 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "This hypothetical candle closed ₹18 above its open with a ₹33 total range, making it bullish over that window. Yet entering a long position does not protect against a pullback—dropping to ₹405 produced a −₹1,300 loss on the 100-unit long futures trade or a −₹600 full-premium loss on the ₹420 long call.",
        },
      ],
    },
    {
      heading: "Limits of candlestick reading and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Candlesticks organize historical price data clearly, but treating individual candles as automatic trade triggers leads to common errors.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Assuming a bullish candle means the next candle must rise:** A strong green or bullish candle can be followed immediately by selling or a gap down.",
            "**Ignoring timeframe context:** A 5-minute bullish candle inside a broader downtrend behaves differently from a daily move on a larger chart.",
            "**Overlooking seller and short-futures risk:** Shorting after a bearish candle or writing options without a hedge can produce large losses if price reverses sharply upward.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Bullish candle",
      definition:
        "A candlestick whose closing price for the period is higher than its opening price.",
    },
    {
      term: "Bearish candle",
      definition:
        "A candlestick whose closing price for the period is lower than its opening price.",
    },
    {
      term: "Wicks",
      definition:
        "The thin lines extending above and below a candlestick body showing the high and low prices reached during the period.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating a single bullish or bearish candle as a guaranteed signal of what the next candle or session will do.",
    "Confusing the candle body (open to close range) with the full period range (high to low).",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price changes or premiums by the lot size.",
  ],
  keyTakeaways: [
    "A bullish candle closes above its open over the period, while a bearish candle closes below its open over the period.",
    "Candlesticks record past OHLC price action and do not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What defines a bullish candlestick over a chosen period?",
      options: [
        "The closing price is higher than the opening price",
        "The closing price is lower than the opening price",
        "The candle has zero trading volume",
        "the next candle will close at the same price",
      ],
      correctIndex: 0,
      explanation:
        "A candle is bullish over its period when the closing price is higher than the opening price.",
    },
    {
      question:
        "A candle has Open = ₹250, High = ₹268, Low = ₹242, and Close = ₹244. How is this candle classified and what is its body size?",
      options: [
        "Bullish candle with a ₹26 body size",
        "Bearish candle with a ₹6 body size",
        "Bullish candle with a ₹6 body size",
        "Bearish candle with a ₹26 body size",
      ],
      correctIndex: 1,
      explanation:
        "Because Close (₹244) is below Open (₹250), it is bearish. Body size is |₹244 − ₹250| = ₹6 per unit (total range is ₹268 − ₹242 = ₹26).",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹320 and price drops to ₹311. What is the P&L per lot before charges?",
      options: ["+₹900", "−₹900", "−₹9", "+₹31,100"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹311 − ₹320 = −₹9. Multiplied by 100 units, that is −₹900 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹10 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹10", "−₹1,000", "−₹100"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹10 × 100 = −₹1,000 per lot.",
    },
    {
      question:
        "Why does a bearish candle over one session not guarantee a loss for a trader who is long, or a profit for a trader who is short?",
      options: [
        "Because price action over a single past period does not determine what prices will do next",
        "Because bearish candles force prices to zero at market close",
        "Because a bearish candle removes all risk from a short position",
        "Because candles only show brokerage charges",
      ],
      correctIndex: 0,
      explanation:
        "A candlestick summarizes past price movement over a set window; future price moves can go in either direction.",
    },
  ],
  faqs: [
    {
      question: "What do the upper and lower wicks on a candle tell me?",
      answer:
        "The upper wick shows the highest price reached above the candle body during that period, and the lower wick shows the lowest price reached below the candle body during that period.",
    },
    {
      question: "Does a bearish candle always mean the overall trend is bearish?",
      answer:
        "No. A single bearish candle only shows that the close was below the open for that specific timeframe; it can occur as a brief pullback inside a broader uptrend.",
    },
  ],
  related: [],
};