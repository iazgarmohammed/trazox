import type { Lesson } from "@/content/types";

export const movingAveragesExplained: Lesson = {
  slug: "moving-averages-explained",
  title: "Moving Averages Explained",
  description:
    "Learn how moving averages smooth price series over a lookback window, calculate SMA values and P&L per unit and lot, and see trading risks.",
  intro:
    "A moving average tracks the average of an asset's price over a rolling lookback window of n periods, helping smooth short-term price fluctuations on a chart. Because a moving average is computed from past prices, it summarizes recent price history rather than guaranteeing future direction or profit. This lesson covers moving average mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "moving-averages",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain how a rolling moving average updates as new periods enter and older periods drop out of the lookback window.",
    "Calculate a simple moving average (SMA) and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading around a moving average loses money.",
  ],
  sections: [
    {
      heading: "How moving averages work on a chart",
      blocks: [
        {
          type: "paragraph",
          text: "A **moving average** is a rolling calculation over a chosen window of n periods—such as 10, 20, or 50 bars—that updates each time a new period closes. The **simple moving average (SMA)** gives equal weight to each of the n prices in the window.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Rolling window:** As each new price arrives, the oldest price in the n-period window exits the calculation.",
            "**Shorter versus longer windows:** A shorter lookback window stays closer to recent prices and reacts sooner; a longer lookback window smooths more noise and reacts more slowly.",
            "**Lagging indicator:** Because every point relies on historical prices, a moving average turns after price has already moved.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Lookback lengths and contract rules vary",
          text: "Common moving-average lengths vary across traders and timeframes, and contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around moving averages or crossovers, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses during sudden reversals.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Price crossing above or below a moving average does not guarantee future direction or trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "SMA formula and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "A simple moving average over n periods is the sum of the n closing prices divided by n. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Simple moving average and long futures P&L per unit",
          expression: "SMA_n = (P_1 + P_2 + … + P_n) ÷ n;  Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "SMA_n", meaning: "Simple moving average over n periods, in rupees" },
            { symbol: "P_1 … P_n", meaning: "Closing prices across the n-period window, in rupees" },
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Rolling SMA and losing scenarios on hypothetical Pennar Textiles Ltd",
          scenario:
            "Suppose hypothetical Pennar Textiles Ltd has four recent closing prices: ₹200, ₹206, ₹212, and ₹218 (n = 4). Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate the 4-period SMA",
              detail: "SMA_4 = (₹200 + ₹206 + ₹212 + ₹218) ÷ 4 = ₹836 ÷ 4 = ₹209 per unit.",
            },
            {
              label: "Losing long futures scenario if price drops to ₹197 after a ₹209 long entry",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹209, and price falls to ₹197. Long futures P&L = (₹197 − ₹209) × 100 = −₹1,200 per lot (₹12 loss per unit).",
            },
            {
              label: "Upward move comparison if price rises from ₹209 to ₹223",
              detail:
                "If price instead advances from ₹209 to ₹223 on a 100-unit long futures position, P&L = (₹223 − ₹209) × 100 = +₹1,400 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹197 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹210 call for ₹6 per unit (₹600 outlay) and price closed at ₹197 at expiry. Payoff = max(0, ₹197 − ₹210) = ₹0; net loss = −₹6 × 100 = −₹600 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical sequence, the 4-period SMA is ₹209 per unit. Entering long at ₹209 and seeing price drop to ₹197 produced a −₹1,200 loss per lot on the 100-unit long futures trade, while buying a ₹210 call for ₹6 lost 100% of its ₹600 premium at ₹197.",
        },
      ],
    },
    {
      heading: "Limits of moving averages and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Moving averages are clean visual smoothers, but relying on them blindly creates several traps.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Late turns on sharp reversals:** Because a moving average looks backward over n periods, it can lag when price reverses abruptly.",
            "**Choppy crossovers in sideways ranges:** Price can cross above and below a moving average repeatedly without sustained follow-through.",
            "**Overlooking seller and short-futures exposure:** Shorting or writing uncovered options against a sudden trend reversal can produce losses exceeding initial margin or collected premium.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Moving average",
      definition:
        "A rolling average of price data calculated over a chosen lookback window of periods.",
    },
    {
      term: "Simple moving average (SMA)",
      definition:
        "A moving average that gives equal weight to every price in the selected n-period lookback window.",
    },
    {
      term: "Lagging indicator",
      definition:
        "An indicator computed from historical data that reflects past price movement after it has occurred.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating a moving-average crossover or price touch as a guaranteed signal of future price direction or profit.",
    "Ignoring how shorter or longer lookback windows trade off responsiveness against noise and lag.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "A moving average smooths price action across a rolling n-period window, with the SMA weighting each period equally.",
    "Moving averages summarize historical prices and do not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How is a simple moving average (SMA) calculated over n periods?",
      options: [
        "By taking the arithmetic average of the n closing prices in the lookback window",
        "By multiplying the latest closing price by the contract lot size",
        "By subtracting annual tax from quarterly revenue",
        "By fixing a guaranteed future price for the stock",
      ],
      correctIndex: 0,
      explanation:
        "An SMA sums the n prices in the lookback window and divides by n, weighting each observation equally.",
    },
    {
      question:
        "Three recent closing prices are ₹150, ₹156, and ₹162. What is the 3-period SMA?",
      options: ["₹156", "₹150", "₹162", "₹468"],
      correctIndex: 0,
      explanation:
        "(₹150 + ₹156 + ₹162) ÷ 3 = ₹468 ÷ 3 = ₹156 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹220 and price drops to ₹208. What is the P&L per lot before charges?",
      options: ["+₹1,200", "−₹1,200", "−₹12", "+₹20,800"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹208 − ₹220 = −₹12. Multiplied by 100 units, that is −₹1,200 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹7 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹7", "−₹700", "−₹70"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹7 × 100 = −₹700 per lot.",
    },
    {
      question:
        "Why is a moving average described as a lagging indicator?",
      options: [
        "Because it is calculated from historical prices over past periods rather than predicting future prices",
        "Because it never updates when new prices trade",
        "Because it prevents prices from falling below the average",
        "Because it eliminates loss risk on leveraged trades",
      ],
      correctIndex: 0,
      explanation:
        "Every moving-average value is derived from past prices over its lookback window, so it reflects history after price moves occur.",
    },
  ],
  faqs: [
    {
      question: "How does a shorter moving average differ from a longer moving average?",
      answer:
        "A shorter moving average uses fewer recent periods so it tracks recent price changes more closely with more noise, whereas a longer moving average uses more periods for greater smoothing and more lag.",
    },
    {
      question: "Does price staying above a moving average protect a long trade from losses?",
      answer:
        "No. Price can drop below the moving average or reverse sharply, causing losses on a long position.",
    },
  ],
  related: [],
};