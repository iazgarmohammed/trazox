import type { Lesson } from "@/content/types";

export const introductionToTechnicalAnalysisExplained: Lesson = {
  slug: "introduction-to-technical-analysis-explained",
  title: "Introduction to Technical Analysis Explained",
  description:
    "Learn how technical analysis studies price and volume data on charts, calculate price changes and P&L per unit and lot, and see trading risks.",
  intro:
    "Technical analysis examines historical market data—primarily price and trading volume—using charts, price levels, and indicators to organize trends, ranges, and market activity. It helps frame past price structure and risk boundaries rather than guaranteeing future price direction or profit. This lesson covers core technical analysis concepts, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "introduction-to-technical-analysis",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define technical analysis and explain its focus on price action, volume, and timeframes rather than company financial statements.",
    "Calculate percentage price changes, stop distances, and profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a trade based on technical analysis loses money.",
  ],
  sections: [
    {
      heading: "What technical analysis studies",
      blocks: [
        {
          type: "paragraph",
          text: "**Technical analysis** is the study of historical market activity—chiefly **price** (open, high, low, and close) and **volume**—plotted across chosen timeframes to inspect trends, ranges, support and resistance zones, and indicator readings.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Price and volume focus:** Unlike fundamental analysis, which evaluates revenue, earnings, balance sheets, and valuation ratios, technical analysis concentrates on traded price and volume records.",
            "**Timeframe flexibility:** Traders examine intraday, daily, or weekly charts depending on their holding horizon, knowing that shorter timeframes contain more noise.",
            "**Descriptive, not predictive certainty:** Chart levels and indicators summarize past transactions; they do not force future prices to follow any pattern.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Chart tools and contract rules vary",
          text: "Charting conventions, indicator parameters, lot sizes, margin rules, expiry schedules, and transaction charges vary across markets and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you apply technical analysis to leveraged derivatives—such as futures or options—a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses whenever price moves against a chart setup.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Technical analysis does not guarantee future price direction, signal accuracy, or trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Price change and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Percentage price change measures how far a price moves relative to a starting price. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Percentage price change and long futures P&L per unit",
          expression: "% Change = ((P_new − P_old) ÷ P_old) × 100;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "P_new", meaning: "Ending or current price, in rupees" },
            { symbol: "P_old", meaning: "Starting reference price, in rupees" },
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Price move and losing scenarios on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose hypothetical Cauvery Power Ltd rises from ₹250 to ₹275 on a chart before pulling back. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate percentage price move from ₹250 to ₹275",
              detail:
                "% Change = ((₹275 − ₹250) ÷ ₹250) × 100 = (₹25 ÷ ₹250) × 100 = +10.0%.",
            },
            {
              label: "Losing long futures scenario if price drops to ₹261 after a ₹275 long entry",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹275 expecting further upward momentum, and price reverses to ₹261. Long futures P&L = (₹261 − ₹275) × 100 = −₹1,400 per lot (₹14 loss per unit).",
            },
            {
              label: "Favourable move comparison if price advances from ₹275 to ₹292",
              detail:
                "If price instead advances from ₹275 to ₹292 on a 100-unit long futures position, P&L = (₹292 − ₹275) × 100 = +₹1,700 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹261 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹280 call for ₹6 per unit (₹600 outlay) and price closed at ₹261 at expiry. Payoff = max(0, ₹261 − ₹280) = ₹0; net loss = −₹6 × 100 = −₹600 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, the initial move from ₹250 to ₹275 represented a +10.0% price rise. Entering long at ₹275 and seeing price pull back to ₹261 produced a −₹1,400 loss per lot on the 100-unit long futures trade, while buying a ₹280 call for ₹6 lost 100% of its ₹600 premium at ₹261.",
        },
        {
          type: "table",
          caption: "Comparison of technical analysis and fundamental analysis",
          headers: ["Dimension", "Technical analysis", "Fundamental analysis"],
          rows: [
            ["Primary inputs", "Historical price, volume, and chart timeframes", "Financial statements, cash flows, industry position, and valuation"],
            ["Typical focus", "Trends, ranges, support/resistance, and price structure", "Business quality, earnings capacity, and intrinsic business value"],
            ["Certainty of outcome", "Does not guarantee future direction or profit", "Does not guarantee future market price or profit"],
          ],
        },
      ],
    },
    {
      heading: "Limits of technical analysis and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Technical analysis helps structure chart observation, but treating indicators or chart lines as infallible causes frequent mistakes.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Confusing historical patterns with certainty:** Every indicator or chart level is computed from past trades and can fail when new news or order flow arrives.",
            "**Overloading charts with conflicting indicators:** Adding many overlapping indicators often creates confusion rather than clearer risk management.",
            "**Ignoring leverage and seller exposure:** Taking leveraged futures or uncovered short option positions without strict risk limits can create outsized losses.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Technical analysis",
      definition:
        "The study of historical market price and volume data on charts to analyze price structure, trends, and trading ranges.",
    },
    {
      term: "Price action",
      definition:
        "The movement of an asset's price over time as recorded across bars or candlesticks on a chart.",
    },
    {
      term: "Volume",
      definition:
        "The total number of shares or contracts traded during a specified period.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating technical indicators or chart patterns as guaranteed forecasts of future price direction.",
    "Ignoring sudden news, earnings releases, or macroeconomic events that can cause prices to gap past chart levels.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price changes or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Technical analysis examines historical price and volume data across timeframes to organize trends, ranges, and reference levels.",
    "Technical tools describe past market behavior and do not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What primary market data does technical analysis examine?",
      options: [
        "Historical price and trading volume across chart timeframes",
        "Only a company's annual auditor report and tax filings",
        "Guaranteed future dividend schedules",
        "Fixed interest rates set for savings accounts",
      ],
      correctIndex: 0,
      explanation:
        "Technical analysis focuses on historical price (open, high, low, close) and trading volume across selected timeframes.",
    },
    {
      question:
        "A share price rises from ₹400 to ₹432. What is the percentage price increase?",
      options: ["+8.0%", "+32.0%", "+7.4%", "+16.0%"],
      correctIndex: 0,
      explanation:
        "((₹432 − ₹400) ÷ ₹400) × 100 = (₹32 ÷ ₹400) × 100 = +8.0%.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹520 and exits at ₹506. What is the P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹50,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹506 − ₹520 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "Why does technical analysis not guarantee profitable trades?",
      options: [
        "Because charts and indicators summarize past transactions, and future prices can move unpredictably against any setup",
        "Because technical analysis is banned on stock exchanges",
        "Because prices never move after an indicator is plotted",
        "Because leveraged derivatives have zero downside risk",
      ],
      correctIndex: 0,
      explanation:
        "Historical price and volume patterns do not lock in future market behavior, so adverse moves and losses remain possible.",
    },
  ],
  faqs: [
    {
      question: "How does technical analysis differ from fundamental analysis?",
      answer:
        "Technical analysis focuses on historical market price and volume data on charts, whereas fundamental analysis examines financial statements, business performance, and valuation.",
    },
    {
      question: "Can technical analysis be used across different timeframes?",
      answer:
        "Yes, traders apply technical tools to intraday, daily, or weekly charts depending on their horizon, though shorter timeframes typically carry more noise and rapid reversals.",
    },
  ],
  related: [],
};