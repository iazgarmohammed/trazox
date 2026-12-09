import type { Market } from "@/content/market-types";

export const nseMarket: Market = {
  slug: "nse",
  description:
    "A map of NSE: how India's National Stock Exchange operates electronic order books under SEBI oversight, publishes NIFTY 50, and fits into Indian markets.",
  intro:
    "NSE (National Stock Exchange of India) is one of India's two main stock exchanges and was incorporated in 1992, recognised as a stock exchange in 1993, and began operating in 1994. This page maps how NSE fits into the Indian securities market, the core ideas behind electronic order matching, and where to learn each concept in depth. It describes exchange structure only and contains no live prices, company counts, or turnover figures.",
  definition:
    "**NSE** is a regulated Indian stock exchange that was incorporated in 1992, recognised as a stock exchange in 1993, and began operating in 1994. It operates automated electronic order books, is overseen by the **Securities and Exchange Board of India (SEBI)**, and publishes the flagship **NIFTY 50** benchmark index alongside [BSE](/markets/bse).",
  howItWorks: [
    {
      type: "paragraph",
      text: "A **stock exchange** provides a regulated marketplace where orders from investors meet under standardized rules rather than acting as a buyer or seller itself. **NSE** was incorporated in **1992**, recognised as a stock exchange in **1993**, and began operating in **1994**, running automated **electronic order books** that match buy and sell instructions submitted by SEBI-registered stockbrokers.",
    },
    {
      type: "paragraph",
      text: "When an investor places an order through a registered broker, the broker's system routes the order to NSE's electronic matching engine, which pairs compatible buy and sell prices according to price-and-time priority. Once a trade executes, clearing and depository infrastructure handles the transfer of funds and electronic shares into or out of the investor's demat account. For a full side-by-side comparison of India's two main exchanges, read [NSE and BSE: India's Two Main Stock Exchanges](/learn/beginner/nse-and-bse-explained/nse-and-bse-compared).",
    },
    {
      type: "table",
      caption: "Key structural pillars of NSE in the Indian securities market",
      headers: ["Pillar", "How it functions"],
      rows: [
        ["Establishment milestones", "Incorporated in 1992, recognised as a stock exchange in 1993, and began operating in 1994"],
        ["Trading mechanism", "Operates automated electronic order books matching broker orders"],
        ["Regulatory oversight", "Overseen by SEBI under Indian securities laws and exchange rules"],
        ["Flagship benchmark", "Publishes NIFTY 50 to track leading listed companies"],
      ],
    },
    {
      type: "paragraph",
      text: "Trading hours, settlement cycles, circuit-limit bands, margin norms, listing requirements, and statutory charges are set by the exchange and SEBI and change over time. Check NSE, SEBI, or your broker's documentation for current operational rules before placing orders.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Electronic matching does not remove market risk",
      text: "Automated order books and SEBI oversight support transparent execution, but share and derivative prices can fall sharply. You can lose some or all of the capital you invest—and more than initial margin on leveraged derivatives.",
    },
  ],
  concepts: [
    {
      title: "Electronic order book",
      text: "Orders submitted by registered brokers enter an automated electronic order book where bids and offers queue and execute strictly by price and time priority without a physical trading floor.",
    },
    {
      title: "SEBI oversight",
      text: "NSE operates under the statutory supervision of SEBI, which sets regulatory rules for exchange governance, broker registration, market surveillance, and investor protection.",
    },
    {
      title: "NIFTY 50 benchmark",
      text: "NSE publishes NIFTY 50, its flagship equity benchmark tracking 50 companies weighted by free-float market capitalisation. [NIFTY 50](/markets/nifty-50) maps how that index is structured.",
    },
    {
      title: "Dual listing across exchanges",
      text: "Many Indian companies list on both NSE and [BSE](/markets/bse), enabling brokers and investors to check prices and execute orders across either exchange subject to broker connectivity.",
    },
    {
      title: "Clearing and depository settlement",
      text: "After an order matches on NSE, clearing corporations and depositories settle funds and electronic securities between buyer and seller according to exchange settlement rules.",
    },
  ],
  terminology: [
    { term: "Stock exchange", definition: "A regulated marketplace where listed shares and derivative contracts are bought and sold." },
    { term: "Electronic order book", definition: "An automated digital system that records and matches buy and sell orders by price and time." },
    { term: "SEBI", definition: "The Securities and Exchange Board of India, the statutory regulator overseeing Indian securities markets." },
    { term: "NIFTY 50", definition: "The flagship benchmark equity index published by NSE." },
    { term: "Stockbroker", definition: "A SEBI-registered intermediary that routes investor orders to a stock exchange." },
    { term: "Price-time priority", definition: "An order-matching rule that fills the best price first and earlier orders ahead of later ones at the same price." },
  ],
  faqs: [
    {
      question: "When did NSE start operating and who oversees it?",
      answer:
        "NSE was incorporated in 1992, recognised as a stock exchange in 1993, and began operating in 1994; it operates under the oversight of the Securities and Exchange Board of India (SEBI).",
    },
    {
      question: "What is NSE's flagship stock market index?",
      answer:
        "NSE publishes NIFTY 50 as its flagship benchmark equity index; you can read how it is constructed on the [NIFTY 50](/markets/nifty-50) overview page.",
    },
    {
      question: "How does NSE compare with BSE?",
      answer:
        "Both NSE and [BSE](/markets/bse) run electronic order books under SEBI oversight and publish flagship indices—NIFTY 50 for NSE and SENSEX for BSE—as explained in [NSE and BSE: India's Two Main Stock Exchanges](/learn/beginner/nse-and-bse-explained/nse-and-bse-compared).",
    },
  ],
  lessons: [
    "beginner/nse-and-bse-explained/nse-and-bse-compared",
    "beginner/understanding-the-stock-market/what-is-the-stock-market",
    "beginner/market-participants/who-are-the-market-participants",
    "beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work",
  ],
  related: ["bse", "nifty-50", "indian-equity-market"],
  // Development only until reviewed. After you have checked every statement,
  // set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09",
};