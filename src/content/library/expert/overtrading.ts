import type { Lesson } from "@/content/types";

export const overtradingExplained: Lesson = {
  slug: "overtrading-explained",
  title: "Overtrading Explained",
  description:
    "Learn how overtrading inflates transaction costs, slippage, and emotional fatigue, calculate cumulative fee drag and P&L per unit and lot, and see risks.",
  intro:
    "Overtrading occurs when a trader takes an excessive number of trades—or trades larger notional size than planned—driven by boredom, impatience, or attempts to force action in low-quality conditions. Frequent marginal trades multiply brokerage, statutory taxes, and bid-ask slippage while increasing exposure to adverse swings rather than guaranteeing profit. This lesson covers overtrading mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "overtrading",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Identify the causes and warning signs of overtrading, including impulsive low-conviction entries and excessive trade frequency.",
    "Calculate cumulative round-trip transaction cost drag, net P&L after fees, and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where high trade frequency turns flat gross results into a net loss.",
  ],
  sections: [
    {
      heading: "What drives overtrading and why it erodes capital",
      blocks: [
        {
          type: "paragraph",
          text: "**Overtrading** happens when order frequency or total notional turnover exceeds what a trader's predefined rules and capital justify:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Trading out of boredom or impatience:** Forcing entries during choppy, range-bound sessions when no clear setup exists.",
            "**Chasing small ticks repeatedly:** Entering and exiting dozens of marginal trades where transaction fees, statutory levies, and bid-ask spread eat a large share of gross moves.",
            "**Revenge-driven volume spikes:** Rapidly placing new orders right after a loss to win back money before the session ends.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Charges, tax slabs, and contract rules vary",
          text: "Brokerage plans, Securities Transaction Tax (STT), exchange transaction charges, stamp duty, GST, lot sizes, and margin rules vary across segments and brokers and change over time. Check NSE, BSE, SEBI, or your broker for current charges and contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Overtrading in derivatives—such as futures or options—is especially hazardous because leverage allows a relatively small **premium** or **margin** deposit to control a larger notional contract value. High turnover compounds exposure to sudden price reversals and slippage.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront per trade (though repeatedly buying expiring options still drains capital across trades). By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Capping daily trade count or lowering turnover does not guarantee profitable trades or prevent market losses. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Transaction cost drag and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Across N round-trip trades, total cost drag equals N multiplied by average round-trip cost per trade (brokerage, statutory charges, and slippage), and net P&L equals gross P&L minus total cost drag. Ignoring charges on a single long futures trade, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Cumulative transaction cost drag, net P&L, and long futures P&L per unit",
          expression: "Cost drag = N × Cost_rt;  Net P&L = Gross P&L − Cost drag;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "N", meaning: "Number of round-trip trades executed in the session or period" },
            { symbol: "Cost_rt", meaning: "Assumed all-in round-trip fees and slippage per trade, in rupees" },
            { symbol: "Gross P&L", meaning: "Sum of price-difference P&L across trades before charges, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "High-frequency turnover and losing outcomes on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader takes N = 15 round-trip trades in a choppy session on hypothetical Cauvery Power Ltd using 1 hypothetical lot of 100 units per trade, with an assumed illustrative round-trip cost and slippage of Cost_rt = ₹120 per trade. Across those 15 trades, gross price-difference P&L sums to +₹400 (including one losing long futures trade entered at ₹310 and exited at ₹297). Ignore actual tax rates and margin rules.",
          steps: [
            {
              label: "Calculate total cost drag across 15 round-trip trades",
              detail: "Cost drag = 15 × ₹120 = ₹1,800.",
            },
            {
              label: "Calculate net session P&L after deducting ₹1,800 cost drag from +₹400 gross P&L",
              detail:
                "Net P&L = +₹400 − ₹1,800 = −₹1,400 (a small gross gain turned into a −₹1,400 net loss).",
            },
            {
              label: "Inspect the single losing long futures trade from ₹310 to ₹297",
              detail:
                "Long futures gross P&L = (₹297 − ₹310) × 100 = −₹1,300 per lot (₹13 loss per unit) before adding its ₹120 round-trip cost.",
            },
            {
              label: "Losing long call scenario if a trader buys 1 lot of a ₹315 call for ₹8 and price closes at ₹297",
              detail:
                "Payoff = max(0, ₹297 − ₹315) = ₹0; gross loss = −₹8 × 100 = −₹800 per lot (100% of premium paid) before charges.",
            },
          ],
          interpretation:
            "In this hypothetical example, executing 15 marginal trades generated ₹1,800 in cumulative fees and slippage, turning a +₹400 gross result into a −₹1,400 net loss—while an individual failed futures entry from ₹310 to ₹297 lost −₹1,300 before charges and a ₹315 call lost 100% of its ₹800 premium.",
        },
      ],
    },
    {
      heading: "Practical ways to curb overtrading",
      blocks: [
        {
          type: "paragraph",
          text: "Concrete operational guardrails help prevent impulsive order placement during slow or volatile sessions.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Maximum trades per session:** Set a hard ceiling on daily entries so you wait for clear setups rather than forcing marginal ticks.",
            "**Mandatory cooldown after consecutive losses:** Pause order placement after two or three consecutive losses to prevent revenge-driven turnover.",
            "**Tracking gross versus net P&L:** Review total brokerage, taxes, and slippage as a percentage of gross P&L every week to see how turnover affects net results.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Overtrading",
      definition:
        "Executing an excessive number of trades or excessive position size beyond a predefined plan, often driven by impatience, boredom, or emotional reactions.",
    },
    {
      term: "Cost drag",
      definition:
        "The cumulative reduction in net returns caused by brokerage commissions, statutory taxes, exchange charges, and bid-ask slippage.",
    },
    {
      term: "Round-trip trade",
      definition:
        "A complete trade cycle consisting of opening a position and subsequently closing it.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Evaluating performance only on gross price moves while ignoring cumulative brokerage, taxes, and slippage across frequent trades.",
    "Forcing trades during low-conviction, choppy market sessions just to stay active.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Overtrading multiplies transaction costs, slippage, and exposure to low-quality setups, turning flat or small gross gains into net losses.",
    "Limiting trade frequency improves cost control and discipline, though it does not guarantee profitable trades or prevent market losses.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How does overtrading commonly turn a roughly breakeven trading session into a net loss?",
      options: [
        "Cumulative brokerage, statutory levies, and bid-ask slippage across many round-trip trades exceed small gross gains",
        "Exchanges double the contract lot size automatically after five trades",
        "Winning trades are cancelled if more than ten orders are placed",
        "Option premiums are refunded at the end of active sessions",
      ],
      correctIndex: 0,
      explanation:
        "Each round-trip trade incurs fees and spread/slippage friction, so high turnover erodes small gross gains.",
    },
    {
      question:
        "A trader executes 20 round-trip trades with an average all-in cost of ₹110 per trade and earns +₹1,500 gross P&L. What is the net P&L?",
      options: ["−₹700", "+₹700", "+₹3,700", "−₹2,200"],
      correctIndex: 0,
      explanation:
        "Cost drag = 20 × ₹110 = ₹2,200. Net P&L = +₹1,500 − ₹2,200 = −₹700.",
    },
    {
      question:
        "During an active session, a trader goes long 1 hypothetical lot of 100 units of futures at ₹290 and exits at ₹277. What is the gross P&L per lot before charges?",
      options: ["+₹1,300", "−₹1,300", "−₹13", "+₹27,700"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹277 − ₹290 = −₹13. Multiplied by 100 units, that is −₹1,300 per lot.",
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
        "Which guardrail directly helps curb overtrading during a frustrating session?",
      options: [
        "Setting a hard maximum trade count per session and taking a mandatory pause after consecutive losses",
        "Doubling lot size after every losing trade to recover fees faster",
        "Removing predefined stop levels so trades stay open longer",
        "Trading every minor 1-minute fluctuation without a setup checklist",
      ],
      correctIndex: 0,
      explanation:
        "Capping daily trade count and stepping away after consecutive losses prevents impulsive, fee-heavy turnover.",
    },
  ],
  faqs: [
    {
      question: "Is high trading frequency always overtrading?",
      answer:
        "No. A systematic strategy specifically designed and tested around high turnover with strict cost accounting differs from overtrading, which is taking unplanned, impulsive, or oversized trades outside a validated rule set.",
    },
    {
      question: "Why is tracking gross P&L alone misleading for active traders?",
      answer:
        "Because brokerage, statutory charges, taxes, and bid-ask slippage are deducted on every trade and can turn positive gross price differences into a net loss.",
    },
  ],
  related: [],
};