import type { Lesson } from "@/content/types";

export const backtestingFundamentalsExplained: Lesson = {
  slug: "backtesting-fundamentals-explained",
  title: "Backtesting Fundamentals Explained",
  description:
    "Learn how backtesting evaluates trading rules on historical market data, calculate cumulative and trade P&L per unit and lot, and see risks.",
  intro:
    "Backtesting applies a defined set of entry, exit, and position-sizing rules to historical price data to observe how those rules would have performed over a past sample window. Historical backtest results summarize past data rather than guaranteeing live market execution, future direction, or profit. This lesson covers backtesting mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "backtesting-fundamentals",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain how backtesting tests explicit trading rules against historical price series and why historical simulation differs from live trading.",
    "Calculate per-trade profit or loss, cumulative return, and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a backtested strategy loses money in historical testing or live conditions.",
  ],
  sections: [
    {
      heading: "How backtesting evaluates rules on past data",
      blocks: [
        {
          type: "paragraph",
          text: "**Backtesting** is the process of running explicit trading rules—entry conditions, exit or stop conditions, holding windows, and position sizes—across historical market data to measure how those rules behaved over a past sample.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Rule specification:** Every condition must be stated clearly enough to apply consistently across bars without hindsight bias.",
            "**Execution assumptions:** Realistic tests account for price gaps, bid-ask spreads, slippage, margin requirements, and transaction costs rather than assuming fills at ideal prices.",
            "**Sample boundaries:** Performance on one historical window does not lock in identical behaviour in future market regimes.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Data feeds and contract rules vary",
          text: "Historical data adjustments, tick/bar granularity, lot sizes, margin rules, expiry schedules, and transaction charges vary across markets and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you backtest or trade derivatives—such as futures or options—leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses during drawdowns or sudden price gaps.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A favourable historical backtest does not guarantee future price direction, live fill quality, or trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Backtest P&L formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "For a sequence of closed trades, net rupee P&L is the sum of each trade's P&L (ignoring brokerage, taxes, and exchange fees), and return on starting capital is net P&L divided by initial capital times 100. For a single long futures trade, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Cumulative P&L, return on capital, and long futures P&L per unit",
          expression: "Net P&L = Σ Trade_i;  Return % = (Net P&L ÷ Capital_0) × 100;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Trade_i", meaning: "Profit or loss of individual trade i in the sample, in rupees" },
            { symbol: "Capital_0", meaning: "Starting capital or reference account allocation, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Sample backtest sequence and losing trades on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a rule set is backtested on hypothetical Cauvery Power Ltd using a hypothetical lot of 100 units per trade and a ₹50,000 reference allocation. Across three sample trades: Trade 1 goes long futures at ₹300 and exits at ₹312 (+₹1,200); Trade 2 goes long futures at ₹315 and exits at ₹301 (−₹1,400); Trade 3 buys 1 lot of a ₹310 call for ₹8 per unit (−₹800 outlay) and closes at ₹302 at expiry (−₹800). Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate each trade's P&L and the 3-trade net sum",
              detail:
                "Trade 1 = (₹312 − ₹300) × 100 = +₹1,200. Trade 2 = (₹301 − ₹315) × 100 = −₹1,400. Trade 3 = −₹8 × 100 = −₹800 (100% of premium paid). Net P&L = +₹1,200 − ₹1,400 − ₹800 = −₹1,000.",
            },
            {
              label: "Calculate sample return on ₹50,000 reference allocation",
              detail: "Return % = (−₹1,000 ÷ ₹50,000) × 100 = −2.0%.",
            },
            {
              label: "Compare if Trade 2 had instead exited at ₹325",
              detail:
                "If Trade 2 had exited at ₹325 instead of ₹301, Trade 2 P&L would have been (₹325 − ₹315) × 100 = +₹1,000, changing the 3-trade sum to +₹1,400.",
            },
          ],
          interpretation:
            "In this hypothetical 3-trade sample, a +₹1,200 winner on Trade 1 was outweighed by a −₹1,400 long futures loss on Trade 2 and a −₹800 full-premium loss on Trade 3, leaving a net loss of −₹1,000 (−2.0% on ₹50,000).",
        },
      ],
    },
    {
      heading: "Limits of backtesting and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Backtesting is a structured research tool, but several methodological traps can make past results look cleaner than real-world trading.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Overfitting (curve-fitting):** Tuning parameters tightly to noise in one historical sample often degrades performance on unseen data.",
            "**Look-ahead or survivorship bias:** Using information that was not yet available at the decision bar, or testing only surviving instruments, distorts historical metrics.",
            "**Ignoring slippage, gaps, and seller risk:** Assuming frictionless fills or writing uncovered options without accounting for tail moves can understate real-world losses.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Backtesting",
      definition:
        "Evaluating a defined set of trading rules against historical market data over a past sample window.",
    },
    {
      term: "Slippage",
      definition:
        "The difference between an expected trade price and the actual price at which an order is executed.",
    },
    {
      term: "Overfitting",
      definition:
        "Tailoring trading rules or parameters so closely to past sample noise that they generalize poorly to new data.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating a profitable historical backtest as a guarantee of live market profit.",
    "Ignoring transaction costs, slippage, overnight gaps, and margin constraints during historical tests.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Backtesting applies explicit rules to historical price data to observe past trade outcomes under defined assumptions.",
    "Historical backtests do not guarantee future market behaviour, live execution prices, or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does backtesting do in trading research?",
      options: [
        "Applies explicit trading rules to historical market data over a past sample window",
        "Guarantees that a strategy will make a profit in live trading",
        "Eliminates slippage, gaps, and margin calls in live markets",
        "Sets statutory exchange tax rates for futures contracts",
      ],
      correctIndex: 0,
      explanation:
        "Backtesting tests defined rules on past historical data to measure how those rules would have performed under specified assumptions.",
    },
    {
      question:
        "A backtest records three trades of +₹1,500, −₹900, and −₹1,100 on a ₹50,000 reference allocation. What are the net P&L and percentage return?",
      options: [
        "Net P&L −₹500 and return −1.0%",
        "Net P&L +₹500 and return +1.0%",
        "Net P&L −₹3,500 and return −7.0%",
        "Net P&L −₹500 and return −5.0%",
      ],
      correctIndex: 0,
      explanation:
        "Net P&L = +₹1,500 − ₹900 − ₹1,100 = −₹500. Return % = (−₹500 ÷ ₹50,000) × 100 = −1.0%.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹340 and exits at ₹326. What is the P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹32,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹326 − ₹340 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "Why can a backtested strategy lose money even if it showed gains in a past sample?",
      options: [
        "Because past data does not guarantee future price paths, and real-world factors like reversals, slippage, gaps, and costs can produce losses",
        "Because backtests force live prices to repeat historical bars identically",
        "Because long futures trades are protected from losses in live markets",
        "Because historical charts prevent adverse price moves",
      ],
      correctIndex: 0,
      explanation:
        "Historical outcomes do not lock in future market behaviour or live execution results, so losses remain possible.",
    },
  ],
  faqs: [
    {
      question: "Why can live trading results differ from a backtest even with the exact same rules?",
      answer:
        "Differences can come from slippage, bid-ask spreads, price gaps, changing liquidity, margin constraints, transaction costs, or a shift in market conditions compared with the historical sample.",
    },
    {
      question: "What is overfitting in a backtest?",
      answer:
        "Overfitting happens when rules or parameters are tuned so heavily to historical sample quirks that they fail to generalize well when tested on new or out-of-sample data.",
    },
  ],
  related: [],
};