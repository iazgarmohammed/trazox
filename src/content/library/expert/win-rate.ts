import type { Lesson } from "@/content/types";

export const winRateExplained: Lesson = {
  slug: "win-rate-explained",
  title: "Win Rate Explained",
  description:
    "Learn how win rate measures the percentage of profitable trades in a sample, calculate win rate and net P&L per unit and lot, and see leverage risks.",
  intro:
    "Win rate is the percentage of closed trades in a sample that finish with a net profit, calculated by dividing the number of winning trades by total trades and multiplying by 100. A high historical win rate describes past trade frequency rather than guaranteeing future profitability or preventing overall account losses when average losses exceed average wins. This lesson covers win rate mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "win-rate",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Define win rate and explain why win frequency must always be evaluated alongside average win size, average loss size, and transaction costs.",
    "Calculate gross and net win rates, required payoff ratios, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a strategy with a high win rate still loses money overall.",
  ],
  sections: [
    {
      heading: "How win rate works and why it is incomplete alone",
      blocks: [
        {
          type: "paragraph",
          text: "**Win rate** measures how often trades end in profit across a completed sample, yet frequency alone never tells the full financial story:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Frequency versus magnitude:** A 75% win rate still loses money if the 25% losing trades are each four times larger than the average winning trade.",
            "**Gross versus net win rate:** Small winning price moves can turn into net losses once brokerage, statutory taxes, exchange fees, and slippage are deducted.",
            "**Natural losing streaks:** Even a strategy with a true 60% win probability experiences streaks of five or more consecutive losses over larger trade samples.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Charges, breakeven conventions, and contract rules vary",
          text: "Whether flat breakeven trades after charges are excluded or counted as non-winners, as well as brokerage plans, STT, exchange fees, lot sizes, and margin rules, vary across platforms and contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "In derivatives—such as futures or options—chasing an artificially high win rate is particularly hazardous because leverage lets a relatively small **premium** or **margin** deposit control exposure to a larger notional contract value. Strategies that collect frequent small gains while leaving downside unhedged can suffer severe losses during sudden market moves.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A high past win rate does not guarantee future win rates, protect against losing streaks, or assure trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Win rate formulas and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Win rate percentage equals the number of winning trades divided by total closed trades times 100, while total sample net P&L equals the sum of net gains across winners plus net losses across losers. Ignoring charges on a single long futures trade, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Win rate percentage, sample net P&L, and long futures P&L per unit",
          expression: "Win Rate % = (N_wins ÷ N_total) × 100;  Net P&L = Σ Net_wins + Σ Net_losses;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "N_wins", meaning: "Number of trades closing with a profit in the sample" },
            { symbol: "N_total", meaning: "Total number of closed trades in the sample" },
            { symbol: "Σ Net_wins, Σ Net_losses", meaning: "Total net profits on winners and net losses on losers, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "High win rate with a net loss on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader logs five trades of 1 hypothetical lot (100 units) each on Cauvery Power Ltd with an assumed illustrative round-trip charge of ₹120 per trade: Trade 1 long futures from ₹300 to ₹306 (+₹600 gross); Trade 2 long futures from ₹308 to ₹315 (+₹700 gross); Trade 3 long futures from ₹316 to ₹322 (+₹600 gross); Trade 4 long futures from ₹325 to ₹295 (−₹3,000 gross); Trade 5 buys 1 lot of a ₹310 call for ₹8 per unit and closes at ₹295 at expiry (−₹800 gross). Ignore actual tax slabs and margin rules.",
          steps: [
            {
              label: "Calculate gross and net win rates across the 5 trades",
              detail:
                "Three trades finished positive both before and after ₹120 charges: Trade 1 net = +₹480, Trade 2 net = +₹580, Trade 3 net = +₹480. Win Rate % = (3 ÷ 5) × 100 = 60.0%.",
            },
            {
              label: "Calculate the two losing trades (futures loss and full-premium call loss)",
              detail:
                "Trade 4 long futures = (₹295 − ₹325) × 100 = −₹3,000 gross (₹30 loss per unit), or −₹3,120 net. Trade 5 call payoff = max(0, ₹295 − ₹310) = ₹0; gross loss = −₹8 × 100 = −₹800 (100% of premium paid), or −₹920 net.",
            },
            {
              label: "Calculate total net P&L across all 5 trades",
              detail:
                "Total Net P&L = (+₹480 + ₹580 + ₹480) + (−₹3,120 − ₹920) = +₹1,540 − ₹4,040 = −₹2,500.",
            },
            {
              label: "Compare if Trade 4 had exited at a planned ₹317 stop (−₹800 gross instead of −₹3,000)",
              detail:
                "If Trade 4 had exited at ₹317, its net loss would have been −₹800 − ₹120 = −₹920, improving total 5-trade net P&L from −₹2,500 to +₹1,540 − ₹1,840 = −₹300.",
            },
          ],
          interpretation:
            "In this hypothetical sample, the trader won 60.0% of trades (3 out of 5), yet still lost −₹2,500 net because one uncontrolled long futures loss (−₹3,000 gross) and one full-premium call loss (−₹800 gross) outweighed all three small winners combined.",
        },
        {
          type: "table",
          caption: "Trade-off between win rate and minimum breakeven payoff ratio (before costs)",
          headers: ["Win rate", "Loss rate", "Minimum AvgWin ÷ AvgLoss to break even"],
          rows: [
            ["30%", "70%", "2.33 : 1"],
            ["40%", "60%", "1.50 : 1"],
            ["50%", "50%", "1.00 : 1"],
            ["70%", "30%", "0.43 : 1"],
          ],
        },
      ],
    },
    {
      heading: "Limits of win rate and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Win rate is easy to track, yet focusing on win percentage at the expense of loss control creates recurring traps.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Manufacturing a high win rate by skipping stops:** Refusing to close losing trades while taking tiny profits inflates win rate temporarily until one large loss erases dozens of small wins.",
            "**Comparing strategies on win rate alone:** A trend-following system with a 38% win rate and large winners can outperform a 75% win-rate system with oversized losses.",
            "**Ignoring small samples:** Winning 8 out of 10 trades over two weeks can happen by chance and does not establish long-run statistical reliability.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Win rate",
      definition:
        "The percentage of closed trades in a sample that end in profit, equal to winning trades divided by total trades multiplied by 100.",
    },
    {
      term: "Loss rate",
      definition:
        "The percentage of closed trades in a sample that end in a loss.",
    },
    {
      term: "Payoff asymmetry",
      definition:
        "A difference between the average size of winning trades and the average size of losing trades.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Assuming a high win rate automatically means a strategy is profitable without checking average loss size and transaction costs.",
    "Cutting winners tiny and holding losers open just to protect a high win percentage.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Win rate measures the percentage of profitable trades in a sample and must be evaluated alongside average win size, average loss size, and costs.",
    "A high historical win rate does not guarantee future profit and can still produce net losses if losing trades are oversized.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How is win rate calculated for a completed sample of trades?",
      options: [
        "Number of winning trades divided by total closed trades, multiplied by 100",
        "Total rupee profit divided by starting capital",
        "Average winning trade divided by average losing trade",
        "Number of winning days divided by contract lot size",
      ],
      correctIndex: 0,
      explanation:
        "Win rate measures the percentage frequency of profitable trades: (Winning Trades ÷ Total Trades) × 100.",
    },
    {
      question:
        "Out of 40 closed trades in a review window, 26 closed with a net profit and 14 closed with a net loss. What is the win rate?",
      options: ["65.0%", "35.0%", "54.0%", "74.0%"],
      correctIndex: 0,
      explanation:
        "(26 ÷ 40) × 100 = 65.0%.",
    },
    {
      question:
        "One losing trade in a sample was 1 hypothetical lot of 100 units of long futures entered at ₹340 and exited at ₹327. What was the gross P&L per lot before charges?",
      options: ["+₹1,300", "−₹1,300", "−₹13", "+₹32,700"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹327 − ₹340 = −₹13. Multiplied by 100 units, that is −₹1,300 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹8 per unit. If the call expires with zero intrinsic value, what is the gross loss per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "Why can a strategy with a 75% win rate still lose money over time?",
      options: [
        "Because if the 25% losing trades are more than three times larger than the average winning trade, total losses exceed total gains",
        "Because win rates above 70% are automatically adjusted downward by exchanges",
        "Because winning trades incur higher taxes than losing trades",
        "Because a 75% win rate means three out of every four trades are guaranteed to break even",
      ],
      correctIndex: 0,
      explanation:
        "Win rate measures frequency only; large average losses on the remaining 25% of trades can outweigh frequent small wins.",
    },
  ],
  faqs: [
    {
      question: "Is a higher win rate always better than a lower win rate?",
      answer:
        "Not necessarily. A strategy with a 40% win rate and large winners relative to controlled losses can generate positive expectancy, whereas an 80% win-rate strategy with oversized tail losses can lose money overall.",
    },
    {
      question: "How can transaction charges affect a trader's net win rate?",
      answer:
        "Trades that finish with a tiny gross price gain—such as ₹1 per unit—can turn into net losses once brokerage, statutory taxes, and exchange fees are subtracted, lowering net win rate below gross win rate.",
    },
  ],
  related: [],
};