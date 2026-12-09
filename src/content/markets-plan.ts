import type { MarketGroup, MarketPlanEntry } from "./market-types";

export const marketGroups: MarketGroup[] = [
  {
    slug: "exchanges",
    label: "The Indian market and its exchanges",
    description: "How the Indian market for shares is organised and where trading takes place.",
  },
  {
    slug: "indices",
    label: "Indices",
    description: "The numbers that summarise how groups of shares have moved.",
  },
  {
    slug: "segments",
    label: "Market segments",
    description: "The different kinds of markets, from shares to futures, options, commodities and currencies.",
  },
];

export const marketPlan: MarketPlanEntry[] = [
  {
    slug: "indian-equity-market",
    title: "Indian Equity Market",
    group: "exchanges",
    derivatives: false,
    summary: "How the Indian market for shares is organised, who oversees it and who takes part.",
  },
  {
    slug: "nse",
    title: "NSE",
    group: "exchanges",
    derivatives: false,
    summary: "The National Stock Exchange of India: what it does and how it fits into the market.",
  },
  {
    slug: "bse",
    title: "BSE",
    group: "exchanges",
    derivatives: false,
    summary: "The BSE, formerly the Bombay Stock Exchange: its history and its place in the market.",
  },
  {
    slug: "nifty-50",
    title: "NIFTY 50",
    group: "indices",
    derivatives: false,
    summary: "NSE's flagship index of 50 large companies and how to read it.",
  },
  {
    slug: "bank-nifty",
    title: "BANK NIFTY",
    group: "indices",
    derivatives: false,
    summary: "The index that tracks banking-sector companies listed on NSE.",
  },
  {
    slug: "sensex",
    title: "SENSEX",
    group: "indices",
    derivatives: false,
    summary: "BSE's flagship index of 30 large companies and how it is built.",
  },
  {
    slug: "equity-market",
    title: "Equity Market",
    group: "segments",
    derivatives: false,
    summary: "Shares, listing and trading: the market for ownership in companies.",
  },
  {
    slug: "futures-market",
    title: "Futures Market",
    group: "segments",
    derivatives: true,
    summary: "Standardised contracts to buy or sell at a future date, and the risks of leverage.",
  },
  {
    slug: "options-market",
    title: "Options Market",
    group: "segments",
    derivatives: true,
    summary: "Contracts that give a right, not an obligation, and why buyers and sellers face different risks.",
  },
  {
    slug: "commodity-market",
    title: "Commodity Market",
    group: "segments",
    derivatives: true,
    summary: "How markets for metals, energy and agricultural products work and who uses them.",
  },
  {
    slug: "currency-market",
    title: "Currency Market",
    group: "segments",
    derivatives: true,
    summary: "How exchange rates arise and what moves one currency against another.",
  },
];