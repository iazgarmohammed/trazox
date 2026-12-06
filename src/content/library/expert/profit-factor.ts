import type { Lesson } from "@/content/types";

export const profitFactorExplained: Lesson = {
  slug: "profit-factor-explained",
  title: "Profit Factor Explained",
  description:
    "Learn how profit factor measures gross profits relative to gross losses across a trade sample, calculate profit factor and P&L per unit and lot, and see risks.",
  intro:
    "Profit factor is a trading performance ratio defined as total gross profits from winning trades divided by the absolute total gross losses from losing trades over a sample period. A profit factor above 1.00 indicates that gross gains exceeded gross losses in that historical sample rather than guaranteeing future profitability or net gains after costs. This lesson covers profit factor mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "profit-factor",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Define profit factor and interpret readings below 1.00, equal to 1.00, and above 1.00 on a trade sample.",
    "Calculate gross profit factor, net profit factor after transaction charges, and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a sample with a profit factor above 1.00 still loses money or deteriorates in live markets.",
  ],
  sections: [
    {
      heading: "How profit factor summarizes wins versus losses",
      blocks: [
        {
          type: "paragraph",
          text: "**Profit factor** measures how many rupees of gross gain a strategy generated for every rupee of gross loss across a completed set of trades:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Profit factor greater than 1.00:** Total gross gains exceeded total gross losses in the sample (before or after costs, depending on which figures are used).",
            "**Profit factor equal to 1.00:** Gross gains matched gross losses exactly, leaving zero gross surplus.",
            "**Profit factor below 1.00:** Total gross losses outweighed total gross gains, indicating a losing sample.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Charges, sample size, and contract rules vary",
          text: "Brokerage, Securities Transaction Tax (STT), exchange fees, stamp duty, GST, lot sizes, margin rules, and expiry schedules vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When evaluating profit factor on derivatives—such as futures or options—leverage matters because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. High leverage magnifies both individual winning trades and single-trade tail losses.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A historical profit factor above 1.00 does not guarantee future win rates, payoff sizes, or trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Profit factor formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Gross profit factor divides the sum of winning trade profits by the absolute sum of losing trade losses, while net profit factor uses each trade's net P&L after brokerage, taxes, and fees. For a single long futures trade before charges, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Gross profit factor, net profit factor, and long futures P&L per unit",
          expression: "PF_gross = Σ Wins_gross ÷ |Σ Losses_gross|;  PF_net = Σ Wins_net ÷ |Σ Losses_net|;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Σ Wins_gross", meaning: "Total gross profit across all winning trades, in rupees" },
            { symbol: "|Σ Losses_gross|", meaning: "Absolute total gross loss across all losing trades, in rupees" },
            { symbol: "PF_net", meaning: "Profit factor computed after deducting per-trade charges and slippage" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Gross versus net profit factor and losing trades on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader logs five trades of 1 hypothetical lot (100 units) each on Cauvery Power Ltd with an assumed illustrative round-trip cost of ₹150 per trade (₹750 total across five trades): Trade 1 long futures from ₹300 to ₹315 (+₹1,500 gross); Trade 2 long futures from ₹318 to ₹329 (+₹1,100 gross); Trade 3 long futures from ₹330 to ₹316 (−₹1,400 gross); Trade 4 buys 1 lot of a ₹320 call for ₹8 per unit and closes at ₹309 at expiry (−₹800 gross); Trade 5 long futures from ₹308 to ₹312 (+₹400 gross). Ignore actual tax slabs and margin rules.",
          steps: [
            {
              label: "Calculate gross wins, gross losses, and gross profit factor",
              detail:
                "Gross Wins = +₹1,500 + ₹1,100 + ₹400 = +₹3,000. Losing trades: Trade 3 = (₹316 − ₹330) × 100 = −₹1,400 per lot (₹14 loss per unit); Trade 4 = −₹8 × 100 = −₹800 per lot (100% of premium paid). |Gross Losses| = ₹1,400 + ₹800 = ₹2,200. PF_gross = ₹3,000 ÷ ₹2,200 ≈ 1.36.",
            },
            {
              label: "Deduct ₹150 round-trip cost per trade to compute net profit factor",
              detail:
                "Net wins: Trade 1 = +₹1,350, Trade 2 = +₹950, Trade 5 = +₹250 (sum = +₹2,550). Net losses: Trade 3 = −₹1,550, Trade 4 = −₹950 (sum = −₹2,500). PF_net = ₹2,550 ÷ ₹2,500 = 1.02 (net P&L = +₹50).",
            },
            {
              label: "Losing sample scenario if Trade 5 had instead exited at ₹304",
              detail:
                "If Trade 5 had exited at ₹304 instead of ₹312, Trade 5 gross P&L would have been (₹304 − ₹308) × 100 = −₹400, dropping Gross Wins to ₹2,600, raising |Gross Losses| to ₹2,600 (PF_gross = 1.00), and leaving a −₹750 net loss after charges (PF_net = ₹2,300 ÷ ₹3,050 ≈ 0.75).",
            },
          ],
          interpretation:
            "In this hypothetical example, a 1.36 gross profit factor compressed to 1.02 after ₹750 in transaction charges—and a single ₹8 per-unit shift on Trade 5 dropped gross profit factor to 1.00 and net profit factor to about 0.75.",
        },
      ],
    },
    {
      heading: "Limits of profit factor and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Profit factor is a concise ratio, yet reading it without checking underlying trade distribution creates common pitfalls.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Single outlier distortion:** One unusually large winning trade in a small sample can push profit factor above 2.00 even when the remaining trades lose money.",
            "**Ignoring transaction costs and slippage:** High-turnover strategies with a gross profit factor near 1.15 can fall below 1.00 once brokerage, statutory levies, and spreads are included.",
            "**Unbounded tail exposure in sellers:** Strategies that sell uncovered options can post high profit factors for months before a single sharp market move wipes out accumulated gains.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Profit factor",
      definition:
        "The ratio of total gross profits from winning trades to the absolute total gross losses from losing trades over a sample period.",
    },
    {
      term: "Gross P&L",
      definition:
        "Profit or loss calculated purely from entry and exit prices before deducting brokerage, statutory taxes, and exchange charges.",
    },
    {
      term: "Outlier trade",
      definition:
        "A single trade whose profit or loss is far larger than typical trades in the sample, skewing summary ratios.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Computing profit factor on gross prices without checking how brokerage, taxes, and slippage alter the net ratio.",
    "Relying on a high profit factor calculated from a tiny sample or a single outlier winning trade.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Profit factor divides total winning trade profits by total losing trade losses, showing rupees gained per rupee lost.",
    "A historical profit factor above 1.00 summarizes past sample performance and does not guarantee future profit or net gains after costs.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does a profit factor of 1.00 indicate for a sample of trades?",
      options: [
        "Total profits from winning trades equalled total losses from losing trades in that sample",
        "Every single trade in the sample ended in a profit",
        "The strategy is guaranteed to earn 100% return per year",
        "Transaction charges were zero on all trades",
      ],
      correctIndex: 0,
      explanation:
        "When total wins equal total losses, Wins ÷ |Losses| = 1.00.",
    },
    {
      question:
        "A sample of closed trades generates ₹6,000 in total winning trades and ₹4,000 in total losing trades before charges. What is the gross profit factor?",
      options: ["1.50", "0.67", "2.00", "1.20"],
      correctIndex: 0,
      explanation:
        "Profit factor = ₹6,000 ÷ ₹4,000 = 1.50.",
    },
    {
      question:
        "One losing trade in a sample was 1 hypothetical lot of 100 units of long futures entered at ₹320 and exited at ₹306. What was the gross loss on that trade before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹30,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹306 − ₹320 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "Why can a strategy with a historical profit factor of 1.80 still lose money in future trading?",
      options: [
        "Because past sample ratios do not guarantee future win rates, payoff sizes, or market conditions, and costs or tail losses can erode returns",
        "Because a profit factor above 1.50 forces exchanges to raise margins to 100%",
        "Because winning trades cannot occur once profit factor exceeds 1.00",
        "Because profit factor only measures dividend income",
      ],
      correctIndex: 0,
      explanation:
        "Profit factor is a backward-looking sample metric rather than a guarantee of future performance.",
    },
  ],
  faqs: [
    {
      question: "What happens to the profit factor formula if there are zero losing trades in a tiny sample?",
      answer:
        "If total losing trades equal ₹0, dividing by zero is mathematically undefined; a tiny sample with zero losses simply reflects too few trades to evaluate downside distribution reliably.",
    },
    {
      question: "Is gross profit factor or net profit factor more informative for live trading?",
      answer:
        "Net profit factor (computed after brokerage, statutory taxes, exchange fees, and slippage) is more informative because transaction costs directly reduce real account equity.",
    },
  ],
  related: [],
};