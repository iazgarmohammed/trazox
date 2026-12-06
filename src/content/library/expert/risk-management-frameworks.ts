import type { Lesson } from "@/content/types";

export const riskManagementFrameworksExplained: Lesson = {
  slug: "risk-management-frameworks-explained",
  title: "Risk Management Frameworks Explained",
  description:
    "Learn how structured risk management frameworks layer per-trade, portfolio, and drawdown rules, calculate risk caps and P&L per unit and lot, and see risks.",
  intro:
    "A risk management framework is an integrated set of quantitative limits and operational controls spanning single-trade risk caps, total portfolio exposure limits, daily or weekly drawdown circuit breakers, and liquidity buffers. Using a layered framework governs downside exposure systematically rather than guaranteeing profitable trades or preventing extreme market shocks. This lesson covers risk management framework architecture, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "risk-management-frameworks",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain how layered risk management frameworks combine trade-level, portfolio-level, and drawdown circuit-breaker limits.",
    "Calculate per-trade risk caps, aggregate open exposure, remaining drawdown buffer, and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where simultaneous losses across positions test or breach framework limits.",
  ],
  sections: [
    {
      heading: "Layers of a structured risk management framework",
      blocks: [
        {
          type: "paragraph",
          text: "A **risk management framework** organizes risk controls across multiple levels so no single trade, correlated group of positions, or losing streak can destabilize the account:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Trade-level limit:** Maximum planned rupee or percentage loss per individual position (for example, capping single-trade risk at 1% to 2% of equity).",
            "**Portfolio-level exposure cap:** Maximum combined planned risk and total notional exposure across all concurrently open positions, accounting for sector or index correlation.",
            "**Account-level circuit breakers:** Hard daily, weekly, or peak-to-trough drawdown thresholds that trigger size reductions or temporary trading pauses.",
            "**Liquidity and margin buffer:** Maintaining unencumbered cash above exchange margin requirements to absorb mark-to-market volatility without forced liquidation.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Margin requirements, risk tools, and contract rules vary",
          text: "Exchange SPAN and exposure margins, peak margin norms, broker kill-switches, lot sizes, expiry schedules, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "In derivatives—such as futures or options—a risk framework must look beyond initial **premium** or **margin** deposits because leverage allows a small cash outlay to control a larger notional contract value. Overnight price gaps or sudden volatility surges can jump past planned stop levels.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Implementing a layered risk framework does not guarantee profitable trading or prevent gap losses past stop levels. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Framework risk caps and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Aggregate open planned risk equals the sum of planned rupee risk across all active positions, while remaining daily drawdown allowance equals the daily loss cap minus realized and unrealized losses already incurred. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Aggregate open risk, remaining daily loss buffer, and long futures P&L per unit",
          expression: "Open Risk = Σ Risk_i;  Remaining Buffer = Daily Cap − Loss_incurred;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Risk_i", meaning: "Planned rupee risk to invalidation on open position i, in rupees" },
            { symbol: "Daily Cap", meaning: "Maximum allowed rupee loss in a single session, in rupees" },
            { symbol: "Loss_incurred", meaning: "Cumulative realized and unrealized loss in the current session, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Testing framework limits during concurrent losses on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader manages ₹2,00,000 of hypothetical capital under a framework with a 1.0% (₹2,000) per-trade risk cap, a 2.5% (₹5,000) aggregate open risk cap, and a 2.0% (₹4,000) daily loss circuit breaker. Two positions are open (1 hypothetical lot of 100 units each): Position 1 goes long Cauvery Power Ltd futures at ₹320 with a planned stop at ₹304 (₹1,600 planned risk); Position 2 buys 1 lot of a ₹315 call on Cauvery Steels Ltd for ₹9 per unit (₹900 max premium risk). Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Verify pre-trade compliance against framework caps",
              detail:
                "Position 1 planned risk = ₹1,600 (within ₹2,000 cap). Position 2 max premium risk = ₹900 (within ₹2,000 cap). Aggregate open risk = ₹1,600 + ₹900 = ₹2,500 (within ₹5,000 portfolio cap).",
            },
            {
              label: "Losing futures scenario if Cauvery Power gaps down past ₹304 to ₹296",
              detail:
                "Suppose Cauvery Power gaps below the ₹304 stop to ₹296 before exit. Long futures P&L = (₹296 − ₹320) × 100 = −₹2,400 per lot (₹24 loss per unit)—exceeding the ₹1,600 planned risk due to gap slippage.",
            },
            {
              label: "Losing call scenario if Cauvery Steels closes at ₹295 at expiry and daily buffer check",
              detail:
                "Position 2 payoff = max(0, ₹295 − ₹315) = ₹0; net loss = −₹9 × 100 = −₹900 per lot (100% of premium paid). Combined session loss = −₹2,400 + (−₹900) = −₹3,300, leaving ₹4,000 − ₹3,300 = ₹700 of remaining daily buffer—so no new trade risking more than ₹700 can be opened that day.",
            },
          ],
          interpretation:
            "In this hypothetical example, both trades fit within pre-trade caps, yet gap slippage on the futures position (−₹2,400 instead of −₹1,600) combined with the full-premium call loss (−₹900) produced a −₹3,300 session loss—demonstrating why frameworks pair per-trade caps with daily circuit breakers and cash buffers.",
        },
      ],
    },
    {
      heading: "Limits of risk frameworks and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "A written risk framework provides clear boundaries, yet implementation gaps can weaken it when stress hits.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Overriding circuit breakers manually:** Disabling a daily loss limit or raising exposure caps mid-drawdown defeats the purpose of the framework.",
            "**Ignoring gap and tail correlation:** During market-wide shocks, stop orders can slip simultaneously across multiple positions.",
            "**Focusing only on stop distances while neglecting total leverage:** Even tight stops carry steep tail exposure if total notional contract value is oversized relative to account equity.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Risk management framework",
      definition:
        "A structured hierarchy of quantitative limits and operational rules governing per-trade risk, aggregate portfolio exposure, drawdowns, and liquidity buffers.",
    },
    {
      term: "Drawdown circuit breaker",
      definition:
        "A predefined loss threshold (daily, weekly, or peak-to-trough) that automatically halts new trades or reduces position sizing when reached.",
    },
    {
      term: "Gap slippage",
      definition:
        "Additional loss incurred when price jumps discontinuously across a planned stop level, causing execution at a worse price than intended.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Setting per-trade stop limits without capping total combined exposure across multiple open positions.",
    "Overriding or turning off daily loss circuit breakers during a losing session.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Risk management frameworks combine per-trade risk limits, aggregate portfolio exposure caps, drawdown circuit breakers, and cash buffers.",
    "Structured risk controls bound planned exposure and enforce discipline but do not guarantee profits or eliminate overnight gap risk.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "Why does a risk management framework combine trade-level caps with portfolio-level exposure limits and drawdown circuit breakers?",
      options: [
        "To ensure that neither a single trade, a group of correlated positions, nor a losing streak can inflict uncontrolled account damage",
        "To guarantee that every trade closes above its entry price",
        "To eliminate exchange margin requirements on futures contracts",
        "To double leverage automatically during volatile sessions",
      ],
      correctIndex: 0,
      explanation:
        "Layered controls protect the account across individual trades, simultaneous correlated positions, and multi-trade drawdowns.",
    },
    {
      question:
        "An account has a ₹4,500 daily loss circuit breaker and has already lost ₹3,200 in the current session. How much remaining daily loss buffer is left?",
      options: ["₹1,300", "₹7,700", "₹3,200", "₹4,500"],
      correctIndex: 0,
      explanation:
        "Remaining buffer = ₹4,500 − ₹3,200 = ₹1,300.",
    },
    {
      question:
        "One position in a portfolio is 1 hypothetical lot of 100 units of long futures entered at ₹340 and exited at ₹326. What is the P&L per lot before charges?",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹8 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "Why can actual session losses still exceed the sum of planned per-trade risk budgets?",
      options: [
        "Because price gaps or sudden illiquidity can execute exits worse than planned stop prices across open positions",
        "Because risk frameworks forbid using exit prices",
        "Because exchanges double lot sizes when a stop level is reached",
        "Because option premiums increase when an option expires out of the money",
      ],
      correctIndex: 0,
      explanation:
        "Stop levels frame planned risk, but market gaps or fast moves can cause execution slippage beyond the planned exit price.",
    },
  ],
  faqs: [
    {
      question: "What happens when an account hits its daily or weekly drawdown circuit breaker?",
      answer:
        "Under a strict framework, new order entry is paused until the next review window (or position sizes are stepped down) to prevent emotional escalation and review market conditions.",
    },
    {
      question: "Does a well-designed risk management framework guarantee profitable trading?",
      answer:
        "No. Risk frameworks organize exposure limits and capital preservation rules, but profitability depends on strategy edge, costs, execution, and uncertain market movements.",
    },
  ],
  related: [],
};