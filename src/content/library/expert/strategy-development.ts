import type { Lesson } from "@/content/types";

export const strategyDevelopmentExplained: Lesson = {
  slug: "strategy-development-explained",
  title: "Strategy Development Explained",
  description:
  "Learn to develop trading strategies using market hypotheses, entry and exit rules, historical testing, validation, and risk analysis.",
  intro:
    "Strategy development is the structured lifecycle of formulating a market hypothesis, translating it into unambiguous entry, exit, and position-sizing rules, testing it across in-sample and out-of-sample data with realistic costs, and monitoring live execution. Following a disciplined development workflow reduces curve-fitting errors rather than guaranteeing profitable strategies or preventing regime changes. This lesson covers strategy development stages, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "strategy-development",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Trace the stages of strategy development from hypothesis and rule specification to in-sample testing, out-of-sample validation, and forward monitoring.",
    "Calculate net strategy performance after transaction costs, out-of-sample variance, and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where an overfitted or cost-heavy strategy loses money during out-of-sample or live execution.",
  ],
  sections: [
    {
      heading: "Stages of structured strategy development",
      blocks: [
        {
          type: "paragraph",
          text: "**Strategy development** moves systematically from a clear market premise to testable rules rather than searching randomly for indicators that fit past charts:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Hypothesis and market selection:** Defining what price behaviour you are studying (for example, post-consolidation breakouts or volatility contractions) and which liquid instruments fit.",
            "**Rule codification:** Writing exact entry triggers, invalidation stops, profit exits, and position-sizing formulas with zero ambiguity.",
            "**In-sample testing with realistic friction:** Evaluating the rules on a historical training window while deducting brokerage, statutory levies, and assumed slippage.",
            "**Out-of-sample validation and forward testing:** Checking frozen rules on unseen historical windows and real-time sessions before deploying meaningful capital.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Data conventions, charges, and contract rules vary",
          text: "Corporate action adjustments, continuous futures roll methods, brokerage plans, statutory levies, lot sizes, margin rules, and expiry schedules vary across markets and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When developing strategies for derivatives—such as futures or options—leverage must be modelled explicitly because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. High notional leverage amplifies percentage drawdowns whenever live behaviour diverges from test samples.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Completing backtests, out-of-sample checks, and forward runs does not guarantee future trading profit or protect against market regime shifts. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "In-sample versus out-of-sample P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Net strategy P&L across N trades equals gross trade P&L minus total transaction charges and slippage (N × Cost_rt). Comparing net P&L per trade in the in-sample window against the out-of-sample window reveals how much performance degrades on unseen data. Ignoring charges on a single long futures trade, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Net strategy P&L, per-trade net average, and long futures P&L per unit",
          expression: "Net P&L = Gross P&L − (N × Cost_rt);  Avg Net = Net P&L ÷ N;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Gross P&L", meaning: "Total price-difference P&L across N trades before costs, in rupees" },
            { symbol: "N, Cost_rt", meaning: "Number of round-trip trades and assumed all-in cost per trade, in rupees" },
            { symbol: "Avg Net", meaning: "Average net profit or loss per trade after costs, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "In-sample tuning versus out-of-sample losses on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a developer tests a breakout rule on hypothetical Cauvery Power Ltd trading 1 hypothetical lot of 100 units per trade with an assumed illustrative round-trip cost and slippage of Cost_rt = ₹150 per trade. On a 10-trade in-sample window, gross P&L is +₹4,500. The frozen rule is then tested on a 4-trade out-of-sample window: Trade 1 long futures from ₹300 to ₹312 (+₹1,200 gross); Trade 2 long futures from ₹316 to ₹301 (−₹1,500 gross); Trade 3 long futures from ₹305 to ₹293 (−₹1,200 gross); Trade 4 buys 1 lot of a ₹300 call for ₹8 per unit and closes at ₹290 at expiry (−₹800 gross). Ignore actual tax slabs and margin rules.",
          steps: [
            {
              label: "Calculate in-sample net P&L and per-trade average across 10 trades",
              detail:
                "In-sample cost drag = 10 × ₹150 = ₹1,500. In-sample Net P&L = +₹4,500 − ₹1,500 = +₹3,000 (+₹300 net per trade).",
            },
            {
              label: "Calculate out-of-sample gross P&L across the 4 unseen trades",
              detail:
                "Trade 1 = (₹312 − ₹300) × 100 = +₹1,200. Trade 2 = (₹301 − ₹316) × 100 = −₹1,500 (₹15 loss per unit). Trade 3 = (₹293 − ₹305) × 100 = −₹1,200 (₹12 loss per unit). Trade 4 = −₹8 × 100 = −₹800 (100% of premium paid). Out-of-sample Gross P&L = +₹1,200 − ₹1,500 − ₹1,200 − ₹800 = −₹2,300.",
            },
            {
              label: "Deduct out-of-sample transaction charges (4 × ₹150 = ₹600)",
              detail:
                "Out-of-sample Net P&L = −₹2,300 − ₹600 = −₹2,900 (−₹725 net per trade).",
            },
          ],
          interpretation:
            "In this hypothetical example, a strategy that averaged +₹300 net per trade in-sample lost −₹2,900 net (−₹725 per trade) out-of-sample when choppier conditions triggered two losing futures trades (−₹1,500 and −₹1,200) and a full-premium call loss (−₹800) plus ₹600 in costs—showing why out-of-sample validation is essential before risking live capital.",
        },
      ],
    },
    {
      heading: "Limits of strategy development and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Even systematic development workflows can fail if statistical discipline breaks down during testing.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Data snooping across dozens of parameter sets:** Testing hundreds of indicator combinations on the same dataset almost guarantees finding one that looks profitable by chance.",
            "**Re-using out-of-sample data repeatedly:** Once you inspect an out-of-sample test and tweak rules to fix its losses, that data is no longer truly out-of-sample.",
            "**Complexity over robustness:** Adding too many filters makes a strategy fragile whenever market volatility or liquidity shifts slightly.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Strategy development",
      definition:
        "The structured process of formulating a market hypothesis, codifying entry/exit/sizing rules, validating them across in-sample and out-of-sample data, and monitoring live execution.",
    },
    {
      term: "In-sample data",
      definition:
        "The historical data subset used to design, calibrate, and refine a trading strategy's rules.",
    },
    {
      term: "Data snooping",
      definition:
        "Testing numerous rule variations on the same historical dataset until an apparently successful pattern emerges purely by coincidence.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Adding extra indicator filters until historical backtest losses disappear, creating a fragile overfitted rule set.",
    "Repeatedly tweaking rules after seeing out-of-sample results without reserving fresh unseen data.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Strategy development progresses from a clear market hypothesis to codified entry, exit, and sizing rules validated on unseen data with realistic costs.",
    "Structured development reduces curve-fitting hazards but does not guarantee future profitability or immunity from regime shifts.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "Why does structured strategy development split historical data into in-sample and out-of-sample windows?",
      options: [
        "To test whether rules built on one data window still hold up on unseen data that was not used during rule design",
        "To guarantee that live trades will double in-sample returns",
        "To eliminate brokerage and statutory taxes on live orders",
        "To allow changing stop levels after every losing trade",
      ],
      correctIndex: 0,
      explanation:
        "Testing frozen rules on unseen out-of-sample data checks whether the rules generalize beyond the sample used to build them.",
    },
    {
      question:
        "A strategy generates +₹5,200 gross P&L across 12 round-trip trades with an assumed all-in cost of ₹150 per trade. What is the net P&L?",
      options: ["+₹3,400", "+₹7,000", "+₹5,050", "−₹1,800"],
      correctIndex: 0,
      explanation:
        "Total cost = 12 × ₹150 = ₹1,800. Net P&L = +₹5,200 − ₹1,800 = +₹3,400.",
    },
    {
      question:
        "During an out-of-sample test, a strategy enters 1 hypothetical lot of 100 units of long futures at ₹330 and exits at ₹316. What is the gross P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹31,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹316 − ₹330 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹8 per unit. If the call expires with zero intrinsic value, what is the gross loss per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "What happens if a developer repeatedly modifies strategy rules to fix losses seen in an out-of-sample test?",
      options: [
        "The out-of-sample window becomes contaminated into in-sample data, increasing the risk of overfitting",
        "The strategy becomes mathematically immune to future losses",
        "Exchanges reduce margin requirements for the updated rules",
        "Slippage and bid-ask spreads drop to zero",
      ],
      correctIndex: 0,
      explanation:
        "Adjusting rules to fit out-of-sample outcomes turns that dataset into part of the optimization process rather than an independent test.",
    },
  ],
  faqs: [
    {
      question: "Why is starting with a clear market hypothesis better than testing random indicator combinations?",
      answer:
        "Testing many random combinations creates high data-snooping risk, where rules fit historical noise by coincidence rather than reflecting an understandable market mechanism.",
    },
    {
      question: "Does passing both in-sample and out-of-sample tests guarantee live trading profits?",
      answer:
        "No. Market structure, volatility, liquidity, and participant behaviour evolve over time, so live strategies require ongoing risk limits and monitoring.",
    },
  ],
  related: [],
};