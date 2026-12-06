import type { Lesson } from "@/content/types";

export const performanceAnalysisExplained: Lesson = {
  slug: "performance-analysis-explained",
  title: "Performance Analysis Explained",
  description:
  "Learn to evaluate trading results using net return, profit factor, win rate, and drawdown, with practical P&L calculations and risk examples.",
  intro:
    "Performance analysis reviews completed trading records using quantitative metrics—such as net return after costs, profit factor, win rate, average win versus average loss, and maximum drawdown—to diagnose how a strategy or account behaved over a sample period. Past performance metrics describe historical execution rather than guaranteeing future returns or preventing losses. This lesson covers performance analysis metrics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "performance-analysis",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Identify core performance analysis metrics—net return, profit factor, win rate, payoff ratio, and drawdown—and what each metric reveals.",
    "Calculate profit factor, net return after charges, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where headline return looks positive while underlying risk or cost metrics reveal serious vulnerability.",
  ],
  sections: [
    {
      heading: "Core metrics in trading performance analysis",
      blocks: [
        {
          type: "paragraph",
          text: "**Performance analysis** examines trade logs and equity curves across multiple dimensions so returns are never judged without context on risk and transaction costs:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Net return after costs:** Total realized P&L minus brokerage, statutory levies, and slippage, divided by starting capital.",
            "**Profit factor:** Gross profit summed across all winning trades divided by the absolute gross loss summed across all losing trades (values above 1.00 indicate gross profits exceeded gross losses in that sample).",
            "**Win rate and payoff ratio:** Comparing winning trade frequency against average win size divided by average loss size.",
            "**Maximum drawdown and consistency:** Measuring peak-to-trough capital drops and whether results depend on a single outlier trade or steady execution.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Accounting conventions and contract rules vary",
          text: "Time-weighted versus money-weighted returns, intraday versus end-of-day drawdown snapshots, lot sizes, margin rules, expiry schedules, and transaction charges vary across brokers and contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When evaluating performance in derivatives—such as futures or options—leverage must be factored in because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. High percentage returns on margin can reflect high leverage rather than low risk.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Strong historical performance ratios or high past returns do not guarantee future profits or protect against sudden drawdowns. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Performance formulas and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Profit factor divides total gross gains on winning trades by total gross losses on losing trades, while net return percentage divides net P&L (after deducting total charges) by starting capital times 100. For a single long futures trade before charges, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Profit factor, net return percentage, and long futures P&L per unit",
          expression: "Profit Factor = Gross Wins ÷ |Gross Losses|;  Net Return % = (Net P&L ÷ Capital_0) × 100;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Gross Wins", meaning: "Sum of positive P&L across winning trades, in rupees" },
            { symbol: "|Gross Losses|", meaning: "Absolute sum of negative P&L across losing trades, in rupees" },
            { symbol: "Net P&L", meaning: "Gross P&L minus total brokerage, taxes, and fees, in rupees" },
            { symbol: "Capital_0", meaning: "Starting account capital, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Evaluating a sample trade log and losing trades on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader starts with ₹1,00,000 of hypothetical capital and logs four trades of 1 hypothetical lot (100 units) each on Cauvery Power Ltd with total illustrative charges of ₹600 across the four trades: Trade 1 long futures from ₹300 to ₹318 (+₹1,800); Trade 2 long futures from ₹320 to ₹332 (+₹1,200); Trade 3 long futures from ₹330 to ₹314 (−₹1,600); Trade 4 buys 1 lot of a ₹320 call for ₹9 per unit and closes at ₹308 at expiry (−₹900). Ignore actual tax slabs and margin rules.",
          steps: [
            {
              label: "Calculate gross wins, gross losses, and profit factor",
              detail:
                "Gross Wins = +₹1,800 + ₹1,200 = +₹3,000. Losing trades: Trade 3 = (₹314 − ₹330) × 100 = −₹1,600 per lot (₹16 loss per unit); Trade 4 = −₹9 × 100 = −₹900 per lot (100% of premium paid). |Gross Losses| = ₹1,600 + ₹900 = ₹2,500. Profit Factor = ₹3,000 ÷ ₹2,500 = 1.20.",
            },
            {
              label: "Calculate gross P&L, net P&L after ₹600 charges, and net return on ₹1,00,000",
              detail:
                "Gross P&L = ₹3,000 − ₹2,500 = +₹500. Net P&L = +₹500 − ₹600 = −₹100. Net Return % = (−₹100 ÷ ₹1,00,000) × 100 = −0.10%.",
            },
            {
              label: "Compare if Trade 3 had instead exited at ₹342",
              detail:
                "If Trade 3 had exited at ₹342 instead of ₹314, Trade 3 P&L would have been (₹342 − ₹330) × 100 = +₹1,200, lifting Gross P&L to +₹3,300 and Net P&L after ₹600 charges to +₹2,700 (+2.70%).",
            },
          ],
          interpretation:
            "In this hypothetical review, the account had a 50% win rate and a 1.20 gross profit factor (+₹500 gross P&L), yet deducting ₹600 in transaction charges—combined with a −₹1,600 futures loss and a −₹900 full-premium call loss—left a −₹100 net loss (−0.10%).",
        },
      ],
    },
    {
      heading: "Limits of performance analysis and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Reviewing numbers systematically improves accountability, yet several analytical blind spots can distort conclusions.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Drawing conclusions from tiny trade samples:** Ten or twenty trades can look stellar or dismal purely from short-term variance.",
            "**Comparing percentage returns without checking leverage or drawdown:** A strategy returning 15% with a 35% drawdown carries far steeper risk than one returning 10% with a 5% drawdown.",
            "**Ignoring unrealized open losses:** Closing winners quickly while leaving deep unrealized losses open makes realized trade logs look artificially smooth.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Performance analysis",
      definition:
        "The quantitative review of trading outcomes, costs, win/loss distributions, and drawdowns over an evaluation period.",
    },
    {
      term: "Profit factor",
      definition:
        "Total gross profit from winning trades divided by the absolute total gross loss from losing trades over a sample.",
    },
    {
      term: "Net return",
      definition:
        "Realized or mark-to-market profit or loss after deducting all brokerage, taxes, and transaction fees, expressed relative to starting capital.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Looking at gross trading gains without subtracting brokerage, taxes, and slippage to verify net return.",
    "Evaluating return figures in isolation without checking maximum drawdown, sample size, and leverage employed.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Performance analysis pairs return figures with profit factor, cost drag, win/loss ratios, and drawdown to evaluate how results were achieved.",
    "Historical performance metrics summarize past trades and do not guarantee future profits or prevent losses.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How is profit factor calculated over a sample of closed trades?",
      options: [
        "Total gross profit from winning trades divided by the absolute total gross loss from losing trades",
        "Total number of winning trades multiplied by the contract lot size",
        "Starting capital divided by total brokerage paid",
        "Highest single trade profit minus lowest single trade loss",
      ],
      correctIndex: 0,
      explanation:
        "Profit factor equals Gross Wins ÷ |Gross Losses|, showing how many rupees of gross gain were generated per rupee of gross loss.",
    },
    {
      question:
        "A sample log records ₹4,500 in gross winning trades, ₹3,000 in gross losing trades, and ₹1,800 in total charges. What are the profit factor and net P&L?",
      options: [
        "Profit factor 1.50 and net P&L −₹300",
        "Profit factor 1.50 and net P&L +₹1,500",
        "Profit factor 0.67 and net P&L −₹300",
        "Profit factor 2.50 and net P&L +₹3,300",
      ],
      correctIndex: 0,
      explanation:
        "Profit factor = ₹4,500 ÷ ₹3,000 = 1.50. Gross P&L = ₹4,500 − ₹3,000 = +₹1,500; deducting ₹1,800 charges leaves −₹300 net P&L.",
    },
    {
      question:
        "In a reviewed log, a trader went long 1 hypothetical lot of 100 units of futures at ₹350 and exited at ₹337. What was the gross P&L per lot before charges?",
      options: ["+₹1,300", "−₹1,300", "−₹13", "+₹33,700"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹337 − ₹350 = −₹13. Multiplied by 100 units, that is −₹1,300 per lot.",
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
        "Why is judging performance solely on realized closed-trade P&L misleading if losing trades are left open?",
      options: [
        "Because unrealized losses on open positions still reduce actual account equity even before those trades are closed",
        "Because open losing positions are limited to brokerage fees",
        "Because exchanges cancel unrealized losses at the end of each month",
        "Because leaving losing trades open guarantees they will turn profitable",
      ],
      correctIndex: 0,
      explanation:
        "Mark-to-market equity reflects both closed trades and open positions; hiding unrealized losses distorts true risk and drawdown.",
    },
  ],
  faqs: [
    {
      question: "Can a strategy have a profit factor above 1.00 before charges and still lose money overall?",
      answer:
        "Yes. If gross wins only slightly exceed gross losses, brokerage, taxes, exchange fees, and slippage can exceed the gross surplus and produce a net loss.",
    },
    {
      question: "Why should return always be reviewed alongside maximum drawdown?",
      answer:
        "Because two accounts with the same percentage return may have taken vastly different leverage and downside risk to achieve it.",
    },
  ],
  related: [],
};