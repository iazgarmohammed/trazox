import type { Lesson } from "@/content/types";

export const bollingerBandsExplained: Lesson = {
  slug: "bollinger-bands-explained",
  title: "Bollinger Bands Explained",
  description:
    "Learn how Bollinger Bands use a moving average and standard deviation bands, calculate band levels and position P&L, and see trading risks.",
  intro:
    "Bollinger Bands plot an upper band and a lower band around a simple moving average using standard deviation to show how prices sit relative to a recent average and recent dispersion. They organize price and volatility context rather than predicting future direction or profit. This lesson covers Bollinger Band construction, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "bollinger-bands",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain how a Bollinger Band set is built from a middle moving average, an upper band, and a lower band.",
    "Calculate middle band, upper band, lower band, and position profit or loss on hypothetical data per unit and per lot.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading around Bollinger Band touches or breakouts loses money.",
  ],
  sections: [
    {
      heading: "How Bollinger Bands are constructed",
      blocks: [
        {
          type: "paragraph",
          text: "**Bollinger Bands** are a technical chart overlay made of three lines calculated from a chosen price series (often closing prices) over a lookback window of n periods:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Middle band:** A **simple moving average (SMA)** of closing prices over n periods.",
            "**Upper band:** The middle band plus k standard deviations of those n closing prices (commonly k = 2).",
            "**Lower band:** The middle band minus k standard deviations of those n closing prices (commonly k = 2).",
          ],
        },
        {
          type: "paragraph",
          text: "Because the outer bands scale with **standard deviation**, they widen when recent price swings expand and narrow when recent price swings contract. All numbers in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Settings and contract rules vary",
          text: "Chart lookback periods, standard-deviation multipliers, lot sizes, margin rules, expiry schedules, and transaction charges vary across markets and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around chart indicators, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Touching or crossing an upper or lower Bollinger Band does not guarantee a reversal, a continuation, or a profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Bollinger Band formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Below are the standard formulas for the middle, upper, and lower Bollinger Bands over n periods with multiplier k, followed by a worked example on hypothetical prices.",
        },
        {
          type: "formula",
          name: "Bollinger Bands formulas",
          expression: "Middle = SMA_n;  Upper = SMA_n + (k × σ_n);  Lower = SMA_n − (k × σ_n)",
          variables: [
            { symbol: "SMA_n", meaning: "Simple moving average of closing prices over n periods, in rupees" },
            { symbol: "k", meaning: "Standard-deviation multiplier (commonly 2)" },
            { symbol: "σ_n", meaning: "Standard deviation of the n closing prices, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Calculating Bollinger Bands and a losing trade on hypothetical Periyar Alloys Ltd",
          scenario:
            "Hypothetical Periyar Alloys Ltd has four recent closing prices: ₹100, ₹104, ₹108, and ₹112 (n = 4). Suppose a chart uses k = 2 and a simplified price standard deviation σ_4 ≈ ₹4.47 (rounded to two decimal places). Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Middle band (4-period SMA)",
              detail: "Middle = (₹100 + ₹104 + ₹108 + ₹112) ÷ 4 = ₹424 ÷ 4 = ₹106.00.",
            },
            {
              label: "Upper and lower bands (k = 2, σ_4 ≈ ₹4.47)",
              detail:
                "Upper band ≈ ₹106.00 + (2 × ₹4.47) = ₹106.00 + ₹8.94 = ₹114.94. Lower band ≈ ₹106.00 − (2 × ₹4.47) = ₹106.00 − ₹8.94 = ₹97.06.",
            },
            {
              label: "Losing short futures scenario if price breaks higher to ₹122",
              detail:
                "Suppose a trader sells 1 hypothetical lot of 100 units of futures at ₹114.94 expecting a pullback from near the upper band, and the share rallies to ₹122. Short futures P&L = (₹114.94 − ₹122.00) × 100 = −₹706.00 per lot.",
            },
            {
              label: "Losing long call scenario if price drops to ₹102 at expiry",
              detail:
                "Suppose instead a trader buys 1 lot of a ₹110 call for ₹4 per unit (₹400 outlay) and the share falls to ₹102 at expiry. Payoff = max(0, ₹102 − ₹110) = ₹0; net loss = −₹4 × 100 = −₹400 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical calculation, the middle band is ₹106.00, the upper band is about ₹114.94, and the lower band is about ₹97.06. Selling futures near the upper band lost ₹706.00 per lot when price kept rising to ₹122, while buying a ₹110 call for ₹4 lost 100% of its ₹400 outlay when price fell to ₹102.",
        },
      ],
    },
    {
      heading: "Limits of Bollinger Bands and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Bollinger Bands summarize recent price averages and dispersion, so treating them as automatic buy or sell rules creates frequent pitfalls.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Fading every band touch:** In a strong trend, price can ride along or beyond an upper or lower band longer than a contrarian trader expects.",
            "**Assuming a squeeze sets direction:** Narrow bands show low recent dispersion, not whether the next move will be up or down.",
            "**Ignoring leverage and position size:** A small chart signal backed by a leveraged contract can produce outsized losses if price moves sharply against you.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Bollinger Bands",
      definition:
        "A technical indicator consisting of a middle moving average and upper and lower bands placed a set number of standard deviations away.",
    },
    {
      term: "Simple moving average (SMA)",
      definition:
        "The arithmetic mean of prices over a specified lookback window of periods.",
    },
    {
      term: "Standard deviation",
      definition:
        "A statistical measure of how spread out values in a series are around their mean.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating a touch of the upper band as an automatic sell signal or a touch of the lower band as an automatic buy signal.",
    "Assuming narrow bands guarantee a breakout in a particular direction.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price changes or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Bollinger Bands combine a middle moving average with upper and lower bands set by a standard-deviation multiple.",
    "Bands widen with higher recent dispersion and narrow with lower recent dispersion, but do not guarantee future price direction or profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How are the upper and lower Bollinger Bands typically constructed around a middle moving average?",
      options: [
        "By adding and subtracting a multiple of standard deviation over the lookback window",
        "By adding and subtracting a fixed dividend yield set by law",
        "By multiplying the moving average by the contract lot size",
        "By using only the highest price in a company's history",
      ],
      correctIndex: 0,
      explanation:
        "Bollinger Bands place upper and lower bands above and below a moving average using a multiple (commonly 2) of standard deviation.",
    },
    {
      question:
        "Four recent closing prices are ₹200, ₹210, ₹220, and ₹230. What is the 4-period simple moving average (middle band)?",
      options: ["₹210", "₹215", "₹220", "₹860"],
      correctIndex: 1,
      explanation:
        "(₹200 + ₹210 + ₹220 + ₹230) ÷ 4 = ₹860 ÷ 4 = ₹215.",
    },
    {
      question:
        "If the middle band is ₹300 and the upper band is ₹318 using k = 2, what is the implied standard deviation σ per unit in this setup?",
      options: ["₹18", "₹9", "₹3", "₹36"],
      correctIndex: 1,
      explanation:
        "Upper band minus middle band is ₹318 − ₹300 = ₹18. Dividing by k = 2 gives σ = ₹9 per unit.",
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
        "Futures traders and uncovered option sellers carry leveraged obligations where sharp underlying price moves can exceed initial margin or collected premium.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹12 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹12", "−₹1,200", "−₹120"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹12 × 100 = −₹1,200 per lot.",
    },
    {
      question:
        "Why can selling near an upper Bollinger Band still lead to a loss?",
      options: [
        "Because price can continue rising in a strong trend or gap higher, moving against a short position",
        "Because the upper band is a legal price ceiling that stops trading",
        "Because Bollinger Bands prevent prices from rising above the moving average",
        "Because short positions have zero loss potential",
      ],
      correctIndex: 0,
      explanation:
        "Bollinger Bands are statistical envelopes rather than price ceilings, so prices can keep rising and cause losses on short positions.",
    },
  ],
  faqs: [
    {
      question: "What does it mean when Bollinger Bands squeeze together?",
      answer:
        "A squeeze means recent price dispersion over the chosen window is relatively low, making the bands narrower; it reflects low recent volatility, not which direction price will move next.",
    },
    {
      question: "Does price touching the lower Bollinger Band mean a buy trade is certain to profit?",
      answer:
        "No. A lower band touch only shows price relative to recent average and dispersion; price can continue falling and produce losses on long positions.",
    },
  ],
  related: [],
};