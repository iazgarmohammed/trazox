import type { Lesson } from "@/content/types";

export const forwardTestingExplained: Lesson = {
  slug: "forward-testing-explained",
  title: "Forward Testing Explained",
  description:
    "Learn how forward testing evaluates a trading strategy on unseen live data via paper trading or small-size runs, calculate P&L per unit and lot, and see risks.",
  intro:
    "Forward testing (also called walk-forward paper testing or out-of-sample live evaluation) runs a predefined trading strategy in real time on new, unseen market sessions before committing full capital. Forward testing helps verify rule execution, order timing, and slippage in current conditions rather than guaranteeing future profit. This lesson covers forward testing mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "forward-testing",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain how forward testing evaluates rules on unseen real-time market data and differs from historical backtesting.",
    "Calculate slippage variance, forward-sample net P&L, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a strategy that looked strong in backtesting loses money during forward testing.",
  ],
  sections: [
    {
      heading: "How forward testing bridges backtests and live capital",
      blocks: [
        {
          type: "paragraph",
          text: "**Forward testing** applies a frozen set of entry, exit, and sizing rules to incoming live market sessions—either in a simulated paper-trading ledger or with minimal initial capital—without altering parameters mid-test:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Unseen out-of-sample data:** Because future bars are not yet known when decisions are logged, forward testing removes historical look-ahead and parameter-fitting hindsight.",
            "**Real-time operational checks:** Tracking live sessions reveals whether orders can actually be placed at signal prices, how wide bid-ask spreads get around announcements, and whether daily routines are practical.",
            "**Sample size matters:** A few lucky or unlucky sessions during a short forward run do not prove or disprove a strategy on their own.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Simulation fills and contract rules vary",
          text: "Paper-trading engines may fill limit orders without queue priority or market impact, and live contract rules such as lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When transitioning from forward testing to live derivatives—such as futures or options—leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses whenever live market volatility or gaps exceed paper-test assumptions.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A positive paper-trading or small-size forward test does not guarantee future live profitability or execution quality. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Forward-test tracking and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "During forward testing, comparing observed execution price against the signal price measures per-unit slippage, while net forward P&L sums realized trade outcomes over the test window (ignoring brokerage, taxes, and exchange fees). For a single long futures trade, per-unit P&L is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Entry slippage, forward net P&L, and long futures P&L per unit",
          expression: "Slippage = F_actual − F_signal;  Net P&L = Σ Trade_i;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "F_actual", meaning: "Observed entry execution price per unit, in rupees" },
            { symbol: "F_signal", meaning: "Reference price when the rule triggered, in rupees" },
            { symbol: "Trade_i", meaning: "Profit or loss of forward-tested trade i, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Forward-test log and losing trades on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a strategy that gained in a historical backtest is forward tested over four trades on hypothetical Cauvery Power Ltd using 1 hypothetical lot of 100 units per trade (ignoring brokerage, taxes, and margin rules): Trade 1 long futures signals at ₹310, fills at ₹312 (₹2 slippage), and exits at ₹320; Trade 2 long futures enters at ₹322 and exits at ₹308; Trade 3 long futures enters at ₹306 and exits at ₹297; Trade 4 buys 1 lot of a ₹305 call for ₹8 per unit and closes at ₹295 at expiry.",
          steps: [
            {
              label: "Calculate Trade 1 entry slippage and net P&L",
              detail:
                "Entry slippage = ₹312 − ₹310 = ₹2 per unit (₹200 per lot). Trade 1 P&L = (₹320 − ₹312) × 100 = +₹800 per lot.",
            },
            {
              label: "Calculate losing futures trades 2 and 3",
              detail:
                "Trade 2 P&L = (₹308 − ₹322) × 100 = −₹1,400 per lot (₹14 loss per unit). Trade 3 P&L = (₹297 − ₹306) × 100 = −₹900 per lot (₹9 loss per unit).",
            },
            {
              label: "Calculate losing long call Trade 4 and 4-trade forward sum",
              detail:
                "Trade 4 payoff = max(0, ₹295 − ₹305) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid). Forward net P&L = +₹800 − ₹1,400 − ₹900 − ₹800 = −₹2,300.",
            },
          ],
          interpretation:
            "In this hypothetical forward test, real-time slippage reduced Trade 1 from +₹1,000 to +₹800, while three subsequent losing trades (−₹1,400, −₹900, and −₹800) produced a −₹2,300 forward loss—exposing regime sensitivity before full capital was deployed.",
        },
      ],
    },
    {
      heading: "Limits of forward testing and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Forward testing catches issues that historical backtests miss, yet paper and small-scale tests still have important limitations.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Simulators understate live liquidity and emotional pressure:** Paper-trading fills rarely reflect partial fills, wide spreads in fast markets, or the stress of real money at risk.",
            "**Tweaking rules mid-test:** Changing parameters every time a forward trade loses turns the forward test back into curve-fitting.",
            "**Scaling up too quickly after a short winning streak:** Moving from small size to large leveraged lots after a handful of lucky sessions exposes the account to sharp drawdowns.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Forward testing",
      definition:
        "Evaluating a predefined set of trading rules in real time on unseen market data—via paper trading or small-size execution—before scaling capital.",
    },
    {
      term: "Out-of-sample data",
      definition:
        "Market data that was not used when designing or tuning a strategy's rules and parameters.",
    },
    {
      term: "Paper trading",
      definition:
        "Simulated order execution recorded against live market prices without risking real capital.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Modifying strategy rules mid-way through a forward test whenever a trade loses money.",
    "Assuming simulated paper-trading fills will match live order execution and slippage during volatile sessions.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Forward testing evaluates frozen trading rules on unseen real-time market sessions to observe execution, slippage, and live behaviour.",
    "Passing a forward test does not guarantee future live profitability or prevent market losses.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is the primary purpose of forward testing a trading strategy?",
      options: [
        "Evaluating predefined rules in real time on unseen market data to check execution and out-of-sample behaviour",
        "Guaranteeing that future live trades will never lose money",
        "Re-optimizing parameters on past charts until every historical trade wins",
        "Eliminating exchange margin requirements for futures",
      ],
      correctIndex: 0,
      explanation:
        "Forward testing applies frozen rules to incoming live sessions to observe real-time behaviour without hindsight bias.",
    },
    {
      question:
        "A long futures rule triggers at ₹400, but live execution occurs at ₹403 on 1 hypothetical lot of 100 units. How much entry slippage per lot occurred?",
      options: ["₹300", "₹3", "₹40,300", "₹600"],
      correctIndex: 0,
      explanation:
        "(₹403 − ₹400) × 100 = ₹3 × 100 = ₹300 per lot.",
    },
    {
      question:
        "During a forward test, a trader goes long 1 hypothetical lot of 100 units of futures at ₹320 and exits at ₹306. What is the P&L per lot before charges?",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹8 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "Why can live trading results still differ from a paper-traded forward test?",
      options: [
        "Because paper simulators may not capture live liquidity, partial fills, wider spreads, or the emotional pressure of real capital at risk",
        "Because paper trading uses fixed prices that never move",
        "Because live futures contracts are protected from market losses",
        "Because exchanges guarantee identical fills between demo and live accounts",
      ],
      correctIndex: 0,
      explanation:
        "Simulated fills and zero real-money emotion differ from live market microstructure and psychological pressure.",
    },
  ],
  faqs: [
    {
      question: "How does forward testing differ from backtesting?",
      answer:
        "Backtesting runs rules over historical data that has already occurred, whereas forward testing evaluates frozen rules on new, incoming market sessions in real time.",
    },
    {
      question: "Should rules be adjusted during a forward test?",
      answer:
        "Changing rules mid-test undermines the purpose of out-of-sample evaluation; any revisions should be logged cleanly and tested over a fresh forward window.",
    },
  ],
  related: [],
};