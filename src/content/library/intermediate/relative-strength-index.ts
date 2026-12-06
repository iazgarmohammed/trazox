import type { Lesson } from "@/content/types";

export const relativeStrengthIndexExplained: Lesson = {
  slug: "relative-strength-index-explained",
  title: "Relative Strength Index Explained",
  description:
    "Learn how the Relative Strength Index (RSI) measures recent gain and loss averages on a 0–100 scale, calculate RSI and P&L per unit and lot, and see risks.",
  intro:
    "The Relative Strength Index (RSI) is a momentum oscillator bounded between 0 and 100 that compares the size of recent upward price changes against recent downward price changes over a chosen lookback period, commonly 14 periods. Like other technical indicators, RSI organizes historical price momentum rather than guaranteeing future direction or profit. This lesson covers RSI mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "relative-strength-index",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain how RSI compares average gains and average losses over a lookback period on a 0 to 100 scale.",
    "Calculate relative strength (RS), RSI, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading around RSI readings loses money.",
  ],
  sections: [
    {
      heading: "How the Relative Strength Index works",
      blocks: [
        {
          type: "paragraph",
          text: "The **Relative Strength Index (RSI)** tracks the ratio of **average gain** to **average loss** across a lookback window of n periods (commonly 14 bars) and rescales that ratio onto an oscillator from 0 to 100.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**0 to 100 oscillator scale:** Higher readings reflect larger average gains relative to average losses over the window; lower readings reflect larger average losses relative to average gains.",
            "**Conventional reference zones:** Traders often watch readings near 70 or above and near 30 or below as reference levels rather than guaranteed turning points.",
            "**Momentum can stay stretched:** A strong trend can keep RSI elevated or depressed longer than expected while price continues moving against a contrarian trade.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Lookback lengths and contract rules vary",
          text: "RSI lookback settings and smoothing formulas vary across platforms, and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around RSI readings, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses when price keeps moving past an indicator level.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "An RSI reading above 70, below 30, or crossing a mid-line does not guarantee a reversal, continuation, or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "RSI formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Relative strength (RS) is average gain divided by average loss over the lookback window (when average loss is greater than zero), and RSI is 100 minus (100 ÷ (1 + RS)). Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Relative Strength, RSI, and long futures P&L per unit",
          expression: "RS = AvgGain ÷ AvgLoss;  RSI = 100 − (100 ÷ (1 + RS));  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "AvgGain", meaning: "Average upward price gain per period over the lookback window, in rupees" },
            { symbol: "AvgLoss", meaning: "Average downward price loss magnitude per period over the lookback window, in rupees" },
            { symbol: "RS", meaning: "Ratio of average gain to average loss" },
            { symbol: "RSI", meaning: "Relative Strength Index oscillator value on a 0–100 scale" },
          ],
        },
        {
          type: "example",
          title: "Calculating RSI and losing scenarios on hypothetical Pennar Cables Ltd",
          scenario:
            "Suppose over a lookback window for hypothetical Pennar Cables Ltd, average gain is ₹6.00 per period and average loss is ₹2.00 per period. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate RS and RSI",
              detail:
                "RS = ₹6.00 ÷ ₹2.00 = 3.00. RSI = 100 − (100 ÷ (1 + 3.00)) = 100 − (100 ÷ 4) = 100 − 25 = 75.0.",
            },
            {
              label: "Losing short futures scenario if price rises from ₹310 to ₹324 after an RSI-75 short entry",
              detail:
                "Suppose a trader sells 1 hypothetical lot of 100 units of futures at ₹310 because RSI is at 75.0, and price keeps climbing to ₹324. Short futures P&L = (₹310 − ₹324) × 100 = −₹1,400 per lot (₹14 loss per unit).",
            },
            {
              label: "Pullback comparison if price drops from ₹310 to ₹298",
              detail:
                "If price instead pulls back from ₹310 to ₹298 on a 100-unit short futures position, P&L = (₹310 − ₹298) × 100 = +₹1,200 per lot.",
            },
            {
              label: "Losing long put scenario if price closes at ₹324 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹305 put for ₹7 per unit (₹700 outlay) expecting a drop, and price closed at ₹324 at expiry. Payoff = max(0, ₹305 − ₹324) = ₹0; net loss = −₹7 × 100 = −₹700 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "With average gain of ₹6.00 and average loss of ₹2.00 in this hypothetical setup, RS equals 3.00 and RSI equals 75.0. Yet shorting futures at ₹310 when price kept rising to ₹324 produced a −₹1,400 loss per lot, while buying a ₹305 put for ₹7 lost 100% of its ₹700 premium at ₹324.",
        },
      ],
    },
    {
      heading: "Limits of RSI and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "RSI is a widely used momentum oscillator, but treating its numbers as automatic reversal triggers leads to common losses.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Shorting every high RSI reading:** In strong uptrends, high RSI readings can persist while price climbs further against a short trade.",
            "**Buying every low RSI reading:** In strong downtrends, low RSI readings can persist while price continues falling against a long trade.",
            "**Overlooking seller and short-futures exposure:** Shorting or writing uncovered options against a persistent trend can produce losses exceeding initial margin or collected premium.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Relative Strength Index (RSI)",
      definition:
        "A momentum oscillator bounded between 0 and 100 that compares average recent gains against average recent losses over a lookback window.",
    },
    {
      term: "Relative strength (RS)",
      definition:
        "The ratio of average period gain to average period loss over the chosen RSI lookback window.",
    },
    {
      term: "Oscillator",
      definition:
        "A technical indicator plotted along a bounded scale or around a centerline to track price momentum over time.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating an RSI reading above 70 or below 30 as a guaranteed signal that price must reverse immediately.",
    "Ignoring how strong trends can keep RSI elevated or low while price moves further against a contrarian position.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "The Relative Strength Index (RSI) scales the ratio of average recent gains to average recent losses onto a 0 to 100 oscillator.",
    "RSI summarizes historical price momentum and does not guarantee future price direction, reversals, or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What range does the Relative Strength Index (RSI) oscillator span?",
      options: [
        "0 to 100",
        "−1 to +1",
        "0 to 1,000,000",
        "10% to 90% fixed tax rate",
      ],
      correctIndex: 0,
      explanation:
        "RSI rescales the ratio of average gains to average losses onto a 0 to 100 scale.",
    },
    {
      question:
        "If average gain is ₹4.00 and average loss is ₹4.00 over the lookback window, what is RS and what is the RSI value?",
      options: [
        "RS = 1.00 and RSI = 50.0",
        "RS = 4.00 and RSI = 80.0",
        "RS = 0.00 and RSI = 0.0",
        "RS = 2.00 and RSI = 66.7",
      ],
      correctIndex: 0,
      explanation:
        "RS = ₹4.00 ÷ ₹4.00 = 1.00. RSI = 100 − (100 ÷ (1 + 1.00)) = 100 − 50 = 50.0.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹260 and price drops to ₹247. What is the P&L per lot before charges?",
      options: ["+₹1,300", "−₹1,300", "−₹13", "+₹24,700"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹247 − ₹260 = −₹13. Multiplied by 100 units, that is −₹1,300 per lot.",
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
        "Why can fading a high RSI reading in a strong uptrend cause a loss?",
      options: [
        "Because price can continue climbing in a strong trend while RSI stays elevated, moving against a short position",
        "Because an RSI above 70 legally caps the stock price at its current level",
        "Because short positions are protected from losses when prices rise",
        "Because RSI measures dividend yields instead of price momentum",
      ],
      correctIndex: 0,
      explanation:
        "High RSI readings do not stop prices from rising further in a trend, which can produce losses on short positions.",
    },
  ],
  faqs: [
    {
      question: "Does an RSI reading above 70 guarantee that price will fall?",
      answer:
        "No. An elevated RSI reflects strong recent upward momentum relative to downward moves over the lookback window; price can keep rising or chop sideways.",
    },
    {
      question: "What happens if average loss is zero over the lookback window?",
      answer:
        "If there were no downward price losses over the lookback window (AvgLoss = 0), dividing by zero is undefined in the basic RS ratio and RSI approaches 100.",
    },
  ],
  related: [],
};