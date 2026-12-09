import type { Guide } from "@/content/guide-types";

export const riskManagementGuide: Guide = {
  slug: "risk-management-guide",
  title: "Risk Management Guide",
  description:
    "An ordered path through risk management: stop-losses, position sizing, reward-to-risk, drawdown recovery, expectancy, and why stops can fail.",
  intro:
    "Trading and market participation always carry the possibility of losing money, even when a setup looks clear on a screen. This guide gives you an ordered path through stop-losses, position sizing, reward-to-risk ratios, drawdown, and expectancy so you can evaluate risk before committing capital. Nothing in this guide promises profit or recommends any trade, strategy, or broker.",
  audience:
    "Adult Indian learners who understand basic market mechanics and want a structured path through trade sizing, stop-losses, drawdown, and expectancy.",
  sections: [
    {
      heading: "How to use this guide",
      blocks: [
        {
          type: "paragraph",
          text: "This guide organizes TRAZOX lessons on risk management into a sequence so each idea supports the next. Read the sections and the reading path in order first, then revisit individual lessons whenever you want to review a formula or worked example.",
        },
        {
          type: "paragraph",
          text: "Risk rules help define what happens when a trade goes wrong, not guarantee that a trade will succeed. Whenever a term is unfamiliar, check the [glossary](/resources/glossary) or open the linked lesson for a full breakdown.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Risk of loss applies to every market",
          text: "No risk rule eliminates market risk or guarantees positive returns. Stop-losses can fail during gaps or fast moves, and in leveraged futures or uncovered options, losses can exceed initial margin or collected premium.",
        },
      ],
    },
    {
      heading: "Step 1: Start with what risk is and why stop-losses can fail",
      blocks: [
        {
          type: "paragraph",
          text: "Begin by separating **investment risk** and **trading risk** from wishful thinking. Risk is the possibility that an actual outcome is worse than planned—including losing capital or facing a larger loss than expected. A **stop-loss** is a pre-planned exit price or order rule set to limit downside if price moves against your position.",
        },
        {
          type: "paragraph",
          text: "A critical point for every learner is that **stop-losses can fail** to fill at the exact price you expect. During overnight gaps, sharp news spikes, thin liquidity, or fast markets, the next traded price can sit well past your intended stop level, causing **slippage** and a larger loss than planned.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "Why is a stop-loss a risk-control plan rather than a guarantee of an exact exit price?",
            "How can overnight gaps or thin liquidity push an actual exit below a planned stop?",
            "How does risk differ between buying shares outright and trading leveraged derivatives?",
          ],
        },
      ],
    },
    {
      heading: "Step 2: Connect stop distance to position sizing",
      blocks: [
        {
          type: "paragraph",
          text: "Once you see how a stop-loss frames a single trade's downside, move to **position sizing**. Picking the same number of shares or contracts for every trade ignores how far the stop-loss sits from entry and how volatile the instrument is.",
        },
        {
          type: "paragraph",
          text: "With a fixed **rupee risk budget** per trade, a wider stop-loss distance requires fewer units, whereas a narrower stop-loss distance permits more units for the same rupee risk. Exchange lot sizes, margin rules, and transaction charges vary and change over time, so always check NSE, BSE, SEBI, or your broker for current contract specifications.",
        },
        {
          type: "formula",
          name: "Units from rupee risk budget and stop distance",
          expression: "Units = Rupee risk budget ÷ |Entry price − Stop-loss price|",
          variables: [
            { symbol: "Rupee risk budget", meaning: "Maximum planned loss for the trade before charges, in rupees" },
            { symbol: "Entry price", meaning: "Planned entry price per unit, in rupees" },
            { symbol: "Stop-loss price", meaning: "Planned stop-loss exit price per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Sizing two hypothetical trades with a ₹2,000 rupee risk budget",
          scenario:
            "Suppose a trader sets a fixed ₹2,000 rupee risk budget per trade across two hypothetical stocks (all names and prices are invented). Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Hypothetical Kaveri Alloys at ₹200 entry and ₹190 stop-loss",
              detail:
                "Stop distance = 200 − 190 = ₹10 per share. Units = 2,000 ÷ 10 = 200 shares. Planned loss at stop = 200 × (190 − 200) = −₹2,000.",
            },
            {
              label: "Hypothetical Penna Textiles at ₹400 entry and ₹375 stop-loss",
              detail:
                "Stop distance = 400 − 375 = ₹25 per share. Units = 2,000 ÷ 25 = 80 shares. Planned loss at stop = 80 × (375 − 400) = −₹2,000.",
            },
            {
              label: "What happens if Kaveri Alloys gaps open at ₹182 instead of filling at ₹190",
              detail:
                "The stop at ₹190 fails to cap the move at ₹190; actual P&L on 200 shares = 200 × (182 − 200) = 200 × (−18) = −₹3,600, exceeding the ₹2,000 budget by ₹1,600.",
            },
          ],
          interpretation:
            "Position sizing scales unit count to the stop distance so planned losses stay uniform at ₹2,000, but a gap past the stop still produces a larger actual loss.",
        },
      ],
    },
    {
      heading: "Step 3: Weigh reward-to-risk ratio and realistic win rates",
      blocks: [
        {
          type: "paragraph",
          text: "Next, look at **reward-to-risk ratio**, which compares potential reward per unit or trade against potential risk per unit or trade. A wide target paired with a tight stop looks appealing on paper, but a tight stop can get hit frequently in normal price noise while a distant target may rarely be reached.",
        },
        {
          type: "paragraph",
          text: "Reward-to-risk never works in isolation from how often setups succeed or how much trading costs take out of each trade. Always evaluate target distance, stop distance, realistic outcome frequency, and round-trip costs together rather than chasing an eye-catching ratio alone.",
        },
        {
          type: "table",
          caption: "Hypothetical 6-trade sequence with a 1:2 planned reward-to-risk structure (₹1,000 risk, ₹2,000 target per trade, ₹100 cost per trade)",
          headers: ["Trade", "Gross P&L (₹)", "Trade cost (₹)", "Net P&L (₹)", "Running net P&L (₹)"],
          rows: [
            ["Trade 1 (Loss)", "-1,000", "100", "-1,100", "-1,100"],
            ["Trade 2 (Loss)", "-1,000", "100", "-1,100", "-2,200"],
            ["Trade 3 (Win)", "+2,000", "100", "+1,900", "-300"],
            ["Trade 4 (Loss)", "-1,000", "100", "-1,100", "-1,400"],
            ["Trade 5 (Win)", "+2,000", "100", "+1,900", "+500"],
            ["Trade 6 (Loss)", "-1,000", "100", "-1,100", "-600"],
          ],
        },
        {
          type: "paragraph",
          text: "Across those 6 hypothetical trades (2 wins and 4 losses): sum of gross P&L = −1,000 − 1,000 + 2,000 − 1,000 + 2,000 − 1,000 = +₹0; sum of trade costs = 100 × 6 = ₹600; sum of net P&L = −1,100 − 1,100 + 1,900 − 1,100 + 1,900 − 1,100 = −₹600 (matching 0 − 600 = −₹600).",
        },
      ],
    },
    {
      heading: "Step 4: Understand drawdown and why recovery is non-linear",
      blocks: [
        {
          type: "paragraph",
          text: "Even a sensible trading method experiences losing streaks, which create **drawdown**—a drop from a peak account value to a subsequent trough. Understanding drawdown helps you judge whether an account can endure normal cold streaks without forcing reckless changes in trade size.",
        },
        {
          type: "paragraph",
          text: "Because percentage gain is measured on the smaller post-loss balance, a larger percentage drawdown requires a disproportionately larger percentage gain just to return to the previous peak. Deep drawdowns test both account capital and emotional patience.",
        },
        {
          type: "formula",
          name: "Percentage gain needed to recover a drawdown",
          expression: "Recovery gain % = (Loss amount ÷ Balance after loss) × 100",
          variables: [
            { symbol: "Loss amount", meaning: "Rupee decline from peak balance to trough balance" },
            { symbol: "Balance after loss", meaning: "Account balance at the drawdown trough, in rupees" },
          ],
        },
        {
          type: "table",
          caption: "Hypothetical drawdowns from a ₹1,00,000 peak and recovery gain needed",
          headers: ["Peak (₹)", "Drawdown %", "Loss (₹)", "Trough balance (₹)", "Recovery gain needed %"],
          rows: [
            ["1,00,000", "10%", "10,000", "90,000", "11.11%"],
            ["1,00,000", "25%", "25,000", "75,000", "33.33%"],
            ["1,00,000", "50%", "50,000", "50,000", "100.00%"],
          ],
        },
      ],
    },
    {
      heading: "Step 5: Evaluate expectancy over many trades",
      blocks: [
        {
          type: "paragraph",
          text: "Individual trades are noisy; **expectancy** measures the average net outcome per trade over a large sample of trades given win rate, loss rate, average win size, average loss size, and trading costs. A positive expectancy over a sample does not mean every single trade or every short week will make money.",
        },
        {
          type: "formula",
          name: "Net expectancy per trade",
          expression: "Expectancy = (Win rate × Average gross win) − (Loss rate × Average gross loss) − Average cost per trade",
          variables: [
            { symbol: "Win rate", meaning: "Decimal fraction of trades that finish as gross wins (for example, 0.40 for 40%)" },
            { symbol: "Average gross win", meaning: "Mean profit on winning trades before costs, in rupees" },
            { symbol: "Loss rate", meaning: "Decimal fraction of trades that finish as gross losses (1 − Win rate)" },
            { symbol: "Average gross loss", meaning: "Mean loss magnitude on losing trades before costs, in rupees" },
            { symbol: "Average cost per trade", meaning: "Mean round-trip transaction cost per trade, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Hypothetical 10-trade sample showing positive versus negative net expectancy",
          scenario:
            "Compare two hypothetical 10-trade samples (Plan A and Plan B), each with ₹120 average cost per trade. In Plan A, 4 trades win +₹3,000 gross each and 6 trades lose −₹1,200 gross each. In Plan B, 4 trades win +₹1,500 gross each and 6 trades lose −₹1,400 gross each.",
          steps: [
            {
              label: "Plan A 10-trade gross, cost, and net totals",
              detail:
                "Gross wins = 4 × 3,000 = +₹12,000; gross losses = 6 × (−1,200) = −₹7,200; total gross P&L = 12,000 − 7,200 = +₹4,800. Total costs = 10 × 120 = ₹1,200. Net P&L across 10 trades = 4,800 − 1,200 = +₹3,600 (expectancy = +₹360 per trade).",
            },
            {
              label: "Plan B 10-trade gross, cost, and net totals",
              detail:
                "Gross wins = 4 × 1,500 = +₹6,000; gross losses = 6 × (−1,400) = −₹8,400; total gross P&L = 6,000 − 8,400 = −₹2,400. Total costs = 10 × 120 = ₹1,200. Net P&L across 10 trades = −2,400 − 1,200 = −₹3,600 (expectancy = −₹360 per trade).",
            },
            {
              label: "Why short samples can still mislead",
              detail:
                "Even in a positive-expectancy sample like Plan A, three losing trades in a row would reduce capital by 3 × 1,200 + 3 × 120 = ₹3,960 before wins arrive.",
            },
          ],
          interpretation:
            "Plan A shows a positive net expectancy of +₹360 per trade (+₹3,600 over 10 trades), whereas Plan B shows −₹360 per trade (−₹3,600 over 10 trades) once losses and costs are summed.",
        },
      ],
    },
    {
      heading: "Step 6: Put risk management together with market limits",
      blocks: [
        {
          type: "paragraph",
          text: "Risk management connects directly to how you approach broader market guides such as the [Stock Market Beginner Guide](/resources/guides/stock-market-beginner-guide) and the [Options Trading Fundamentals](/resources/guides/options-trading-fundamentals) guide. Even careful sizing cannot override extreme leverage, illiquidity, or sudden market shocks, and emotional habits can break rules if you trade too large.",
        },
        {
          type: "paragraph",
          text: "Keep any practice modest, record every trade and cost honestly, and verify contract rules with NSE, BSE, SEBI, or your broker. For advice tailored to your personal finances, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "A stop-loss defines a planned exit, but stops can fail to fill at the exact intended level due to gaps, fast price moves, or thin liquidity.",
    "Position sizing links unit count to your rupee risk budget and stop distance, while derivative lot sizes and margin rules vary and must be checked with your broker or exchange.",
    "Reward-to-risk ratios must be weighed alongside realistic win rates, stop placement, and repeated transaction costs.",
    "Drawdowns require a larger percentage gain to recover than the percentage lost, so deeper drawdowns take disproportionately longer to climb out of.",
    "Expectancy evaluates average net performance across many trades after costs and does not prevent losing streaks.",
    "Nothing in this guide guarantees profit or acts as investment advice; consult a SEBI-registered investment adviser for personal guidance.",
  ],
  readingPath: [
    {
      lesson: "beginner/introduction-to-risk/what-is-investment-risk",
      why: "Start with the main types of market risk and why avoiding all risk is impossible.",
    },
    {
      lesson: "beginner/stop-loss-orders/how-stop-loss-orders-work",
      why: "Learn how stop-loss orders work and where gaps or slippage can cause exits to differ from plans.",
    },
    {
      lesson: "beginner/bid-ask-and-spread/what-are-bid-ask-and-spread",
      why: "See how bid-ask spreads and execution costs affect every entry and exit.",
    },
    {
      lesson: "expert/position-sizing/position-sizing-explained",
      why: "Connect stop-loss distance and rupee risk limits to the number of units traded.",
    },
    {
      lesson: "expert/expectancy/expectancy-explained",
      why: "Combine win rate, average win, average loss, and costs to evaluate net expectancy over many trades.",
    },
    {
      lesson: "expert/capital-allocation/capital-allocation-explained",
      why: "Look at how capital is distributed across positions and why concentration increases portfolio risk.",
    },
    {
      lesson: "expert/portfolio-risk/portfolio-risk-explained",
      why: "Examine how multiple positions interact so single-trade rules do not hide total account exposure.",
    },
  ],
  faqs: [
    {
      question: "Can a stop-loss guarantee that my loss will never exceed my planned amount?",
      answer:
        "No. Stops can fail to execute at the exact planned price during overnight gaps, rapid price jumps, or thin liquidity, so actual losses can be larger than planned.",
    },
    {
      question: "Does a high reward-to-risk ratio guarantee profits?",
      answer:
        "No. A high reward-to-risk ratio only describes potential reward relative to risk on a setup; win rate, how often stops get triggered, and trading costs all shape net results.",
    },
    {
      question: "Why does a 50% loss need a 100% gain just to break even?",
      answer:
        "Because the recovery percentage is calculated on the smaller remaining balance after the loss, not on the original starting balance.",
    },
    {
      question: "Is this guide personal financial or investment advice?",
      answer:
        "No. It is educational material using hypothetical numbers; consult a SEBI-registered investment adviser for advice suited to your personal situation.",
    },
  ],
  related: ["stock-market-beginner-guide", "options-trading-fundamentals"],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};