import type { Lesson } from "@/content/types";

export const japaneseCandlestickStructureExplained: Lesson = {
  slug: "japanese-candlestick-structure-explained",
  title: "Japanese Candlestick Structure Explained",
  description:
    "Learn how Japanese candlesticks structure open, high, low, and close data, calculate body and wick lengths and P&L per unit and lot, and see risks.",
  intro:
    "Japanese candlestick structure organizes price movement over a chosen period into a real body—spanning between open and close—and upper and lower shadows (wicks) showing the extreme high and low traded during that window. It summarizes past price action clearly rather than guaranteeing future direction or profit. This lesson covers candle anatomy, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "japanese-candlestick-structure",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain the parts of a Japanese candlestick—real body, upper shadow, and lower shadow—and how open, high, low, and close define them.",
    "Calculate real body length, shadow lengths, total range, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a trade entered using candlestick structure loses money.",
  ],
  sections: [
    {
      heading: "Anatomy of a Japanese candlestick",
      blocks: [
        {
          type: "paragraph",
          text: "Each **Japanese candlestick** over a chosen period—such as 15 minutes, 1 hour, or 1 day—encodes four prices: **open**, **high**, **low**, and **close**.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Real body:** The rectangular segment between the open price and the close price, showing net directional movement across that single period.",
            "**Upper shadow (upper wick):** The line above the real body extending to the period's highest traded price (High minus max(Open, Close)).",
            "**Lower shadow (lower wick):** The line below the real body extending to the period's lowest traded price (min(Open, Close) minus Low).",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Display colours and contract rules vary",
          text: "Chart platforms may colour up and down candles differently (such as hollow/filled or green/red), and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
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
          text: "A specific candle body or shadow shape does not guarantee what the next candle or trade will do. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Structure measurements and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "From a candle's OHLC prices, real body length is |Close − Open|, upper shadow is High − max(Open, Close), and lower shadow is min(Open, Close) − Low. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Real body, shadow lengths, and long futures P&L per unit",
          expression: "Body = |Close − Open|;  Upper shadow = High − max(Open, Close);  Lower shadow = min(Open, Close) − Low",
          variables: [
            { symbol: "Open", meaning: "Opening price of the candle period, in rupees" },
            { symbol: "High", meaning: "Highest traded price of the candle period, in rupees" },
            { symbol: "Low", meaning: "Lowest traded price of the candle period, in rupees" },
            { symbol: "Close", meaning: "Closing price of the candle period, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Measuring candle structure and a losing trade on hypothetical Pennar Alloys Ltd",
          scenario:
            "Suppose a candle for hypothetical Pennar Alloys Ltd has Open = ₹300, High = ₹322, Low = ₹291, and Close = ₹314. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate real body, upper shadow, and lower shadow",
              detail:
                "Real body = |₹314 − ₹300| = ₹14 per unit. Upper shadow = ₹322 − max(₹300, ₹314) = ₹322 − ₹314 = ₹8 per unit. Lower shadow = min(₹300, ₹314) − ₹291 = ₹300 − ₹291 = ₹9 per unit.",
            },
            {
              label: "Losing long futures scenario if price drops to ₹301 after a ₹314 long entry",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹314, and price falls to ₹301. Long futures P&L = (₹301 − ₹314) × 100 = −₹1,300 per lot (₹13 loss per unit).",
            },
            {
              label: "Upward move comparison if price rises from ₹314 to ₹326",
              detail:
                "If price instead rises from ₹314 to ₹326 on a 100-unit long futures position, P&L = (₹326 − ₹314) × 100 = +₹1,200 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹301 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹315 call for ₹7 per unit (₹700 outlay) and price closed at ₹301 at expiry. Payoff = max(0, ₹301 − ₹315) = ₹0; net loss = −₹7 × 100 = −₹700 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical candle, the real body is ₹14, the upper shadow is ₹8, and the lower shadow is ₹9 (total high-to-low span ₹31). Entering long at ₹314 and seeing price drop to ₹301 produced a −₹1,300 loss per lot on the 100-unit long futures trade, while buying a ₹315 call for ₹7 lost 100% of its ₹700 premium at ₹301.",
        },
      ],
    },
    {
      heading: "Limits of candlestick structure and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Measuring candle bodies and shadows gives clean intrabar detail, but several traps arise when applying it.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Assuming a long lower shadow guarantees a bounce:** Price can dip below the prior low on the next candle and keep falling.",
            "**Ignoring incomplete candles:** An unclosed candle's body and shadows can change substantially before the period ends.",
            "**Overlooking seller and short-futures exposure:** Shorting or writing uncovered options against a sharp move can produce losses exceeding initial margin or collected premium.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Real body",
      definition:
        "The rectangular portion of a candlestick between the opening price and the closing price.",
    },
    {
      term: "Upper shadow",
      definition:
        "The line extending from the top of the real body to the highest price reached during the candle period.",
    },
    {
      term: "Lower shadow",
      definition:
        "The line extending from the bottom of the real body to the lowest price reached during the candle period.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating a candle's body or shadow length as a guarantee of what the next candle will do.",
    "Confusing total high-to-low candle range with the real body between open and close.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "A Japanese candlestick pairs a real body (between open and close) with upper and lower shadows (extending to high and low) over a chosen period.",
    "Candlestick structure summarizes past price action and does not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does the real body of a Japanese candlestick represent over a period?",
      options: [
        "The price span between the opening price and the closing price",
        "The total trading volume of the stock over a year",
        "A positive price move on the next candle",
        "The fixed margin deposit set by the exchange",
      ],
      correctIndex: 0,
      explanation:
        "The real body spans from open to close, showing net movement between the start and end of that period.",
    },
    {
      question:
        "A candle has Open = ₹200, High = ₹225, Low = ₹192, and Close = ₹215. What is the length of the upper shadow per unit?",
      options: ["₹10", "₹15", "₹8", "₹33"],
      correctIndex: 0,
      explanation:
        "Upper shadow is High minus max(Open, Close): ₹225 − ₹215 = ₹10 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹280 and price falls to ₹268. What is the P&L per lot before charges?",
      options: ["+₹1,200", "−₹1,200", "−₹12", "+₹26,800"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹268 − ₹280 = −₹12. Multiplied by 100 units, that is −₹1,200 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹6 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹6", "−₹600", "−₹60"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹6 × 100 = −₹600 per lot.",
    },
    {
      question:
        "Why is waiting for a candle to close useful when reading candlestick structure?",
      options: [
        "Because an unclosed candle's body and shadows can still change as trading continues until the period ends",
        "Because closing prices never change after a candle finishes",
        "Because closed candles guarantee a profit on the next trade",
        "Because open prices equal zero at market close",
      ],
      correctIndex: 0,
      explanation:
        "Until the period closes, intrabar trades can shift the close and extend the high or low.",
    },
  ],
  faqs: [
    {
      question: "What is the difference between a wick (shadow) and the real body?",
      answer:
        "The real body is the span between open and close, while the upper and lower shadows show how far price reached above and below that open-to-close body during the period.",
    },
    {
      question: "Can a candle have no upper shadow or no lower shadow?",
      answer:
        "Yes. If the high equals the higher of open and close, there is no upper shadow; if the low equals the lower of open and close, there is no lower shadow.",
    },
  ],
  related: [],
};