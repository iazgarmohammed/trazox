import type { Lesson } from "@/content/types";

export const candlestickChartsExplained: Lesson = {
  slug: "candlestick-charts-explained",
  title: "Candlestick Charts Explained",
  description:
    "Learn how candlestick charts display open, high, low, and close data across periods, calculate range and P&L per unit and per lot, and see risks.",
  intro:
    "Candlestick charts plot a sequence of candlesticks over time, showing open, high, low, and close prices for each period so traders can inspect price movement and range at a glance. They organize historical price action rather than guaranteeing future price direction or profit. This lesson covers candlestick chart structure, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "candlestick-charts",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain how a candlestick chart sequences open, high, low, and close values across timeframes.",
    "Calculate period price range, net change, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a trade entered on a candlestick chart loses money.",
  ],
  sections: [
    {
      heading: "How candlestick charts organize price data",
      blocks: [
        {
          type: "paragraph",
          text: "A **candlestick chart** arranges individual **candlesticks** chronologically along a time axis. Each candle summarizes four prices over one chosen timeframe—such as an intraday interval or a daily session: **open**, **high**, **low**, and **close**.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Body:** Represents the price span between open and close for that period.",
            "**Upper and lower wicks (shadows):** Show the highest and lowest prices traded during that period beyond the body.",
            "**Timeframe choice:** Shorter timeframes show finer intra-day detail and more noise, while longer timeframes group movement across wider windows.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Chart settings and contract rules vary",
          text: "Chart timeframes, styling conventions, lot sizes, margin rules, expiry schedules, and transaction charges vary across platforms and markets and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—alongside candlestick charts, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Candlestick chart formations do not guarantee future price direction, continuation, or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Chart range and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "For any candle on a chart, total range is high minus low, and net period change is close minus open. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Period range and long futures P&L per unit",
          expression: "Period range = High − Low;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "High", meaning: "Highest traded price in the candle period, in rupees" },
            { symbol: "Low", meaning: "Lowest traded price in the candle period, in rupees" },
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Reading a chart candle and a losing trade on hypothetical Pennar Cables Ltd",
          scenario:
            "Suppose a session candle on the chart for hypothetical Pennar Cables Ltd has Open = ₹350, High = ₹372, Low = ₹344, and Close = ₹362. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Period range and net open-to-close move",
              detail:
                "Period range = ₹372 − ₹344 = ₹28 per unit. Net open-to-close change = ₹362 − ₹350 = +₹12 per unit.",
            },
            {
              label: "Losing long futures scenario if price drops to ₹351",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹362, and price falls to ₹351. Long futures P&L = (₹351 − ₹362) × 100 = −₹1,100 per lot (₹11 loss per unit).",
            },
            {
              label: "Favourable move comparison if price rises to ₹374",
              detail:
                "If price instead advances to ₹374 from a ₹362 long futures entry, P&L = (₹374 − ₹362) × 100 = +₹1,200 per lot.",
            },
            {
              label: "Losing long put scenario if price closes at ₹362 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹355 put for ₹6 per unit (₹600 outlay) expecting a drop, and price closed at ₹362 at expiry. Payoff = max(0, ₹355 − ₹362) = ₹0; net loss = −₹6 × 100 = −₹600 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, the candle showed a ₹28 high-to-low range and a +₹12 net rise from open to close. Yet entering a long futures trade at ₹362 and seeing price drop to ₹351 produced a −₹1,100 loss per lot, while buying a ₹355 put for ₹6 lost 100% of its ₹600 cost when price finished at ₹362.",
        },
      ],
    },
    {
      heading: "Limits of candlestick charts and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Candlestick charts make historical price structure easy to scan, but misreading what a chart shows creates avoidable losses.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Treating chart patterns as guarantees:** Past price shapes do not lock in what buyers and sellers will do next.",
            "**Switching timeframes without adjusting context:** A move that looks large on a short intraday chart can be minor on a daily chart.",
            "**Ignoring leverage and seller exposure:** Uncovered option sellers and futures traders can lose more than initial margin or collected premium when prices gap against them.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Candlestick chart",
      definition:
        "A price chart composed of individual candlesticks plotted over time, each showing open, high, low, and close prices for a period.",
    },
    {
      term: "Wicks",
      definition:
        "Thin lines above and below a candlestick body indicating the period's high and low prices relative to open and close.",
    },
    {
      term: "Premium",
      definition:
        "The market price per unit of an option contract paid by the buyer and received by the seller.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating candlestick chart shapes as guaranteed signals of future price direction or profit.",
    "Ignoring the timeframe selected on the chart when judging the size of a price move.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Candlestick charts display open, high, low, and close prices over consecutive time periods.",
    "Charts organize historical price data and do not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "Which four prices does each candlestick on a candlestick chart summarize over a chosen period?",
      options: [
        "Open, high, low, and close",
        "Dividend, revenue, debt, and net worth",
        "Initial margin, maintenance margin, tax, and brokerage",
        "Bid size, ask size, lot size, and strike price",
      ],
      correctIndex: 0,
      explanation:
        "Each candlestick summarizes the opening, highest, lowest, and closing prices for its period.",
    },
    {
      question:
        "A candle on a chart has High = ₹430 and Low = ₹405. What is the period's total price range per unit?",
      options: ["₹25", "₹430", "₹405", "₹835"],
      correctIndex: 0,
      explanation:
        "Period range is High minus Low: ₹430 − ₹405 = ₹25 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹500 and exits at ₹488. What is the P&L per lot before charges?",
      options: ["+₹1,200", "−₹1,200", "−₹12", "+₹48,800"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹488 − ₹500 = −₹12. Multiplied by 100 units, that is −₹1,200 per lot.",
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
        "How does changing the chart timeframe affect what a candlestick chart shows?",
      options: [
        "Each candle summarizes open, high, low, and close across that selected period length, changing detail and noise granularity",
        "It changes the past closing prices of already-completed sessions",
        "It guarantees that every candle closes above its open",
        "It eliminates loss risk on leveraged trades",
      ],
      correctIndex: 0,
      explanation:
        "Different timeframes aggregate prices over different window lengths, changing how much short-term noise or multi-period movement each candle shows.",
    },
  ],
  faqs: [
    {
      question: "Why might a trader look at both a shorter and a longer timeframe on a candlestick chart?",
      answer:
        "Comparing timeframes helps place a short-term move in context against a broader price range, though no timeframe guarantees future price direction.",
    },
    {
      question: "Does a candlestick chart show order flow or open interest automatically?",
      answer:
        "A standard candlestick chart displays OHLC price bars over time; open interest or volume may be shown in separate panels or indicators if enabled on the platform.",
    },
  ],
  related: [],
};