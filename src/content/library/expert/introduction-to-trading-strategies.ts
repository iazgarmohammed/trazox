import type { Lesson } from "@/content/types";

export const introductionToTradingStrategiesExplained: Lesson = {
  slug: "introduction-to-trading-strategies-explained",
  title: "Introduction to Trading Strategies Explained",
  description:
    "Learn how structured trading strategies define entry, exit, and sizing rules, calculate payoff ratios and P&L per unit and lot, and see risks.",
  intro:
    "A trading strategy is an explicit, repeatable set of rules governing market selection, entry triggers, stop-loss and profit-taking exits, and position sizing. Using a structured strategy organizes decision-making and risk limits rather than guaranteeing profitable trades or eliminating losses. This lesson covers core strategy components, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "introduction-to-trading-strategies",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Identify the essential components of a complete trading strategy: universe, entry condition, exit rules, and position sizing.",
    "Calculate reward-to-risk ratios, per-trade exposure, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a well-defined trading strategy still loses money.",
  ],
  sections: [
    {
      heading: "Core components of a trading strategy",
      blocks: [
        {
          type: "paragraph",
          text: "A complete **trading strategy** replaces ad-hoc guesses with explicit rules across four building blocks:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Market and timeframe selection:** Specifying which instruments (such as equities, index futures, or options) and chart intervals are traded, plus liquidity filters.",
            "**Entry criteria:** Objective price, volume, volatility, or indicator conditions that define when a position may be opened.",
            "**Exit rules (invalidation and target):** Predefined conditions for closing a losing trade when the setup fails and closing a winning trade when objectives or trailing rules trigger.",
            "**Position sizing and risk caps:** Determining how many shares or derivative lots to trade so a single adverse move stays within a chosen rupee or percentage limit.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Strategy styles and contract rules vary",
          text: "Trend-following, mean-reversion, breakout, and option-spread strategies behave differently across market conditions, and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you execute a trading strategy using derivatives—such as futures or options—leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses whenever market conditions shift against the strategy.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Having a written trading strategy does not guarantee positive returns, signal accuracy, or protection from drawdowns. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Strategy risk-reward and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Planned reward-to-risk ratio divides planned per-unit target distance by planned per-unit stop distance. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Planned reward-to-risk ratio and long futures P&L per unit",
          expression: "R:R = |Target − Entry| ÷ |Entry − Stop|;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "Entry", meaning: "Planned entry price per unit, in rupees" },
            { symbol: "Target", meaning: "Planned profit-taking reference price per unit, in rupees" },
            { symbol: "Stop", meaning: "Planned invalidation exit price per unit, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Strategy parameters and losing scenarios on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a strategy defines a long entry on hypothetical Cauvery Power Ltd at ₹300, a planned invalidation exit at ₹286 (₹14 per-unit risk), and a planned target at ₹328 (₹28 per-unit target), trading 1 hypothetical lot of 100 units. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate planned reward-to-risk ratio and rupee risk per lot",
              detail:
                "R:R = |₹328 − ₹300| ÷ |₹300 − ₹286| = ₹28 ÷ ₹14 = 2.0 : 1. Planned rupee risk per lot = ₹14 × 100 = ₹1,400.",
            },
            {
              label: "Losing long futures scenario if price hits the ₹286 stop level",
              detail:
                "Suppose the trader enters 1 lot (100 units) of long futures at ₹300 and exits at ₹286 after the setup fails. Long futures P&L = (₹286 − ₹300) × 100 = −₹1,400 per lot (₹14 loss per unit).",
            },
            {
              label: "Winning target comparison if price reaches ₹328",
              detail:
                "If price instead advances from ₹300 to ₹328 on the 100-unit long futures position, P&L = (₹328 − ₹300) × 100 = +₹2,800 per lot.",
            },
            {
              label: "Losing long call scenario if a trader buys 1 lot of a ₹305 call for ₹8 and price closes at ₹286",
              detail:
                "Payoff = max(0, ₹286 − ₹305) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical setup, the strategy framed a 2.0 : 1 planned reward-to-risk ratio (₹2,800 planned upside vs ₹1,400 planned risk per lot). When price dropped to ₹286, the long futures trade lost −₹1,400 per lot, while buying a ₹305 call for ₹8 lost 100% of its ₹800 premium.",
        },
        {
          type: "table",
          caption: "Overview of common strategy archetypes",
          headers: ["Strategy archetype", "Core premise", "Primary market hazard"],
          rows: [
            ["Trend-following", "Enter in the direction of an established swing or moving-average trend", "Repeated small losses during choppy, sideways markets"],
            ["Mean-reversion", "Fade short-term extensions back toward a recent average or range midpoint", "Large losses when a strong trend keeps extending without reverting"],
            ["Breakout", "Enter when price moves beyond a defined range or consolidation boundary", "False breakouts that reverse immediately back inside the range"],
          ],
        },
      ],
    },
    {
      heading: "Limits of trading strategies and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Even clear, rule-based strategies face structural challenges in live markets.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Regime shifts:** A trend-following strategy can struggle during prolonged sideways ranges, while a range-bound strategy can suffer when a strong trend emerges.",
            "**Gap and slippage risk:** Overnight news or sudden liquidity drops can push prices past planned stop levels at worse execution prices.",
            "**Overlooking seller and short-futures tail risk:** Strategies that write uncovered options or hold unhedged short futures can incur losses exceeding initial margin or collected premium during sharp spikes.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Trading strategy",
      definition:
        "An explicit set of rules specifying market selection, entry triggers, exit conditions, and position sizing.",
    },
    {
      term: "Reward-to-risk ratio",
      definition:
        "The ratio of planned profit target distance to planned stop-loss risk distance on a trade.",
    },
    {
      term: "Trend-following",
      definition:
        "A strategy style that seeks to participate in sustained upward or downward price movements rather than fading them.",
    },
    {
      term: "Mean-reversion",
      definition:
        "A strategy style based on the premise that extended short-term price moves may return toward a recent average or range.",
    },
  ],
  commonMistakes: [
    "Entering trades with an entry trigger only, without predefined exit rules and position-sizing limits.",
    "Switching strategies impulsively after a short string of normal losses instead of evaluating whether market conditions or rules changed.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "A complete trading strategy specifies instruments, entry conditions, exit rules, and position sizing.",
    "Structured strategies organize risk and execution discipline rather than guaranteeing profit or preventing losses.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "Which four elements form the core of a complete trading strategy?",
      options: [
        "Market/timeframe selection, entry rules, exit rules, and position sizing",
        "Consistent positive returns, zero-margin leverage, fixed dividends, and tax waivers",
        "Only a single indicator crossover without exits or sizing",
        "Random lot sizes adjusted by emotion after every trade",
      ],
      correctIndex: 0,
      explanation:
        "A complete strategy defines what is traded, when to enter, when to exit (for loss or profit), and how much size to take.",
    },
    {
      question:
        "A strategy plans an entry at ₹400, a stop level at ₹388, and a profit target at ₹436. What is the planned reward-to-risk ratio?",
      options: ["3.0 : 1", "1.5 : 1", "2.0 : 1", "0.33 : 1"],
      correctIndex: 0,
      explanation:
        "Target distance = ₹436 − ₹400 = ₹36; risk distance = ₹400 − ₹388 = ₹12. R:R = ₹36 ÷ ₹12 = 3.0 : 1.",
    },
    {
      question:
        "A trader enters 1 hypothetical lot of 100 units of long futures at ₹310 and exits at the planned stop of ₹296. What is the P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹29,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹296 − ₹310 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "Why can a trend-following strategy lose money during a sideways market?",
      options: [
        "Because repeated false moves across range boundaries trigger entries that quickly reverse back into the range",
        "Because trend-following strategies are banned during sideways sessions",
        "Because sideways markets guarantee upward breakouts",
        "Because long futures positions are protected from losses in a range",
      ],
      correctIndex: 0,
      explanation:
        "Sideways ranges lack sustained directional follow-through, causing trend-following entries to suffer repeated small reversals.",
    },
  ],
  faqs: [
    {
      question: "Why is position sizing considered part of a trading strategy rather than an afterthought?",
      answer:
        "Because the same entry and exit rules can produce manageable drawdowns or severe account losses depending on how many shares or leveraged lots are traded per setup.",
    },
    {
      question: "Does a high planned reward-to-risk ratio guarantee a profitable strategy?",
      answer:
        "No. Wider profit targets are generally reached less frequently than closer targets, and actual profitability depends on realized win rates, slippage, costs, and market behaviour.",
    },
  ],
  related: [],
};