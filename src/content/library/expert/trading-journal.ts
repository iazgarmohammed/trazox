import type { Lesson } from "@/content/types";

export const tradingJournalExplained: Lesson = {
  slug: "trading-journal-explained",
  title: "Trading Journal Explained",
  description:
    "Learn how a trading journal logs setups, execution, charges, and emotional notes to audit rule adherence, calculate net P&L per unit and lot, and see risks.",
  intro:
    "A trading journal is a structured record of every trade—capturing entry and exit prices, position size, setup rationale, transaction charges, realized P&L, and behavioural notes—used to separate disciplined execution from impulsive mistakes. Maintaining a journal builds feedback and accountability rather than guaranteeing profitable trades or preventing market losses. This lesson covers trading journal fields, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "trading-journal",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Identify the essential quantitative and behavioural fields that make a trading journal actionable for review.",
    "Calculate per-trade net P&L after charges, rule-compliance rate, and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where logging trades reveals costly execution drift or unhedged derivative losses.",
  ],
  sections: [
    {
      heading: "What a structured trading journal records",
      blocks: [
        {
          type: "paragraph",
          text: "A **trading journal** goes beyond a broker contract note by pairing trade execution numbers with the pre-trade plan and post-trade review:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Execution and sizing details:** Instrument, direction (long or short), lot quantity, planned versus actual entry price, planned invalidation stop, exit price, and all-in transaction charges.",
            "**Setup and market context:** Strategy tag, timeframe, volatility environment, and why the trade met entry rules.",
            "**Rule adherence and emotional notes:** Whether entry, stop, and lot-size rules were followed without hesitation, chasing, or impulsive size changes.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Statements, tax reports, and contract rules vary",
          text: "Contract notes, margin statements, lot sizes, expiry schedules, and brokerage or statutory charge breakdowns vary across brokers and segments and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When journaling derivatives—such as futures or options—recording notional exposure alongside **premium** or **margin** deposits is essential because leverage magnifies percentage gains and losses whenever execution slips or stops are skipped.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves—or skipping a logged stop level—can produce losses larger than initial margin or the premium collected, and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Keeping a detailed trading journal improves self-review and rule tracking but does not guarantee profitable trades or prevent market losses. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Journal audit formulas and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Per-trade net P&L equals gross price-difference P&L minus all-in transaction charges, and rule-compliance rate divides the count of rule-compliant trades by total logged trades times 100. For a single long futures trade before charges, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Net trade P&L, rule-compliance rate, and long futures P&L per unit",
          expression: "Net Trade P&L = Gross P&L − Charges;  Compliance % = (Compliant Trades ÷ Total Trades) × 100;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Gross P&L", meaning: "Profit or loss from entry and exit prices before charges, in rupees" },
            { symbol: "Charges", meaning: "Brokerage, statutory levies, and exchange fees on the trade, in rupees" },
            { symbol: "Compliance %", meaning: "Percentage of logged trades executed without breaking predefined rules" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Auditing a 4-trade journal log on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader reviews four logged trades on hypothetical Cauvery Power Ltd using 1 hypothetical lot (100 units) per trade with an assumed illustrative round-trip charge of ₹120 per trade: Trade 1 (compliant) long futures from ₹300 to ₹316 (+₹1,600 gross); Trade 2 (compliant) long futures from ₹318 to ₹308 (−₹1,000 gross at planned stop); Trade 3 (rule break: skipped planned ₹306 stop and exited late) long futures from ₹320 to ₹298 (−₹2,200 gross); Trade 4 (compliant) buys 1 lot of a ₹310 call for ₹8 per unit and closes at ₹298 at expiry (−₹800 gross). Ignore actual tax slabs and margin rules.",
          steps: [
            {
              label: "Calculate net P&L for each logged trade after ₹120 charges",
              detail:
                "Trade 1 net = +₹1,600 − ₹120 = +₹1,480. Trade 2 net = −₹1,000 − ₹120 = −₹1,120. Trade 3 net = −₹2,200 − ₹120 = −₹2,320 (₹22 per-unit gross loss from ₹320 to ₹298). Trade 4 payoff = max(0, ₹298 − ₹310) = ₹0; gross loss = −₹8 × 100 = −₹800 (100% of premium paid), net = −₹920.",
            },
            {
              label: "Calculate total net P&L and rule-compliance rate across the 4 trades",
              detail:
                "Total Net P&L = +₹1,480 − ₹1,120 − ₹2,320 − ₹920 = −₹2,880. Rule-compliance rate = (3 ÷ 4) × 100 = 75.0%.",
            },
            {
              label: "Compare if Trade 3 had respected its planned ₹306 stop (−₹1,400 gross instead of −₹2,200)",
              detail:
                "If Trade 3 had exited at ₹306, its gross loss would have been (₹306 − ₹320) × 100 = −₹1,400 (−₹1,520 net), saving ₹800 of avoidable loss.",
            },
          ],
          interpretation:
            "In this hypothetical journal review, separating compliant trades from rule-breaking trades pinpointed that skipping the planned stop on Trade 3 turned a −₹1,400 planned futures loss into −₹2,200 gross (−₹2,320 net), alongside a −₹1,000 stop-out on Trade 2 and a −₹800 full-premium loss on Trade 4.",
        },
        {
          type: "table",
          caption: "Sample trading journal log structure",
          headers: ["Trade", "Setup & position (100 units/lot)", "Gross P&L", "Net P&L (after ₹120)", "Rule audit note"],
          rows: [
            ["#1", "Long futures ₹300 → ₹316", "+₹1,600", "+₹1,480", "Compliant — exited at planned target"],
            ["#2", "Long futures ₹318 → ₹308", "−₹1,000", "−₹1,120", "Compliant — respected planned stop"],
            ["#3", "Long futures ₹320 → ₹298", "−₹2,200", "−₹2,320", "Rule break — held past ₹306 stop"],
            ["#4", "Long ₹310 call @ ₹8 → ₹298", "−₹800", "−₹920", "Compliant — 100% premium risk capped"],
          ],
        },
      ],
    },
    {
      heading: "Limits of trading journals and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "A trading journal is only as useful as the honesty and consistency of the review habit behind it.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Logging only winning trades:** Skipping losing or impulsive trades hides the exact behavioural patterns that drive drawdowns.",
            "**Recording prices without recording the pre-trade plan:** Without noting the planned stop and target before entry, it is easy to rationalize holding a loser afterward.",
            "**Collecting data without periodic review:** Writing entries daily without reviewing weekly or monthly patterns turns the journal into passive record-keeping instead of a learning loop.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Trading journal",
      definition:
        "A structured log of trade execution details, pre-trade plans, transaction charges, realized P&L, and behavioural observations used for periodic performance review.",
    },
    {
      term: "Rule-compliance rate",
      definition:
        "The percentage of total trades executed in strict accordance with predefined entry, exit, and position-sizing rules.",
    },
    {
      term: "Execution drift",
      definition:
        "Gradual deviation from written trading rules during live sessions, such as chasing entries, widening stops, or varying lot sizes impulsively.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Omitting impulsive or losing trades from the journal, which skews review metrics.",
    "Logging entry and exit prices without noting whether predefined stop and sizing rules were followed.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "A trading journal pairs quantitative execution and cost data with rule-compliance notes to uncover recurring strengths and errors.",
    "Reviewing logged trades builds accountability and self-awareness, though journaling alone does not guarantee profits or eliminate losses.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "Why is recording rule-compliance notes alongside entry and exit prices important in a trading journal?",
      options: [
        "It distinguishes losses caused by normal market variance under valid rules from losses caused by impulsive rule-breaking",
        "It guarantees that every logged trade will be refunded if it loses",
        "It eliminates statutory taxes and brokerage on future orders",
        "It forces market prices to respect planned stop levels",
      ],
      correctIndex: 0,
      explanation:
        "Separating process adherence from outcome reveals whether losses stem from strategy variance or from breaking execution rules.",
    },
    {
      question:
        "Out of 20 logged trades in a month, 17 followed all predefined rules and 3 broke stop or sizing rules. What is the rule-compliance rate?",
      options: ["85.0%", "15.0%", "17.0%", "90.0%"],
      correctIndex: 0,
      explanation:
        "(17 ÷ 20) × 100 = 85.0%.",
    },
    {
      question:
        "A logged trade shows 1 hypothetical lot of 100 units of long futures entered at ₹340 and exited at ₹326. What is the gross P&L per lot before charges?",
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
        "A logged trade shows 1 hypothetical lot of 100 units of a call option bought for ₹8 per unit. If the call expires with zero intrinsic value, what is the gross loss per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "What mistake makes a trading journal ineffective for improving execution?",
      options: [
        "Leaving out impulsive losing trades or never reviewing the log to identify recurring patterns",
        "Recording both gross P&L and transaction charges on every trade",
        "Writing down planned invalidation levels before entering a position",
        "Tracking lot sizes alongside percentage account risk",
      ],
      correctIndex: 0,
      explanation:
        "Selective logging or failing to review recorded entries removes the objective feedback loop a journal is meant to provide.",
    },
  ],
  faqs: [
    {
      question: "What is the most important difference between a broker statement and a trading journal?",
      answer:
        "A broker statement records executed fills and charges, whereas a trading journal also captures why the trade was taken, where the planned stop and target were set, and whether rules were followed.",
    },
    {
      question: "How often should a trading journal be reviewed?",
      answer:
        "Many traders log notes immediately after each session and conduct a structured weekly or monthly review to spot recurring execution patterns, cost drag, and rule drift.",
    },
  ],
  related: [],
};