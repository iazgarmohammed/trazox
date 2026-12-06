import type { Lesson } from "@/content/types";

export const historicalVolatilityExplained: Lesson = {
  slug: "historical-volatility-explained",
  title: "Historical Volatility Explained",
  description:
    "Learn how historical volatility measures past price swings, calculate return dispersion per unit and per lot, and see why leverage carries sharp risks.",
  intro:
    "Historical volatility measures how widely an asset's price has fluctuated over a past period using observed return data. While it helps describe past price swings, past fluctuations do not dictate future prices, and leveraged derivative positions carry substantial loss potential. This lesson covers historical volatility mechanics, worked return calculations, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "historical-volatility",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define historical volatility and explain how it differs from implied volatility and directional price movement.",
    "Calculate simple price changes, percentage returns, and sample standard deviation on hypothetical data, plus rupee impact per unit and per hypothetical lot.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a position loses money despite or because of observed price swings.",
  ],
  sections: [
    {
      heading: "What historical volatility measures",
      blocks: [
        {
          type: "paragraph",
          text: "**Historical volatility**, often called realized volatility, measures the degree of variation in a series of past prices or returns over a chosen lookback window, such as 10, 20, or 30 trading sessions. Analysts commonly compute it from the **standard deviation** of periodic returns—often annualized by multiplying period standard deviation by the square root of the number of trading periods in a year—using hypothetical or observed historical series rather than exact live pricing-model outputs.",
        },
        {
          type: "paragraph",
          text: "Historical volatility is backward-looking and unsigned: a series with sharp upward jumps and sharp downward drops can have high historical volatility, while a series drifting steadily along a smooth line can have lower volatility. By contrast, **implied volatility** comes from an option pricing model and reflects market pricing of expected future movement; figures in this lesson are simplified illustrations for learning, not exact model outputs.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract rules and conventions vary",
          text: "Annualization conventions (such as trading days per year), lot sizes, margin rules, expiry schedules, and transaction charges vary across markets and contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract specifications.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Derivatives are leveraged instruments because a relatively small premium or **margin** deposit controls exposure to a much larger notional contract value. When price swings widen, leverage magnifies percentage gains and losses.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying moves sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller or futures trader faces heavy adverse losses when prices move sharply against them.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Past swings do not set future outcomes",
          text: "Observing past price swings does not indicate a specific future direction or a specific outcome. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Return dispersion formula and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "To see how historical dispersion is computed on a small hypothetical sample, start with periodic percentage returns, find their mean (average), compute squared deviations from the mean, divide by n − 1 for a sample of n returns, and take the square root. All numbers below are simplified hypothetical illustrations, rounded to two decimal places where needed.",
        },
        {
          type: "formula",
          name: "Sample standard deviation of periodic returns",
          expression: "s = sqrt( Σ(r_i − r_mean)² ÷ (n − 1) )",
          variables: [
            { symbol: "s", meaning: "Sample standard deviation of periodic returns, in the same return units" },
            { symbol: "r_i", meaning: "Periodic return for observation i" },
            { symbol: "r_mean", meaning: "Arithmetic mean of the n periodic returns" },
            { symbol: "n", meaning: "Number of return observations in the hypothetical sample" },
          ],
        },
        {
          type: "table",
          caption: "Hypothetical closing prices and percentage returns for Vanya Fertilisers Ltd",
          headers: ["Session", "Closing price (₹)", "Period return r_i", "Deviation (r_i − r_mean)", "Squared deviation"],
          rows: [
            ["Day 0", "₹200", "—", "—", "—"],
            ["Day 1", "₹210", "+5.00%", "+4.00%", "16.00%²"],
            ["Day 2", "₹199.50", "−5.00%", "−6.00%", "36.00%²"],
            ["Day 3", "₹205.485", "+3.00%", "+2.00%", "4.00%²"],
            ["Day 4", "₹201.3753", "−2.00%", "−3.00%", "9.00%²"],
            ["Day 5", "₹205.4028", "+2.00%", "+1.00%", "1.00%²"],
          ],
        },
        {
          type: "example",
          title: "Worked calculation on hypothetical Vanya Fertilisers Ltd",
          scenario:
            "Hypothetical Vanya Fertilisers Ltd has five daily return observations (n = 5): +5.00%, −5.00%, +3.00%, −2.00%, and +2.00%, rounded to two decimal places for display. Assume a hypothetical lot of 100 units for the position illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Mean return across the five hypothetical sessions",
              detail:
                "Sum of returns = 5.00% − 5.00% + 3.00% − 2.00% + 2.00% = +3.00%. Mean return r_mean = 3.00% ÷ 5 = +0.60% per session.",
            },
            {
              label: "Squared deviations and sample variance (n − 1 = 4)",
              detail:
                "Deviations from +0.60% are +4.40%, −5.60%, +2.40%, −2.60%, and +1.40%. Squared deviations are 19.36, 31.36, 5.76, 6.76, and 1.96 (in percentage-point squared terms). Sum = 65.20. Sample variance = 65.20 ÷ 4 = 16.30 (% points)².",
            },
            {
              label: "Sample period standard deviation s",
              detail:
                "s = sqrt(16.30) ≈ 4.04% per session (rounded to two decimal places).",
            },
            {
              label: "Losing scenario on a hypothetical 100-unit long option or futures position",
              detail:
                "Suppose a trader buys 1 hypothetical lot of 100 units of a call option at ₹6 per unit (₹600 outlay) expecting a rally, and the share instead drops from ₹205.40 to ₹195 by expiry. The call expires with zero intrinsic value, producing a net loss of −₹600 per lot (100% of premium paid). If instead a trader held a 100-unit short futures position entered at ₹205 and the share jumped to ₹220, short P&L would be (₹205 − ₹220) × 100 = −₹1,500 per lot.",
            },
          ],
          interpretation:
            "Here the hypothetical five-session sample shows a return standard deviation of about 4.04% per period. That metric describes past dispersion in this hypothetical series, not a promise of future price movement or profit—as shown by the losing call and short futures scenarios.",
        },
      ],
    },
    {
      heading: "Limits of historical volatility and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Historical volatility is a descriptive summary of past data, so relying on it without context can lead to missteps.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Window sensitivity:** A shorter or longer lookback window, or a different day count, changes the calculated number.",
            "**Sudden regime shifts:** A calm past period can be followed by a sudden news shock or gap, while a volatile past period can quiet down.",
            "**Direction blindness:** Two return series with similar dispersion can have opposite net price directions over the same span.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Historical volatility",
      definition:
        "A backward-looking measure of how widely an asset's prices or returns have varied over a past period.",
    },
    {
      term: "Implied volatility",
      definition:
        "A forward-looking volatility figure derived from an option pricing model based on market option prices.",
    },
    {
      term: "Standard deviation",
      definition:
        "A statistical measure of how spread out values in a data set are around their average.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating historical volatility as a forecast of future volatility or future price direction.",
    "Comparing historical volatility figures across sources without checking the lookback window and annualization convention.",
    "Assuming a calm recent period protects an option buyer from losing 100% of the premium paid or prevents an option seller from facing large losses.",
    "Forgetting to multiply per-unit price or premium changes by the lot size when checking rupee risk.",
  ],
  keyTakeaways: [
    "Historical volatility measures past return dispersion over a chosen lookback window; it is not a forecast of future prices or returns.",
    "Worked calculations show how return deviations and sample standard deviation behave on hypothetical data.",
    "Long option buyers risk up to the premium paid, while uncovered option sellers and futures traders can lose more than initial margin or collected premium on sharp moves.",
    "Verify contract specifications and market rules with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does historical volatility measure?",
      options: [
        "How widely past prices or returns varied over a chosen historical period",
        "A guaranteed future return on a derivative contract",
        "The exact brokerage fee charged on a trade",
        "Whether a share price will only rise in the next session",
      ],
      correctIndex: 0,
      explanation:
        "Historical volatility summarizes past return dispersion over a specified lookback window.",
    },
    {
      question:
        "In a hypothetical 4-observation return sample where the sum of squared deviations from the mean is 36 (% points)², what is the sample variance using n − 1?",
      options: ["9 (% points)²", "12 (% points)²", "6 (% points)", "144 (% points)²"],
      correctIndex: 1,
      explanation:
        "With n = 4, n − 1 = 3. Sample variance is 36 ÷ 3 = 12 (% points)².",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹9 per unit. If the option expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["−₹9", "−₹90", "−₹900", "₹0"],
      correctIndex: 2,
      explanation:
        "A call expiring with zero intrinsic value loses the full premium paid: −₹9 × 100 = −₹900 per lot.",
    },
    {
      question:
        "Which market participant can lose more than initial margin or collected premium if prices move sharply against the position?",
      options: [
        "A standalone long call buyer",
        "A standalone long put buyer",
        "An uncovered option seller or futures trader",
        "An investor holding no derivative positions",
      ],
      correctIndex: 2,
      explanation:
        "Futures traders and uncovered option sellers hold leveraged obligations where sharp adverse moves can produce losses exceeding initial margin or collected premium.",
    },
    {
      question:
        "How does historical volatility differ from implied volatility in option analysis?",
      options: [
        "Historical volatility is computed from past return data, whereas implied volatility is derived from an option pricing model",
        "Historical volatility is fixed by SEBI for every stock",
        "Implied volatility measures only past dividends",
        "There is no difference between them",
      ],
      correctIndex: 0,
      explanation:
        "Historical volatility reflects past realized return variation, while implied volatility comes from a pricing model applied to option prices.",
    },
    {
      question:
        "A trader enters a short futures position on a hypothetical lot of 100 units at ₹310 and the price rises to ₹325. What is the P&L per lot before charges?",
      options: ["+₹1,500", "−₹1,500", "−₹15", "+₹15"],
      correctIndex: 1,
      explanation:
        "Short futures P&L per unit is ₹310 − ₹325 = −₹15. Multiplied by 100 units, that is −₹1,500 per lot.",
    },
  ],
  faqs: [
    {
      question: "Does low historical volatility mean a stock will stay quiet?",
      answer:
        "No. Past calm periods can be followed by sharp price moves or news gaps, and low historical volatility does not prevent losses in leveraged positions.",
    },
    {
      question: "Why do two calculators sometimes show different historical volatility for the same period?",
      answer:
        "Differences can come from using close-to-close versus log returns, different sample sizes or lookback windows, or different annualization factors.",
    },
  ],
  related: [],
};