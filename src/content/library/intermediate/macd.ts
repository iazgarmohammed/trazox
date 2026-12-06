import type { Lesson } from "@/content/types";

export const macdExplained: Lesson = {
  slug: "macd-explained",
  title: "MACD Explained",
  description:
    "Learn how MACD compares two exponential moving averages and a signal line, calculate MACD values and P&L per unit and lot, and see risks.",
  intro:
    "Moving Average Convergence Divergence (MACD) is a momentum and trend-following indicator built from two exponential moving averages (EMAs) of different lengths, a signal line EMA, and a histogram showing their spread. Like other chart indicators, MACD summarizes historical price dynamics rather than guaranteeing future direction or profit. This lesson covers MACD mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "macd",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain how the MACD line, signal line, and histogram are derived from exponential moving averages.",
    "Calculate MACD line values, histogram spreads, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading MACD crossovers or divergences loses money.",
  ],
  sections: [
    {
      heading: "How MACD is built from moving averages",
      blocks: [
        {
          type: "paragraph",
          text: "**MACD** (Moving Average Convergence Divergence) compares a shorter-lookback **exponential moving average (EMA)** against a longer-lookback EMA over a chosen price series (commonly closing prices). Conventional settings often use 12 and 26 periods for the base EMAs and a 9-period EMA for the signal line, though parameters vary across setups.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**MACD line:** The shorter EMA minus the longer EMA over the selected periods.",
            "**Signal line:** An EMA of the MACD line itself, used as a smoother reference line.",
            "**Histogram:** The difference between the MACD line and the signal line, plotted as vertical bars around a zero baseline.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Indicator settings and contract rules vary",
          text: "MACD lookback periods, price inputs, lot sizes, margin requirements, expiry schedules, and transaction charges vary across markets and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around MACD crossovers or zero-line moves, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses during sharp reversals.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A MACD line crossover, signal-line cross, or histogram shift does not guarantee future price direction or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "MACD formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "In price units, the MACD line equals the shorter EMA minus the longer EMA, and the histogram equals the MACD line minus the signal line. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "MACD line, histogram, and long futures P&L per unit",
          expression: "MACD = EMA_fast − EMA_slow;  Histogram = MACD − Signal;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "EMA_fast", meaning: "Shorter-period exponential moving average, in rupees" },
            { symbol: "EMA_slow", meaning: "Longer-period exponential moving average, in rupees" },
            { symbol: "Signal", meaning: "Signal-line exponential moving average of MACD, in rupees" },
            { symbol: "Histogram", meaning: "Spread between MACD line and signal line, in rupees" },
          ],
        },
        {
          type: "example",
          title: "MACD calculation and losing scenarios on hypothetical Cauvery Alloys Ltd",
          scenario:
            "Suppose on hypothetical Cauvery Alloys Ltd at a given session, EMA_fast = ₹318, EMA_slow = ₹310, and the signal line = ₹306. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate MACD line and histogram spread",
              detail:
                "MACD = ₹318 − ₹310 = +₹8.00 per unit. Histogram = +₹8.00 − ₹306.00 = −₹298.00 per unit (or if expressed with a signal reading of +₹5.00, Histogram = +₹8.00 − (+₹5.00) = +₹3.00).",
            },
            {
              label: "Losing long futures scenario if price drops to ₹305 after a ₹318 long entry",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹318, and price pulls back to ₹305. Long futures P&L = (₹305 − ₹318) × 100 = −₹1,300 per lot (₹13 loss per unit).",
            },
            {
              label: "Upward move comparison if price rises from ₹318 to ₹331",
              detail:
                "If price instead advances from ₹318 to ₹331 on a 100-unit long futures position, P&L = (₹331 − ₹318) × 100 = +₹1,300 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹305 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹320 call for ₹7 per unit (₹700 outlay) and price closed at ₹305 at expiry. Payoff = max(0, ₹305 − ₹320) = ₹0; net loss = −₹7 × 100 = −₹700 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical setup, EMA_fast minus EMA_slow gave a +₹8.00 MACD reading. Even so, entering long at ₹318 and seeing price drop to ₹305 produced a −₹1,300 loss per lot on the 100-unit long futures trade, while buying a ₹320 call for ₹7 lost 100% of its ₹700 premium at ₹305.",
        },
      ],
    },
    {
      heading: "Limits of MACD and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Because MACD is built from exponential moving averages of past prices, using it mechanically leads to common errors.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Lagging signals during fast reversals:** Moving averages react after price has already moved, so crossovers can arrive late after a sharp swing.",
            "**Whipsaws in sideways markets:** When price chops in a range, MACD and its signal line can cross repeatedly with poor follow-through.",
            "**Overlooking seller and short-futures exposure:** Shorting or writing uncovered options against a sudden trend reversal can produce losses exceeding initial margin or collected premium.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "MACD",
      definition:
        "Moving Average Convergence Divergence, a momentum and trend indicator comparing two exponential moving averages alongside a signal line and histogram.",
    },
    {
      term: "Signal line",
      definition:
        "An exponential moving average of the MACD line used to compare against current MACD readings.",
    },
    {
      term: "Histogram",
      definition:
        "The difference between the MACD line and the signal line, plotted around a zero line.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating a MACD crossover as a reliable prediction of the next price move.",
    "Ignoring how choppy, sideways markets can cause repeated MACD whipsaws.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "MACD compares a faster EMA and a slower EMA, pairing a signal line and histogram to show moving-average spread over time.",
    "MACD summarizes historical price momentum and does not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How is the MACD line calculated from two exponential moving averages?",
      options: [
        "Shorter-period EMA minus longer-period EMA",
        "Longer-period EMA multiplied by the lot size",
        "A company's annual net profit divided by share price",
        "Fixed brokerage minus exchange tax",
      ],
      correctIndex: 0,
      explanation:
        "The MACD line equals the shorter-lookback EMA minus the longer-lookback EMA.",
    },
    {
      question:
        "If EMA_fast is ₹420 and EMA_slow is ₹408, what is the MACD line value per unit?",
      options: ["+₹12", "−₹12", "+₹828", "+₹420"],
      correctIndex: 0,
      explanation:
        "MACD = EMA_fast − EMA_slow = ₹420 − ₹408 = +₹12 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹360 and price drops to ₹348. What is the P&L per lot before charges?",
      options: ["+₹1,200", "−₹1,200", "−₹12", "+₹34,800"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹348 − ₹360 = −₹12. Multiplied by 100 units, that is −₹1,200 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹9 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹9", "−₹900", "−₹90"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹9 × 100 = −₹900 per lot.",
    },
    {
      question:
        "Why can MACD produce late signals or false crossovers?",
      options: [
        "Because it is computed from exponential moving averages of past prices, which lag turning points and can whip back and forth in sideways markets",
        "Because MACD predicts exact future closing prices with certainty",
        "Because long futures positions are protected from losses when prices drop",
        "Because moving averages never change when prices move",
      ],
      correctIndex: 0,
      explanation:
        "Moving averages are backward-looking and can lag sharp turns or cross back and forth during range-bound markets.",
    },
  ],
  faqs: [
    {
      question: "What does the MACD histogram show?",
      answer:
        "The histogram shows the difference between the MACD line and the signal line, helping visualize when their spread widens or narrows.",
    },
    {
      question: "Does a bullish MACD crossover guarantee that price will keep rising?",
      answer:
        "No. Price can stall or reverse after a crossover, causing losses on a long trade.",
    },
  ],
  related: [],
};