import type { Lesson } from "@/content/types";

export const understandingPriceChartsExplained: Lesson = {
  slug: "understanding-price-charts-explained",
  title: "Understanding Price Charts Explained",
  description:
    "Learn how line, bar, and candlestick price charts display price and time axes, calculate price changes and P&L per unit and lot, and see risks.",
  intro:
    "Price charts plot an asset's price on the vertical axis against time on the horizontal axis using formats such as line charts, OHLC bar charts, and candlestick charts. Reading a price chart helps organize historical price ranges and swings rather than guaranteeing future direction or profit. This lesson covers price chart formats, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "understanding-price-charts",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain the roles of the time axis, price axis, and common chart types (line, OHLC bar, and candlestick charts).",
    "Calculate price change, period range, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a trade entered from a price chart loses money.",
  ],
  sections: [
    {
      heading: "How price charts represent market data",
      blocks: [
        {
          type: "paragraph",
          text: "A **price chart** plots traded **price** along the vertical (y) axis against **time** along the horizontal (x) axis across a chosen interval (such as 5 minutes, 1 hour, 1 day, or 1 week). Different chart types display different levels of detail for each period:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Line chart:** Connects a single price point per period—most commonly the closing price—showing a clean path of closes while omitting intrabar highs and lows.",
            "**OHLC bar chart:** Plots each period as a vertical bar spanning from low to high, with a left tick for the open and a right tick for the close.",
            "**Candlestick chart:** Displays the same open, high, low, and close values using a rectangular real body between open and close and upper and lower wicks to the extremes.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Chart scales and contract rules vary",
          text: "Chart platforms offer linear or logarithmic price scales and multiple timeframe intervals, and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—using price charts, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses whenever price moves against your position.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Reading a price chart does not guarantee future price direction, chart follow-through, or trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Chart metrics and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "On an OHLC bar or candlestick chart, period range is high minus low, while close-to-close change is current close minus prior close. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Close-to-close change, period range, and long futures P&L per unit",
          expression: "ΔClose = Close_t − Close_{t−1};  Range = High − Low;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Close_t", meaning: "Closing price in the current chart period, in rupees" },
            { symbol: "Close_{t−1}", meaning: "Closing price in the prior chart period, in rupees" },
            { symbol: "High, Low", meaning: "Highest and lowest traded prices in the period, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Reading chart figures and losing scenarios on hypothetical Pennar Cables Ltd",
          scenario:
            "Suppose on hypothetical Pennar Cables Ltd, Session 1 closes at ₹300, and Session 2 has Open = ₹302, High = ₹324, Low = ₹296, and Close = ₹315. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate close-to-close change and Session 2 range",
              detail:
                "Close-to-close change = ₹315 − ₹300 = +₹15 per unit. Session 2 range = ₹324 − ₹296 = ₹28 per unit (a line chart of closes would show only ₹300 to ₹315 and hide the ₹296 low and ₹324 high).",
            },
            {
              label: "Losing long futures scenario if price drops to ₹301 after a ₹315 long entry",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹315, and price falls to ₹301. Long futures P&L = (₹301 − ₹315) × 100 = −₹1,400 per lot (₹14 loss per unit).",
            },
            {
              label: "Upward move comparison if price rises from ₹315 to ₹331",
              detail:
                "If price instead advances from ₹315 to ₹331 on a 100-unit long futures position, P&L = (₹331 − ₹315) × 100 = +₹1,600 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹301 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹320 call for ₹7 per unit (₹700 outlay) and price closed at ₹301 at expiry. Payoff = max(0, ₹301 − ₹320) = ₹0; net loss = −₹7 × 100 = −₹700 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, Session 2 rose +₹15 close-to-close with a ₹28 intrabar range. Yet entering long at ₹315 and seeing price drop to ₹301 produced a −₹1,400 loss per lot on the 100-unit long futures trade, while buying a ₹320 call for ₹7 lost 100% of its ₹700 premium at ₹301.",
        },
        {
          type: "table",
          caption: "Comparison of common price chart types",
          headers: ["Chart type", "Data plotted per period", "Key trade-off"],
          rows: [
            ["Line chart", "One point per period (usually close)", "Clean view of closes, but hides intrabar highs, lows, and gaps"],
            ["OHLC bar chart", "Open, high, low, and close via ticks on a vertical bar", "Shows full period range and open/close without body shading"],
            ["Candlestick chart", "Open, high, low, and close via real body and wicks", "Makes open-to-close direction and intrabar extremes easy to scan"],
          ],
        },
      ],
    },
    {
      heading: "Limits of price charts and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Price charts organize past market transactions cleanly, but misreading chart displays creates common pitfalls.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Using a line chart without checking intrabar swings:** A line chart hides sharp intrabar spikes or dips that an OHLC or candlestick chart reveals.",
            "**Ignoring timeframe and axis scale:** Zooming into a narrow price range can make small rupee fluctuations look dramatic.",
            "**Overlooking seller and short-futures exposure:** Shorting or writing uncovered options from a chart view exposes leveraged accounts to sharp losses if price surges.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Line chart",
      definition:
        "A price chart that connects a single price value—typically the closing price—across consecutive time periods.",
    },
    {
      term: "OHLC bar chart",
      definition:
        "A price chart where each period is shown as a vertical high-to-low bar with horizontal ticks marking the open and close.",
    },
    {
      term: "Timeframe",
      definition:
        "The fixed duration represented by each point, bar, or candlestick on a price chart (such as 5 minutes, 1 hour, or 1 day).",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Assuming a line chart shows the full price range traded during a session when it only plots closing prices.",
    "Treating historical chart patterns or trendlines as guaranteed forecasts of future price direction.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Price charts plot price on the vertical axis against time on the horizontal axis using formats such as line, OHLC bar, and candlestick charts.",
    "Price charts record past transactions and do not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What information does a standard closing-price line chart omit compared with an OHLC bar or candlestick chart?",
      options: [
        "The open, high, and low prices traded within each period",
        "The time axis along the bottom of the chart",
        "The closing price of each completed period",
        "The currency unit on the vertical axis",
      ],
      correctIndex: 0,
      explanation:
        "A closing-price line chart plots only one price (the close) per period, omitting intrabar open, high, and low swings.",
    },
    {
      question:
        "A session has Open = ₹410, High = ₹436, Low = ₹402, and Close = ₹425. What is the period's total high-to-low range per unit?",
      options: ["₹34", "₹15", "₹26", "₹436"],
      correctIndex: 0,
      explanation:
        "High-to-low range is High minus Low: ₹436 − ₹402 = ₹34 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹290 and price drops to ₹276. What is the P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹27,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹276 − ₹290 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "Why does studying a price chart not guarantee a profitable trade?",
      options: [
        "Because charts display past price history, and future prices can move against any chart reading",
        "Because price charts prevent stocks from rising or falling",
        "Because long futures positions are protected from losses",
        "Because chart timeframes eliminate market volatility",
      ],
      correctIndex: 0,
      explanation:
        "Price charts organize historical prices rather than locking in future market moves, so adverse price changes can still cause losses.",
    },
  ],
  faqs: [
    {
      question: "When might someone prefer a candlestick or OHLC bar chart over a line chart?",
      answer:
        "When they want to see each period's opening price and intrabar high-to-low range in addition to the closing price.",
    },
    {
      question: "What do the horizontal and vertical axes on a standard price chart represent?",
      answer:
        "The horizontal axis represents time across the chosen chart interval, and the vertical axis represents the asset's price per unit.",
    },
  ],
  related: [],
};