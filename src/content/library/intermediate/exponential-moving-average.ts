import type { Lesson } from "@/content/types";

export const exponentialMovingAverageExplained: Lesson = {
  slug: "exponential-moving-average-explained",
  title: "Exponential Moving Average Explained",
  description:
    "Learn how an exponential moving average (EMA) weights recent prices, calculate EMA steps and position P&L per unit and lot, and see risks.",
  intro:
    "An exponential moving average (EMA) is a moving average that places greater weight on more recent prices than a simple moving average over the same lookback length. It responds faster to recent price changes than an SMA, though faster reaction can also mean more whipsaws in choppy markets. This lesson covers EMA weighting, worked calculations, leverage risks, and losing scenarios.",
  level: "intermediate",
  module: "exponential-moving-average",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain how an exponential moving average (EMA) weights recent prices and why it differs from a simple moving average (SMA).",
    "Calculate a smoothing multiplier, step-by-step EMA values, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading with an EMA loses money.",
  ],
  sections: [
    {
      heading: "How the exponential moving average works",
      blocks: [
        {
          type: "paragraph",
          text: "An **exponential moving average (EMA)** calculates a moving average over n periods using a **smoothing multiplier** (alpha) that gives higher weight to the latest price while still retaining a decaying influence from earlier prices.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Greater weight on recent prices:** A new price enters with weight α, while the prior EMA carries weight (1 − α).",
            "**Faster responsiveness than an SMA:** Because recent prices receive higher weight than older prices, an n-period EMA generally shifts sooner after a price change than an n-period simple moving average.",
            "**More noise sensitivity:** Faster responsiveness can produce more false crossovers or whipsaws when price moves sideways or choppily.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Lookback settings and contract rules vary",
          text: "EMA lengths, seed-value conventions, lot sizes, margin rules, expiry schedules, and transaction charges vary across platforms and markets and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "If you trade derivatives—such as futures or options—around EMA levels or crossovers, leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses during sharp reversals or whipsaws.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "An EMA cross or price bounce near an EMA does not guarantee future price direction or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "EMA formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Using the standard smoothing multiplier α = 2 ÷ (n + 1), each new EMA value equals α times the current price plus (1 − α) times the prior EMA. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Smoothing multiplier and recursive EMA update",
          expression: "α = 2 ÷ (n + 1);  EMA_t = (α × P_t) + ((1 − α) × EMA_{t−1})",
          variables: [
            { symbol: "α", meaning: "Smoothing multiplier for an n-period EMA (dimensionless decimal)" },
            { symbol: "n", meaning: "Chosen lookback period length" },
            { symbol: "P_t", meaning: "Current period price, in rupees" },
            { symbol: "EMA_{t−1}", meaning: "Prior period EMA value, in rupees" },
          ],
        },
        {
          type: "example",
          title: "EMA calculation and losing scenarios on hypothetical Noyyal Steels Ltd",
          scenario:
            "Suppose for hypothetical Noyyal Steels Ltd we use a 3-period EMA (n = 3) starting from a seed EMA_{t−1} = ₹200. Assume a hypothetical lot of 100 units for the derivative illustration. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Smoothing multiplier for n = 3",
              detail: "α = 2 ÷ (3 + 1) = 2 ÷ 4 = 0.50, and (1 − α) = 0.50.",
            },
            {
              label: "Updated EMA if current price P_t = ₹212",
              detail:
                "EMA_t = (0.50 × ₹212) + (0.50 × ₹200) = ₹106 + ₹100 = ₹206 per unit.",
            },
            {
              label: "Losing long futures scenario if price drops to ₹198 after a ₹206 long entry",
              detail:
                "Suppose a trader goes long 1 hypothetical lot of 100 units of futures at ₹206, and price falls to ₹198. Long futures P&L = (₹198 − ₹206) × 100 = −₹800 per lot (₹8 loss per unit).",
            },
            {
              label: "Losing long call scenario if price closes at ₹198 at expiry",
              detail:
                "Suppose instead a trader bought 1 lot of a ₹205 call for ₹6 per unit (₹600 outlay) and price closed at ₹198 at expiry. Payoff = max(0, ₹198 − ₹205) = ₹0; net loss = −₹6 × 100 = −₹600 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "With α = 0.50 in this hypothetical n = 3 step, a price of ₹212 pulled the EMA from ₹200 to ₹206. Yet entering long at ₹206 and seeing price drop to ₹198 produced a −₹800 loss per lot on the 100-unit long futures trade, while buying a ₹205 call for ₹6 lost 100% of its ₹600 premium at ₹198.",
        },
      ],
    },
    {
      heading: "Limits of the EMA and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Because an EMA is calculated from historical prices, relying on it mechanically creates several recurring traps.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Whipsaws in sideways markets:** Price can cross back and forth across an EMA repeatedly without establishing a lasting trend.",
            "**Lagging nature:** Even with higher weight on recent prices, any moving average is derived from past prices rather than future ones.",
            "**Ignoring seller and short-futures exposure:** Shorting below an EMA or writing uncovered options against a trend reversal can cause heavy losses if price surges.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Exponential moving average (EMA)",
      definition:
        "A moving average that applies a smoothing multiplier to give greater weight to recent prices while retaining decaying weight on older prices.",
    },
    {
      term: "Smoothing multiplier",
      definition:
        "The weight factor (commonly 2 ÷ (n + 1)) applied to the latest price when updating an EMA.",
    },
    {
      term: "Simple moving average (SMA)",
      definition:
        "An unweighted arithmetic average of prices over a specified lookback window.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating an EMA crossover or price touch as a guaranteed signal of continued trend direction or profit.",
    "Assuming a shorter or faster EMA eliminates false signals during choppy, range-bound price action.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "An exponential moving average (EMA) gives greater weight to recent prices than an SMA over a chosen lookback window.",
    "EMAs summarize past price movement and do not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How does an exponential moving average (EMA) weight recent prices compared with a simple moving average (SMA)?",
      options: [
        "It gives greater weight to recent prices through a smoothing multiplier",
        "It ignores recent prices and averages only the oldest price",
        "It multiplies every price by the contract lot size",
        "It guarantees a positive return on every trade",
      ],
      correctIndex: 0,
      explanation:
        "An EMA applies greater weight to more recent prices than an unweighted SMA.",
    },
    {
      question:
        "For an EMA with smoothing multiplier α = 0.50, prior EMA = ₹120, and current price = ₹132, what is the updated EMA per unit?",
      options: ["₹126", "₹132", "₹120", "₹252"],
      correctIndex: 0,
      explanation:
        "EMA_t = (0.50 × ₹132) + (0.50 × ₹120) = ₹66 + ₹60 = ₹126 per unit.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹310 and exits at ₹297. What is the P&L per lot before charges?",
      options: ["+₹1,300", "−₹1,300", "−₹13", "+₹29,700"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹297 − ₹310 = −₹13. Multiplied by 100 units, that is −₹1,300 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹7 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹7", "−₹700", "−₹70"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹7 × 100 = −₹700 per lot.",
    },
    {
      question:
        "Why can a faster EMA lead to more whipsaws in sideways markets?",
      options: [
        "Because higher weight on recent prices makes the average react quickly to minor back-and-forth price swings",
        "Because faster EMAs prevent prices from moving inside a range",
        "Because EMAs ignore price changes completely",
        "Because an EMA crossover removes all risk from a short trade",
      ],
      correctIndex: 0,
      explanation:
        "Reacting more quickly to recent price changes means the EMA can cross back and forth with price during sideways or choppy movement.",
    },
  ],
  faqs: [
    {
      question: "What is the main difference between an EMA and an SMA?",
      answer:
        "An SMA weights every price in the lookback window equally, whereas an EMA weights recent prices more heavily using a smoothing multiplier.",
    },
    {
      question: "Does price trading above an EMA guarantee that a long trade will be profitable?",
      answer:
        "No. Price can dip below the EMA after entry or reverse sharply, causing losses on a long position.",
    },
  ],
  related: [],
};