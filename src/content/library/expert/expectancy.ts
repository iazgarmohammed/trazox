import type { Lesson } from "@/content/types";

export const expectancyExplained: Lesson = {
  slug: "expectancy-explained",
  title: "Expectancy Explained",
  description:
    "Learn how trading expectancy combines win rate, average win, and average loss per trade, calculate expectancy and P&L per unit and lot, and see risks.",
  intro:
    "Expectancy measures the average profit or loss a trading system generates per trade over a sample by combining win rate with average winning trade size and loss rate with average losing trade size. A positive historical expectancy summarizes past sample math rather than guaranteeing future trades, win rates, or profit. This lesson covers expectancy formulas, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "expectancy",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain how expectancy links win rate, loss rate, average win, and average loss into an average per-trade outcome.",
    "Calculate rupee expectancy, R-multiple expectancy, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a strategy with positive historical expectancy still suffers losing streaks or negative realized returns.",
  ],
  sections: [
    {
      heading: "How expectancy combines win rate and payoff size",
      blocks: [
        {
          type: "paragraph",
          text: "**Expectancy** is the probability-weighted average gain or loss per trade across a sample of trades. Looking at win rate alone is incomplete because a system with a high win rate can still lose money overall if occasional losses are much larger than typical wins.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Win rate and loss rate:** If win rate is W (as a decimal), then loss rate is (1 − W) assuming no breakeven trades.",
            "**Payoff asymmetry:** Large average wins relative to average losses can offset a win rate below 50%, whereas oversized losses can turn a high win rate negative.",
            "**Sample sensitivity:** Past sample estimates of win rate and average payoff can shift abruptly when market volatility or regime changes.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Costs, lot sizes, and contract rules vary",
          text: "Brokerage, STT, exchange transaction charges, stamp duty, GST, lot sizes, margin rules, and expiry schedules vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around an expectancy framework, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses during losing streaks or tail events.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A positive historical expectancy calculation does not guarantee future win rates, payoff ratios, or trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Expectancy formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "In rupees per trade (ignoring brokerage, taxes, and exchange fees), expectancy equals (Win Rate × Average Win) minus (Loss Rate × Average Loss Magnitude). For a single long futures trade, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Per-trade expectancy and long futures P&L per unit",
          expression: "Expectancy = (W × AvgWin) − ((1 − W) × AvgLoss);  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "W", meaning: "Historical or assumed winning trade fraction (between 0 and 1)" },
            { symbol: "AvgWin", meaning: "Average profit on winning trades, in rupees" },
            { symbol: "AvgLoss", meaning: "Average loss magnitude on losing trades, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Comparing two strategies and a losing sequence on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose we evaluate two hypothetical strategies trading 1 hypothetical lot of 100 units of Cauvery Power Ltd per trade (ignoring brokerage, taxes, and margin rules): Strategy A wins 40% of trades (W = 0.40) with AvgWin = ₹2,500 and AvgLoss = ₹1,000; Strategy B wins 70% of trades (W = 0.70) with AvgWin = ₹800 and AvgLoss = ₹2,500.",
          steps: [
            {
              label: "Calculate expectancy for Strategy A (40% win rate)",
              detail:
                "Expectancy_A = (0.40 × ₹2,500) − (0.60 × ₹1,000) = ₹1,000 − ₹600 = +₹400 per trade.",
            },
            {
              label: "Calculate expectancy for Strategy B (70% win rate)",
              detail:
                "Expectancy_B = (0.70 × ₹800) − (0.30 × ₹2,500) = ₹560 − ₹750 = −₹190 per trade (negative expectancy despite winning 70% of the time).",
            },
            {
              label: "Losing futures trade illustration inside Strategy A",
              detail:
                "Suppose Strategy A goes long 1 lot (100 units) of futures at ₹320 and hits its stop at ₹310. Long futures P&L = (₹310 − ₹320) × 100 = −₹1,000 per lot (₹10 loss per unit)—and four consecutive losses cost −₹4,000 even with positive expectancy.",
            },
            {
              label: "Losing long call scenario if a trader buys 1 lot of a ₹325 call for ₹8 and price closes at ₹310",
              detail:
                "Payoff = max(0, ₹310 − ₹325) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical comparison, Strategy A had a lower win rate (40%) yet positive sample expectancy (+₹400 per trade), while Strategy B had a high win rate (70%) yet negative expectancy (−₹190 per trade) due to oversized losses. Even under Strategy A, individual futures trades lost −₹1,000 per lot and streaks of losses still occurred.",
        },
      ],
    },
    {
      heading: "Limits of expectancy and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Expectancy clarifies the balance between win frequency and payoff size, but relying on a single sample figure creates common traps.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Chasing high win rates with uncapped downside:** Strategies that collect small frequent gains while risking huge tail losses can show high win rates right up until a severe drawdown.",
            "**Ignoring transaction costs and slippage:** Small positive expectancy per trade can turn negative once brokerage, taxes, and bid-ask spreads are deducted.",
            "**Assuming future trades match past sample averages:** Market volatility and trend conditions change, so realized win rate and average payoff can deviate sharply from historical estimates.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Expectancy",
      definition:
        "The probability-weighted average profit or loss per trade, calculated from win rate, average winning trade size, loss rate, and average losing trade size.",
    },
    {
      term: "Win rate",
      definition:
        "The proportion or percentage of total trades in a sample that close with a profit.",
    },
    {
      term: "Payoff ratio",
      definition:
        "The ratio of average winning trade size to average losing trade size.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Judging a trading approach solely by its win percentage while ignoring the size of losing trades.",
    "Omitting transaction costs, taxes, and slippage when calculating net per-trade expectancy.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Expectancy combines win rate and average win size against loss rate and average loss size to measure average per-trade outcome.",
    "A high win rate does not guarantee positive expectancy, and a positive historical expectancy does not guarantee future profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "Which inputs are required to calculate per-trade rupee expectancy?",
      options: [
        "Win rate, average winning trade size, loss rate, and average losing trade size",
        "Only the percentage of winning trades in the sample",
        "Only the contract lot size and expiry date",
        "A guaranteed future return set by the exchange",
      ],
      correctIndex: 0,
      explanation:
        "Expectancy weights both the probability and size of wins against the probability and size of losses.",
    },
    {
      question:
        "A system has a 50% win rate (W = 0.50), an average win of ₹1,800, and an average loss of ₹1,200. What is the expectancy per trade before charges?",
      options: ["+₹300", "−₹300", "+₹600", "+₹1,500"],
      correctIndex: 0,
      explanation:
        "(0.50 × ₹1,800) − (0.50 × ₹1,200) = ₹900 − ₹600 = +₹300 per trade.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹280 and exits at ₹267. What is the P&L per lot before charges?",
      options: ["+₹1,300", "−₹1,300", "−₹13", "+₹26,700"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹267 − ₹280 = −₹13. Multiplied by 100 units, that is −₹1,300 per lot.",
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
        "How can a strategy with an 80% win rate still have negative expectancy?",
      options: [
        "When the remaining 20% losing trades are large enough to outweigh the combined gains of the 80% winning trades",
        "Because win rates above 50% are mathematically impossible",
        "Because winning trades always lose money after settlement",
        "Because positive expectancy requires a 100% win rate",
      ],
      correctIndex: 0,
      explanation:
        "If average losses are more than four times larger than average wins, an 80% win rate still yields a negative average outcome per trade.",
    },
  ],
  faqs: [
    {
      question: "Can a strategy with a win rate below 50% still have positive expectancy?",
      answer:
        "Yes, if the average profit on winning trades is sufficiently larger than the average loss on losing trades so that (W × AvgWin) exceeds ((1 − W) × AvgLoss), though future performance is never guaranteed.",
    },
    {
      question: "Does a positive historical expectancy prevent losing streaks?",
      answer:
        "No. Even with positive expected value per trade, sequences of consecutive losses occur naturally due to randomness and shifting market conditions.",
    },
  ],
  related: [],
};