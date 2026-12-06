import type { Lesson } from "@/content/types";

export const algorithmicTradingFundamentalsIntroduction: Lesson = {
  slug: "algorithmic-trading-fundamentals-introduction",
  title: "Algorithmic Trading Fundamentals Introduction",
  description:
  "Learn how rule-based systems generate and execute orders, with net P&L calculations that include slippage, fees and risk.",
  intro:
    "Algorithmic trading uses computer programs governed by explicit mathematical, technical, or execution rules to generate signals, size positions, and route orders automatically without manual click-by-click entry. Automating execution improves speed and rule consistency rather than guaranteeing profitable strategies or preventing software, connectivity, or market losses. This lesson covers algorithmic trading fundamentals, worked calculations, leverage risks, and losing scenarios.",
  level: "specialisations",
  module: "algorithmic-trading-fundamentals",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Distinguish between signal-generation algorithms and execution algorithms (such as TWAP and VWAP) in automated trading.",
    "Explain the core pipeline of an algorithmic system: market data feed, strategy logic, risk checks, and broker API order routing.",
    "Calculate net algorithmic P&L after slippage and transaction charges, and position P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
  ],
  sections: [
    {
      heading: "How algorithmic trading systems work",
      blocks: [
        {
          type: "paragraph",
          text: "**Algorithmic trading** replaces manual order placement with deterministic software instructions that monitor live market data and submit orders when predefined conditions trigger:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Signal-generation strategies:** Algorithms that evaluate price, volume, volatility, or cross-asset relationships to decide when to enter or exit positions (for example, trend-following or mean-reversion rules).",
            "**Execution algorithms (TWAP / VWAP):** Algorithms used to slice a larger order into smaller child orders over time (Time-Weighted Average Price) or in proportion to market volume (Volume-Weighted Average Price) to reduce market impact.",
            "**Pre-trade risk checks and kill-switches:** Automated checks verifying order price bands, maximum lot limits, daily loss caps, and message-rate limits before an order leaves the system.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Exchange approvals, API rules, and contract specifications vary",
          text: "SEBI and exchange regulations governing algorithmic order tagging, order-to-trade ratio (OTR) limits, broker API approvals, static IP requirements, lot sizes, margin norms, and transaction charges vary across segments and change over time. Check NSE, BSE, SEBI, or your broker for current rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Many algorithmic strategies trade derivatives—such as futures or options—where leverage allows a relatively small **premium** or **margin** deposit to control exposure to a larger notional contract value. Automated execution can submit orders in milliseconds, which magnifies operational risk if a bug, stale feed, or sudden volatility spike occurs.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront per contract. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves—or an unmonitored algorithm firing repeated orders during a volatile swing—can produce losses larger than initial margin or the premium collected, and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Automating a strategy with code, APIs, or historical backtests does not guarantee profits or prevent technical glitches, slippage, or market losses. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Execution slippage and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "In live automated execution, realized net P&L equals gross theoretical P&L (from signal prices) minus execution slippage and all-in brokerage and statutory charges. Ignoring charges on a single long futures trade, per-unit P&L is actual exit price minus actual entry price.",
        },
        {
          type: "formula",
          name: "Algorithmic net P&L after friction and long futures P&L per unit",
          expression: "Net P&L = Gross P&L_signal − Slippage − Fees;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Gross P&L_signal", meaning: "Theoretical P&L computed at ideal signal trigger prices, in rupees" },
            { symbol: "Slippage", meaning: "Rupee difference between ideal signal trigger prices and actual market fill prices" },
            { symbol: "Fees", meaning: "Combined brokerage, statutory taxes, and exchange transaction charges, in rupees" },
            { symbol: "S_exit, F_entry", meaning: "Actual futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Signal backtest versus live slippage and losing trades on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose an algorithm trades 1 hypothetical lot (100 units) per signal on Cauvery Power Ltd with an assumed illustrative round-trip fee of ₹120 per trade. Over three automated trades: Trade 1 triggers long futures at ₹300 (fills at ₹301) and exits at ₹315 signal (fills at ₹314); Trade 2 triggers long futures at ₹320 (fills at ₹321) and stops out at ₹308 signal (fills at ₹307); Trade 3 buys 1 lot of a ₹315 call for ₹8 per unit and closes at ₹298 at expiry. Ignore actual tax slabs and margin rules.",
          steps: [
            {
              label: "Calculate Trade 1 net P&L after entry/exit slippage and ₹120 fees",
              detail:
                "Signal P&L = (₹315 − ₹300) × 100 = +₹1,500. Actual fill P&L = (₹314 − ₹301) × 100 = +₹1,300 (₹200 lost to ₹1 entry + ₹1 exit slippage). After ₹120 fees, Trade 1 Net P&L = +₹1,300 − ₹120 = +₹1,180.",
            },
            {
              label: "Calculate losing Trade 2 futures stop-out and losing Trade 3 call expiry",
              detail:
                "Trade 2 actual fill P&L = (₹307 − ₹321) × 100 = −₹1,400 per lot (₹14 loss per unit), or −₹1,520 after ₹120 fees. Trade 3 call payoff = max(0, ₹298 − ₹315) = ₹0; gross loss = −₹8 × 100 = −₹800 per lot (100% of premium paid), or −₹920 after ₹120 fees.",
            },
            {
              label: "Calculate combined 3-trade algorithmic net P&L",
              detail:
                "Combined Net P&L = +₹1,180 − ₹1,520 − ₹920 = −₹1,260 across the three automated trades.",
            },
          ],
          interpretation:
            "In this hypothetical example, bid-ask slippage and fees reduced Trade 1 from +₹1,500 theoretical to +₹1,180 net, while a stopped-out long futures trade (−₹1,400 gross, −₹1,520 net) and a full-premium call loss (−₹800 gross, −₹920 net) left the 3-trade sequence at −₹1,260 net.",
        },
        {
          type: "table",
          caption: "Comparing major categories of trading algorithms",
          headers: ["Category", "Primary objective", "Key operational risk"],
          rows: [
            ["Signal / Alpha algorithms", "Identify entry and exit opportunities from market data rules", "Model decay, overfitting, and regime shifts"],
            ["Execution algorithms (TWAP/VWAP)", "Minimize market impact and slippage on large orders", "Adverse price drift while an order is being sliced over time"],
            ["Market-making / Liquidity algorithms", "Quote simultaneous bid and ask orders to capture spread", "Inventory buildup during sudden one-sided price moves"],
          ],
        },
      ],
    },
    {
      heading: "Operational hazards and common algorithmic traps",
      blocks: [
        {
          type: "paragraph",
          text: "Running automated trading code introduces technical and structural risks alongside standard market uncertainty:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Software bugs and duplicate order loops:** A logic error or missing position-state check can fire unintended orders within seconds if hard pre-trade quantity and daily loss caps are absent.",
            "**Stale data feeds and API disconnections:** Network drops or delayed ticks can cause an algorithm to act on outdated prices or leave open positions unmanaged.",
            "**Ignoring order-to-trade ratio (OTR) and liquidity limits:** Submitting excessive order modifications without fills can incur exchange penalties, while thin order books cause heavy slippage.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Algorithmic trading",
      definition:
        "The use of computer programs following predefined mathematical or rule-based instructions to generate trading signals, manage risk, and execute orders automatically.",
    },
    {
      term: "VWAP (Volume-Weighted Average Price)",
      definition:
        "The ratio of total value traded to total volume traded over a window, also used as an execution benchmark and order-slicing algorithm.",
    },
    {
      term: "Slippage",
      definition:
        "The difference between the expected price when a trading signal triggers and the actual price at which the order executes.",
    },
    {
      term: "Kill-switch",
      definition:
        "An automated emergency control that immediately cancels open orders and halts new order submission if loss, position, or message thresholds are breached.",
    },
  ],
  commonMistakes: [
    "Backtesting an algorithm on ideal closing prices without modelling bid-ask spread, execution slippage, latency, and statutory charges.",
    "Deploying live API order routing without hard pre-trade quantity caps, daily loss circuit breakers, and an emergency kill-switch.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Algorithmic trading automates signal generation, position sizing, and order execution using explicit computer-coded rules.",
    "Automation removes manual hesitation and enforces rule consistency, but it does not guarantee profits or prevent technical, slippage, or market losses.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current algorithmic approval rules, order-to-trade norms, lot sizes, and margin requirements with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is the primary goal of execution algorithms such as TWAP and VWAP?",
      options: [
        "To split larger orders into smaller slices over time or volume to reduce market impact and execution slippage",
        "To guarantee that every trade closes at the highest price of the day",
        "To eliminate exchange margin requirements on futures contracts",
        "To bypass SEBI and broker risk checks",
      ],
      correctIndex: 0,
      explanation:
        "Execution algorithms pace order flow across time or volume intervals rather than sending one large order into a thin book.",
    },
    {
      question:
        "An algorithm triggers a long futures signal at ₹350 (fills at ₹351) and exits at a ₹362 signal (fills at ₹361) on 1 hypothetical lot of 100 units, with ₹120 round-trip fees. What is the net P&L?",
      options: ["+₹880", "+₹1,200", "+₹1,000", "+₹1,080"],
      correctIndex: 0,
      explanation:
        "Actual fill P&L = (₹361 − ₹351) × 100 = +₹1,000. Deducting ₹120 fees leaves +₹880 net P&L.",
    },
    {
      question:
        "An automated stop triggers on 1 hypothetical lot of 100 units of long futures entered at ₹340, and the exit fills at ₹326. What is the gross P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹32,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹326 − ₹340 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "An algorithm buys 1 hypothetical lot of 100 units of a call option for ₹8 per unit. If the call expires with zero intrinsic value, what is the gross loss per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "Why are pre-trade risk limits and an automated kill-switch critical in algorithmic trading?",
      options: [
        "Because code bugs, stale data feeds, or network glitches can submit unintended orders in milliseconds if hard limits are missing",
        "Because kill-switches guarantee that every signal finishes in profit",
        "Because exchanges automatically refund losses caused by user code bugs",
        "Because pre-trade checks eliminate bid-ask spreads",
      ],
      correctIndex: 0,
      explanation:
        "Automated systems operate at machine speed, so hard quantity caps, loss cut-offs, and kill-switches are essential to contain operational errors.",
    },
  ],
  faqs: [
    {
      question: "Do retail traders in India need to follow exchange rules when using broker APIs for algorithmic trading?",
      answer:
        "Yes. Algorithmic orders routed through broker APIs are subject to SEBI and exchange frameworks covering order tagging, static IP/authentication controls, order-to-trade ratios, and risk checks.",
    },
    {
      question: "Why does a backtested algorithm often perform worse in live markets?",
      answer:
        "Live execution faces bid-ask spreads, partial fills, latency, market impact, statutory taxes, and changing market regimes that idealized historical simulations often underestimate.",
    },
  ],
  related: [],
};