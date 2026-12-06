import type { Lesson } from "@/content/types";

export const volatilityExplained: Lesson = {
  slug: "volatility-explained",
  title: "Volatility Explained",
  description:
    "Learn how price volatility measures the size of price swings over time, calculate ranges, standard deviation, and P&L per unit and lot, and see risks.",
  intro:
    "Volatility measures how widely and rapidly an asset's price fluctuates over a chosen period, whether assessed through high-to-low price ranges, historical return dispersion, or option-implied volatility. Higher volatility widens the distribution of possible outcomes without telling you which direction price will move or guaranteeing profit. This lesson covers volatility concepts, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "volatility",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain what volatility measures and distinguish between realized (historical) price fluctuations and implied volatility.",
    "Calculate period price range, percentage swing, annualized volatility scaling, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading during high or low volatility loses money.",
  ],
  sections: [
    {
      heading: "What volatility measures in financial markets",
      blocks: [
        {
          type: "paragraph",
          text: "**Volatility** describes the magnitude of price dispersion—how far and how fast prices move away from an average over a given window. Crucially, volatility measures the size of movement, not its sign: a stock jumping up 5% and dropping 5% on alternating days has high volatility even if its net change over the week is near zero.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Range-based price swings:** High-to-low session ranges and average true range (ATR) track how wide price bars stretch within each period.",
            "**Historical (realized) volatility:** The standard deviation of past percentage returns over a chosen lookback window, typically scaled to an annualized percentage.",
            "**Implied volatility (IV):** The volatility expectation reflected in current option market prices, which expands or contracts as option demand and perceived uncertainty change.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Measurement conventions and contract rules vary",
          text: "Lookback windows, trading-day counts used for annualization, lot sizes, margin requirements, expiry schedules, and transaction charges vary across markets and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—during volatile periods, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. High volatility amplifies mark-to-market swings and margin pressure, while falling volatility can erode option extrinsic value.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "High or low volatility does not guarantee profitable breakouts, mean-reversion bounces, or option gains. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Volatility formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Session percentage range compares high minus low against a reference price, while daily return standard deviation scales to annualized volatility by multiplying by the square root of trading days per year (commonly 252). Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Percentage range, annualized volatility, and long futures P&L per unit",
          expression: "% Range = ((High − Low) ÷ Close) × 100;  σ_annual = σ_daily × √252;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "High, Low, Close", meaning: "Highest, lowest, and closing prices in the period, in rupees" },
            { symbol: "σ_daily", meaning: "Daily return standard deviation (as a decimal or percentage)" },
            { symbol: "σ_annual", meaning: "Annualized historical volatility assuming 252 trading days" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Volatility scaling and losing scenarios on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose hypothetical Cauvery Power Ltd has High = ₹424, Low = ₹392, and Close = ₹400 in a volatile session, and a daily return standard deviation σ_daily = 1.50%. Assume √252 ≈ 15.87 (rounded to two decimal places) and a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate session percentage range and annualized volatility",
              detail:
                "% Range = ((₹424 − ₹392) ÷ ₹400) × 100 = (₹32 ÷ ₹400) × 100 = 8.0%. Annualized volatility ≈ 1.50% × 15.87 = 23.81%.",
            },
            {
              label: "Losing long futures scenario during an intrabar swing down to ₹384",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹400 expecting an upward surge, and a volatile downswing pushes price to ₹384. Long futures P&L = (₹384 − ₹400) × 100 = −₹1,600 per lot (₹16 loss per unit).",
            },
            {
              label: "Upward swing comparison if price jumps from ₹400 to ₹420",
              detail:
                "If price instead swings upward from ₹400 to ₹420 on a 100-unit long futures position, P&L = (₹420 − ₹400) × 100 = +₹2,000 per lot.",
            },
            {
              label: "Losing long call scenario if volatility subsides and price closes at ₹402 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹405 call at an elevated volatile premium of ₹11 per unit (₹1,100 outlay) and price finished at ₹402 at expiry. Payoff = max(0, ₹402 − ₹405) = ₹0; net loss = −₹11 × 100 = −₹1,100 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical setup, the session spanned 8.0% of the ₹400 close and 1.50% daily volatility scaled to about 23.81% annualized. Wide swings cut both ways: a drop to ₹384 cost −₹1,600 per lot on the 100-unit long futures position, while paying ₹11 per unit for a ₹405 call lost 100% of its ₹1,100 outlay when price settled at ₹402.",
        },
      ],
    },
    {
      heading: "Limits of volatility analysis and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Understanding volatility improves risk sizing, yet misinterpreting volatility creates common traps.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Confusing high volatility with bullish direction:** Volatility measures swing size, not whether prices will trend higher or lower.",
            "**Overpaying for options after volatility has already spiked:** Buying options when implied volatility is elevated can lose money even if the underlying moves modestly, if the move fails to clear the high premium.",
            "**Using fixed tight stops or oversized lots in volatile markets:** Normal intrabar noise can trigger tight stops repeatedly or produce steep losses on oversized leveraged positions.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Volatility",
      definition:
        "A measure of the magnitude and speed of an asset's price fluctuations over a specified period, independent of direction.",
    },
    {
      term: "Historical volatility",
      definition:
        "The realized dispersion (typically standard deviation) of an asset's past returns over a chosen lookback window.",
    },
    {
      term: "Implied volatility (IV)",
      definition:
        "The volatility level implied by current market prices of option contracts for a given strike and expiry.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Assuming higher volatility means prices are more likely to rise rather than swing widely in either direction.",
    "Buying expensive options during volatility spikes without accounting for how much price must move to cover the upfront premium.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin during sudden volatility surges.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Volatility measures the size and speed of price fluctuations over time, not price direction.",
    "Volatility indicators describe recent dispersion or option pricing and do not guarantee future moves or trading profits.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does price volatility primarily measure?",
      options: [
        "The magnitude and speed of price fluctuations over a period, regardless of direction",
        "A guaranteed upward return over the next month",
        "The fixed annual dividend yield set by the exchange",
        "The statutory tax rate on brokerage commissions",
      ],
      correctIndex: 0,
      explanation:
        "Volatility quantifies how widely and rapidly prices vary over time without indicating whether the net move will be up or down.",
    },
    {
      question:
        "A session has High = ₹530, Low = ₹490, and Close = ₹500. What is the session high-to-low range as a percentage of the ₹500 close?",
      options: ["8.0%", "40.0%", "4.0%", "10.0%"],
      correctIndex: 0,
      explanation:
        "((₹530 − ₹490) ÷ ₹500) × 100 = (₹40 ÷ ₹500) × 100 = 8.0%.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹350 during a volatile session, and price drops to ₹334. What is the P&L per lot before charges?",
      options: ["+₹1,600", "−₹1,600", "−₹16", "+₹33,400"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹334 − ₹350 = −₹16. Multiplied by 100 units, that is −₹1,600 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹12 per unit during a high-volatility period. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹12", "−₹1,200", "−₹120"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹12 × 100 = −₹1,200 per lot.",
    },
    {
      question:
        "Why does high volatility increase risk for leveraged traders?",
      options: [
        "Because larger and faster price swings produce wider mark-to-market losses and margin demands on leveraged positions",
        "Because high volatility guarantees that prices will return to entry immediately",
        "Because exchanges waive losses during volatile sessions",
        "Because option premiums drop to zero when volatility rises",
      ],
      correctIndex: 0,
      explanation:
        "Larger price swings combined with leverage magnify potential losses per unit and per lot and can quickly challenge margin buffers.",
    },
  ],
  faqs: [
    {
      question: "How is historical volatility different from implied volatility?",
      answer:
        "Historical volatility is computed from past realized price returns over a lookback period, whereas implied volatility is backed out from current option market prices.",
    },
    {
      question: "Does high volatility mean a stock is in an uptrend?",
      answer:
        "No. High volatility means prices are making large swings; those swings can occur in an uptrend, a downtrend, or a wide sideways range.",
    },
  ],
  related: [],
};