import type { LevelSlug } from "@/lib/learning-levels";
import type { Faq } from "./faqs";
import type { ContentBlock } from "./types";

export type SimulatorFeatureId =
  | "capital"
  | "orders"
  | "watch"
  | "charts"
  | "chain"
  | "exits"
  | "journal"
  | "analytics"
  | "testing";

export type SimulatorFeature = {
  id: SimulatorFeatureId;
  label: string;
  /** What the feature is planned to do. Future tense. No claims of availability. */
  description: string;
  /** The module whose lessons explain the concept. The link shows only if it has published lessons. */
  learn?: { level: LevelSlug; module: string };
};

/** Planned features only. Nothing here exists yet. */
export const simulatorFeatures: SimulatorFeature[] = [
  {
    id: "capital",
    label: "Virtual trading capital",
    description:
      "A fixed amount of virtual money to practise with, so that mistakes in practice cost nothing real.",
    learn: { level: "beginner", module: "introduction-to-risk" },
  },
  {
    id: "orders",
    label: "Simulated orders",
    description:
      "Practice buy and sell orders using the order types explained in the lessons, so that you can see how each one behaves.",
    learn: { level: "beginner", module: "market-orders-and-order-types" },
  },
  {
    id: "watch",
    label: "Market watch",
    description:
      "A personal list of instruments to follow while you practise.",
  },
  {
    id: "charts",
    label: "Candlestick charts",
    description:
      "Charts for reading price movement with the methods taught in the technical analysis lessons.",
    learn: { level: "intermediate", module: "candlestick-charts" },
  },
  {
    id: "chain",
    label: "Options chain",
    description:
      "A practice view of options contracts for exploring how strikes, premiums and open interest relate.",
    learn: { level: "advanced", module: "option-chain" },
  },
  {
    id: "exits",
    label: "Stop-loss and target management",
    description:
      "Exit levels on practice trades, so that you can see what happens when a stop or a target is reached.",
    learn: { level: "beginner", module: "stop-loss-orders" },
  },
  {
    id: "journal",
    label: "Trade journal",
    description:
      "A place to record why you entered a trade, what happened and what you learned from it.",
    learn: { level: "expert", module: "trading-journal" },
  },
  {
    id: "analytics",
    label: "Performance analytics",
    description:
      "Measures of your practice results, such as win rate, expectancy and drawdown.",
    learn: { level: "expert", module: "expectancy" },
  },
  {
    id: "testing",
    label: "Strategy testing",
    description:
      "A way to try a trading plan on simulated trades and judge it by its record instead of by a feeling.",
    learn: { level: "expert", module: "backtesting-fundamentals" },
  },
];

/** General differences between simulated and real trading. Statements are deliberately broad. */
export const simulatorComparison: ContentBlock = {
  type: "table",
  caption: "Simulated trading compared with real trading (general differences)",
  headers: ["Aspect", "In a simulator", "In real markets"],
  rows: [
    [
      "Money at stake",
      "Virtual, so a loss costs nothing real",
      "Real, so a loss reduces your own money",
    ],
    [
      "Emotions",
      "Pressure is much lower, so decisions can feel easier than they are",
      "Fear and greed affect decisions and can override a plan",
    ],
    [
      "Order fills",
      "Orders may be assumed to trade at the displayed price",
      "Orders can trade at worse prices because of the spread, slippage and thin order books",
    ],
    [
      "Costs",
      "May not include every real charge",
      "Brokerage, taxes and other charges apply",
    ],
    [
      "What past results show",
      "How a plan behaved on practice trades",
      "Past results do not predict future results",
    ],
  ],
};

export const simulatorFaqs: Faq[] = [
  {
    question: "Is the simulator available?",
    answer:
      "No. The simulator is in development and cannot be used yet. This page lists what we are planning, and nothing on it is a working product.",
  },
  {
    question: "Is there a waitlist or early access?",
    answer:
      "No. TRAZOX is not collecting sign-ups or email addresses for the simulator, and there is no launch date. This page will be updated if that changes.",
  },
  {
    question: "Will the simulator use real money?",
    answer:
      "No. It is planned around virtual capital, so practice trades cost nothing real. Practice results still do not predict real results, because real trading adds costs, price slippage and emotional pressure.",
  },
  {
    question: "Will it show live market prices?",
    answer:
      "That has not been decided. Showing market prices in a product can require data licences and regulatory review, so we are not promising any particular price data or any date.",
  },
  {
    question: "Does practising on a simulator guarantee success in real trading?",
    answer:
      "No. A simulator can help you test a plan and learn how orders and risk limits behave. A good practice record does not predict real results, and real markets can produce losses.",
  },
  {
    question: "What can I do in the meantime?",
    answer:
      "Work through the lessons, which cover the concepts the simulator is planned to use: order types, charts, options, position sizing and keeping a trade journal. You can do this without an account or any money.",
  },
];