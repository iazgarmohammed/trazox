import type { Lesson } from "@/content/types";

export const tradingPlansExplained: Lesson = {
  slug: "trading-plans-explained",
  title: "Trading Plans Explained",
  description:
  "Learn how trading plans define market selection, setups, risk limits, daily routines, and position sizing through practical examples.",
  intro:
    "A trading plan is a written operational blueprint defining your approved instruments, session hours, strategy setups, per-trade and daily loss limits, and post-session review routine before markets open. Following a written plan brings structure and accountability to order execution rather than guaranteeing profitable trades or preventing losses. This lesson covers trading plan components, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "trading-plans",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Identify the core sections of a complete written trading plan: market scope, entry/exit criteria, risk rules, and review schedule.",
    "Calculate per-trade risk limits, daily loss thresholds, maximum allowable trades, and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where deviating from a written trading plan—or encountering adverse gaps—produces steep losses.",
  ],
  sections: [
    {
      heading: "Core sections of a written trading plan",
      blocks: [
        {
          type: "paragraph",
          text: "A **trading plan** serves as an objective operating manual so decisions during live market hours follow pre-committed rules rather than impulse:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Approved markets and timeframes:** Which cash equities, index futures, or options are eligible, minimum liquidity requirements, and active trading windows.",
            "**Setup and execution criteria:** Exact conditions required to enter, place invalidation exits, and manage targets or trailing stops.",
            "**Quantitative risk boundaries:** Maximum risk per trade, maximum concurrent open positions, hard daily or weekly loss caps, and lot-sizing rules.",
            "**Pre-market and post-market routine:** Morning preparation checks, news/event awareness, and end-of-day journaling and rule-compliance review.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Trading hours, margins, and contract rules vary",
          text: "Market session timings, circuit filters, lot sizes, initial and exposure margin rules, expiry schedules, and transaction charges vary across segments and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When your trading plan includes derivatives—such as futures or options—leverage rules must be spelled out explicitly because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves—or breaking plan limits—can produce losses larger than initial margin or the premium collected, and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Writing and following a detailed trading plan does not guarantee profitable trades or prevent market losses. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Plan risk budgets and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "In a quantitative trading plan, per-trade rupee risk equals account capital multiplied by per-trade risk percentage, and daily loss cap equals account capital multiplied by daily loss percentage. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Per-trade risk cap, daily loss cap, and long futures P&L per unit",
          expression: "Trade Cap = Capital × Risk_trade %;  Daily Cap = Capital × Risk_day %;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Capital", meaning: "Total trading account equity, in rupees" },
            { symbol: "Risk_trade %", meaning: "Maximum planned loss percentage allowed per trade" },
            { symbol: "Risk_day %", meaning: "Maximum loss percentage allowed in a single session before stopping" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Applying trading plan limits during losing sessions on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader's written plan on ₹1,00,000 of hypothetical capital caps per-trade risk at 1.2% (₹1,200), caps daily session loss at 2.4% (₹2,400), and restricts size to 1 hypothetical lot (100 units) per setup on Cauvery Power Ltd. Trade 1 goes long futures at ₹320 and hits its planned stop at ₹308; Trade 2 goes long futures at ₹310 and hits its planned stop at ₹298. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Verify plan risk caps and calculate Trade 1 loss",
              detail:
                "Trade Cap = ₹1,00,000 × 1.2% = ₹1,200. Daily Cap = ₹1,00,000 × 2.4% = ₹2,400. Trade 1 P&L = (₹308 − ₹320) × 100 = −₹1,200 per lot (₹12 loss per unit).",
            },
            {
              label: "Calculate Trade 2 loss and check daily loss circuit breaker",
              detail:
                "Trade 2 P&L = (₹298 − ₹310) × 100 = −₹1,200 per lot (₹12 loss per unit). Cumulative session loss = −₹1,200 + (−₹1,200) = −₹2,400, hitting the ₹2,400 daily cap so the trader stops for the day.",
            },
            {
              label: "Compare if the trader had broken the plan by taking a third 2-lot trade from ₹300 to ₹288",
              detail:
                "Ignoring the daily cap and doubling to 2 lots (200 units) from ₹300 to ₹288 would have added (₹288 − ₹300) × 200 = −₹2,400, doubling the session loss to −₹4,800 (−4.8%).",
            },
            {
              label: "Losing long call scenario if a trader buys 1 lot of a ₹315 call for ₹8 and price closes at ₹298",
              detail:
                "Payoff = max(0, ₹298 − ₹315) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, two consecutive stop-outs on 100-unit futures (−₹1,200 each) reached the written ₹2,400 daily cap and halted trading—preventing an impulsive third trade from expanding losses to −₹4,800, while an alternative ₹315 call at ₹8 lost 100% of its ₹800 upfront premium.",
        },
      ],
    },
    {
      heading: "Limits of trading plans and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Writing a trading plan is an essential foundation, yet several pitfalls keep plans from working in practice.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Writing vague rules:** Statements like 'buy strong trends and exit if it looks weak' leave room for rationalization during live ticks.",
            "**Leaving the plan unread during market hours:** A document saved in a folder only helps if reviewed before the open and checked against every order.",
            "**Never updating for changed account size or contract specs:** As capital, lot sizes, or margin norms change, risk budgets and lot limits must be recalibrated.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Trading plan",
      definition:
        "A written document defining approved markets, strategy setup rules, per-trade and daily risk limits, position sizing, and review routines.",
    },
    {
      term: "Pre-market routine",
      definition:
        "A structured checklist completed before the market opens to review key price levels, scheduled events, risk limits, and eligible setups.",
    },
    {
      term: "Session loss cap",
      definition:
        "The maximum rupee or percentage loss permitted in a single trading day under a trading plan before order entry stops.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Writing vague, subjective rules that can be interpreted differently depending on mood during live trading.",
    "Treating a trading plan as a one-time exercise rather than auditing compliance and updating parameters when contract specs or capital change.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "A written trading plan defines approved instruments, entry/exit criteria, risk caps, and daily review habits before markets open.",
    "Following a written plan enforces consistency and loss containment, though it does not guarantee profitable trades or prevent market losses.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is the primary purpose of a written trading plan?",
      options: [
        "To define objective rules for market selection, setups, risk limits, and routines before live trading begins",
        "To guarantee that every trade closes above its entry price",
        "To eliminate brokerage charges and statutory taxes",
        "To remove exchange margin requirements on derivative contracts",
      ],
      correctIndex: 0,
      explanation:
        "A written trading plan establishes pre-committed rules so live decisions rely on structure rather than emotion.",
    },
    {
      question:
        "A trading plan on ₹1,50,000 capital sets a 1.0% per-trade risk cap and a 2.0% daily loss cap. What are the rupee limits?",
      options: [
        "₹1,500 per trade and ₹3,000 per day",
        "₹3,000 per trade and ₹1,500 per day",
        "₹15,000 per trade and ₹30,000 per day",
        "₹750 per trade and ₹1,500 per day",
      ],
      correctIndex: 0,
      explanation:
        "Per-trade cap = ₹1,50,000 × 1.0% = ₹1,500; daily cap = ₹1,50,000 × 2.0% = ₹3,000.",
    },
    {
      question:
        "Following a trading plan, a trader enters 1 hypothetical lot of 100 units of long futures at ₹330 and exits at the planned stop of ₹317. What is the P&L per lot before charges?",
      options: ["+₹1,300", "−₹1,300", "−₹13", "+₹31,700"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹317 − ₹330 = −₹13. Multiplied by 100 units, that is −₹1,300 per lot.",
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
        "Why should trading plan rules be written in specific, objective terms rather than broad phrases?",
      options: [
        "Because specific criteria prevent impulsive rationalization during fast price swings and allow accurate post-trade review",
        "Because exchanges reject orders unless a written essay is uploaded",
        "Because specific wording forces market prices to move toward targets",
        "Because vague rules lower statutory taxes on options",
      ],
      correctIndex: 0,
      explanation:
        "Clear, measurable rules make it obvious in real time and in post-session reviews whether a trade followed the plan.",
    },
  ],
  faqs: [
    {
      question: "How is a trading plan different from a single trading strategy?",
      answer:
        "A trading strategy defines entry, exit, and sizing rules for a specific market setup, whereas a trading plan encompasses your broader operating rules—including eligible strategies, daily loss limits, session hours, capital allocation, and review routines.",
    },
    {
      question: "When should a written trading plan be updated?",
      answer:
        "Revisions should happen outside market hours—during scheduled weekly or monthly reviews or when account capital, lot sizes, or exchange margin rules change—rather than impulsively mid-session.",
    },
  ],
  related: [],
};