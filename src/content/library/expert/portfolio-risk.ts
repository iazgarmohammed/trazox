import type { Lesson } from "@/content/types";

export const portfolioRiskExplained: Lesson = {
  slug: "portfolio-risk-explained",
  title: "Portfolio Risk Explained",
  description:
    "Learn how portfolio risk combines individual position exposures, correlation, and leverage, calculate portfolio P&L per unit and lot, and see risks.",
  intro:
    "Portfolio risk measures the combined uncertainty and potential loss across all open holdings in an account, accounting for position weights, return volatility, and how closely different positions move together (correlation). Diversifying across holdings manages concentration risk rather than eliminating market-wide drawdowns or guaranteeing profit. This lesson covers portfolio risk mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "portfolio-risk",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain how position weights, correlation, and systematic versus idiosyncratic risk shape overall portfolio risk.",
    "Calculate combined portfolio P&L, percentage portfolio drawdown, and single-position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where seemingly separate positions drop together and produce steep portfolio losses.",
  ],
  sections: [
    {
      heading: "How portfolio risk differs from single-trade risk",
      blocks: [
        {
          type: "paragraph",
          text: "**Portfolio risk** evaluates how all open positions interact as a whole rather than looking at one trade in isolation:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Correlation across holdings:** Two or three positions in the same sector or index often rise and fall together; during broad sell-offs, correlations frequently increase so multiple holdings lose money simultaneously.",
            "**Idiosyncratic versus market-wide risk:** Holding several stocks reduces single-company event risk, yet broad index or macroeconomic shocks still affect the overall portfolio.",
            "**Total notional exposure:** Summing notional exposure across all open equity, futures, and option legs shows true sensitivity to a market-wide move.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Portfolio margining and contract rules vary",
          text: "SPAN and exposure margin offsets for hedged or multi-leg portfolios, lot sizes, expiry schedules, and transaction charges vary across segments and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When a portfolio includes derivatives—such as futures or options—leverage magnifies portfolio-level swings because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves across correlated holdings can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Spreading capital across multiple holdings or strategies does not guarantee capital protection or trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Combined portfolio P&L and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Total portfolio rupee P&L over a period equals the sum of P&L across all open positions (ignoring brokerage, taxes, and exchange fees), and portfolio percentage return equals total P&L divided by starting portfolio capital times 100. For a single long futures position, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Portfolio net P&L, portfolio return percentage, and long futures P&L per unit",
          expression: "Portfolio P&L = Σ P&L_i;  Portfolio Return % = (Portfolio P&L ÷ Capital_0) × 100;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "P&L_i", meaning: "Profit or loss of position i in the portfolio, in rupees" },
            { symbol: "Capital_0", meaning: "Starting total portfolio capital, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Correlated sell-off across a multi-position portfolio on hypothetical holdings",
          scenario:
            "Suppose a trader manages ₹1,00,000 of hypothetical capital across three concurrent positions (1 hypothetical lot of 100 units each, ignoring brokerage, taxes, and margin rules): Position 1 goes long Cauvery Power Ltd futures at ₹320; Position 2 goes long Pennar Cables Ltd futures at ₹280; Position 3 buys 1 lot of a ₹310 call on Cauvery Steels Ltd for ₹8 per unit (₹800 outlay). During a broad market drop, Cauvery Power falls to ₹306, Pennar Cables falls to ₹268, and Cauvery Steels closes at ₹295 at expiry.",
          steps: [
            {
              label: "Calculate Position 1 and Position 2 long futures losses",
              detail:
                "Position 1 (Cauvery Power futures) = (₹306 − ₹320) × 100 = −₹1,400 per lot (₹14 loss per unit). Position 2 (Pennar Cables futures) = (₹268 − ₹280) × 100 = −₹1,200 per lot (₹12 loss per unit).",
            },
            {
              label: "Calculate Position 3 long call loss and combined portfolio P&L",
              detail:
                "Position 3 (₹310 call) payoff = max(0, ₹295 − ₹310) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid). Combined Portfolio P&L = −₹1,400 − ₹1,200 − ₹800 = −₹3,400.",
            },
            {
              label: "Calculate portfolio percentage drawdown on ₹1,00,000 capital",
              detail:
                "Portfolio Return % = (−₹3,400 ÷ ₹1,00,000) × 100 = −3.40% across the single correlated drop.",
            },
            {
              label: "Compare if Position 2 had instead risen from ₹280 to ₹298 while Positions 1 and 3 still lost",
              detail:
                "If Position 2 had gained (₹298 − ₹280) × 100 = +₹1,800, combined P&L would have been −₹1,400 + ₹1,800 − ₹800 = −₹400 (−0.40%), showing how low correlation cushions portfolio swings compared with all three falling together.",
            },
          ],
          interpretation:
            "In this hypothetical example, holding three separate tickets did not prevent a −₹3,400 (−3.40%) loss when all three positions dropped together during a broad decline, whereas uncorrelated gains in one leg would have dampened the drawdown.",
        },
      ],
    },
    {
      heading: "Limits of diversification and common portfolio traps",
      blocks: [
        {
          type: "paragraph",
          text: "Portfolio-level risk management looks beyond individual tickets, yet common misconceptions leave accounts overexposed.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Illusion of diversification:** Opening five long positions in closely correlated stocks or index derivatives behaves like one large directional bet during a broad sell-off.",
            "**Ignoring aggregate notional leverage:** Summing notional values across all open futures and short options can reveal far higher total exposure than individual margin figures suggest.",
            "**Overlooking seller and short-futures tail risk:** Writing uncovered options across multiple underlyings can trigger simultaneous margin spikes if market volatility surges.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Portfolio risk",
      definition:
        "The combined potential for loss or return volatility across all open positions in an account, reflecting position sizes, correlations, and leverage.",
    },
    {
      term: "Correlation",
      definition:
        "A statistical measure (from −1 to +1) of how closely two assets or positions move in the same or opposite directions over time.",
    },
    {
      term: "Systematic (market) risk",
      definition:
        "Broad market-wide risk affecting many securities simultaneously that cannot be eliminated simply by adding more long equity or futures positions.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Assuming holding several different stocks or futures contracts eliminates risk when all positions are directional in the same market.",
    "Measuring risk one trade at a time without checking total combined exposure if every open position moves against you simultaneously.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Portfolio risk depends on position sizes, leverage, and correlation across all open holdings—not just individual trade setups.",
    "Diversification reduces single-asset concentration but does not eliminate market-wide drawdowns or guarantee profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "Why does holding multiple long positions in the same sector often fail to protect a portfolio during a broad market sell-off?",
      options: [
        "Because positively correlated positions tend to drop together, concentrating directional exposure",
        "Because exchanges freeze prices when more than two positions are held",
        "Because holding three contracts removes all market exposure from futures",
        "Because correlation eliminates margin requirements",
      ],
      correctIndex: 0,
      explanation:
        "When holdings are positively correlated, an adverse market shock causes multiple positions to lose money at the same time.",
    },
    {
      question:
        "A ₹2,00,000 portfolio holds two positions: Position A loses −₹2,600 and Position B loses −₹1,400. What is the combined portfolio percentage return?",
      options: ["−2.0%", "−4.0%", "+2.0%", "−0.7%"],
      correctIndex: 0,
      explanation:
        "Combined P&L = −₹2,600 + (−₹1,400) = −₹4,000. Percentage return = (−₹4,000 ÷ ₹2,00,000) × 100 = −2.0%.",
    },
    {
      question:
        "One leg of a portfolio is 1 hypothetical lot of 100 units of long futures entered at ₹340 and exited at ₹327. What is that leg's P&L per lot before charges?",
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
        "A portfolio holds 1 hypothetical lot of 100 units of a call option bought for ₹8 per unit. If the call expires with zero intrinsic value, what is the net loss on that leg per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "What does systematic (market-wide) risk mean for a portfolio?",
      options: [
        "Broad market forces can push many securities down together even when capital is spread across multiple holdings",
        "Exchanges guarantee that diversified portfolios will always produce positive returns",
        "Single-company news is the only source of price movement",
        "Adding leverage removes correlation between positions",
      ],
      correctIndex: 0,
      explanation:
        "Systematic risk reflects broad market movements that affect many assets simultaneously and cannot be diversified away purely by holding more long positions.",
    },
  ],
  faqs: [
    {
      question: "How does correlation affect overall portfolio risk?",
      answer:
        "When positions are strongly positively correlated, their gains and losses occur together, amplifying portfolio swings; when correlations are low or negative, gains in one position can partially offset losses in another.",
    },
    {
      question: "Does holding five different derivative positions guarantee a safer portfolio?",
      answer:
        "No. If those positions share similar directional exposure or high leverage, their combined notional risk can still cause large drawdowns during an adverse market move.",
    },
  ],
  related: [],
};