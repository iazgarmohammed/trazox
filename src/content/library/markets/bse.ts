import type { Market } from "@/content/market-types";

export const bseMarket: Market = {
  slug: "bse",
  description:
    "A map of BSE: how India's oldest stock exchange runs electronic order matching under SEBI oversight, publishes SENSEX, and fits into Indian markets.",
  intro:
    "BSE (Bombay Stock Exchange) is one of India's two main stock exchanges and traces its origins to 1875. This page maps how BSE fits into the Indian securities market, the core market ideas associated with it, and where to learn each concept in depth. It describes exchange structure only and contains no live prices, company counts, or turnover figures.",
  definition:
    "**BSE** is a regulated Indian stock exchange that traces its origins to 1875, operates electronic order books, is overseen by the **Securities and Exchange Board of India (SEBI)**, and publishes the flagship **SENSEX** benchmark index. Together with the National Stock Exchange of India, it provides a central venue where investors buy and sell listed securities through registered brokers.",
  howItWorks: [
    {
      type: "paragraph",
      text: "A **stock exchange** acts as a regulated marketplace rather than a buyer or seller of shares itself. **BSE** traces its origins to **1875** and today operates **electronic order books** that collect buy and sell instructions from SEBI-registered stockbrokers and match them according to strict price-and-time priority rules.",
    },
    {
      type: "paragraph",
      text: "When you place an order through your broker, the broker's system routes that order to the exchange's matching engine. If a matching order exists on the opposite side of the book, a trade executes; afterward, clearing and depository infrastructure handles the transfer of funds and electronic shares into or out of your demat account. For a full side-by-side comparison of India's two primary exchanges, read [NSE and BSE: India's Two Main Stock Exchanges](/learn/beginner/nse-and-bse-explained/nse-and-bse-compared).",
    },
    {
      type: "table",
      caption: "Key structural pillars of BSE in the Indian securities market",
      headers: ["Pillar", "How it functions"],
      rows: [
        ["Historical origin", "Traces its origins to 1875 as Asia's oldest exchange tradition"],
        ["Trading mechanism", "Operates automated electronic order books matching broker orders"],
        ["Regulatory oversight", "Overseen by SEBI under Indian securities laws and exchange rules"],
        ["Flagship benchmark", "Publishes SENSEX to track leading listed companies"],
      ],
    },
    {
      type: "paragraph",
      text: "Trading hours, settlement cycles, circuit-limit bands, margin norms, listing requirements, and statutory charges are set by the exchange and SEBI and change over time. Check BSE, SEBI, or your broker's documentation for current operational rules before placing orders.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Exchange infrastructure does not remove market risk",
      text: "Electronic order matching provides transparent price discovery under SEBI oversight, but share and derivative prices can fall sharply. You can lose some or all of the capital you invest—and more than initial margin on leveraged derivatives.",
    },
  ],
  concepts: [
    {
      title: "Electronic order book",
      text: "Modern trading on BSE happens through electronic order books rather than physical trading floors. Buy bids and sell offers queue electronically and execute automatically when prices match.",
    },
    {
      title: "SEBI oversight",
      text: "BSE operates under the regulatory supervision of SEBI, which sets standards for exchange governance, broker registration, investor protection, surveillance, and market conduct.",
    },
    {
      title: "SENSEX benchmark",
      text: "BSE publishes SENSEX, its flagship equity index tracking 30 companies weighted by free-float market capitalisation. The index serves as a benchmark for understanding the performance of a segment of the Indian equity market.",
    },
    {
      title: "Dual listing and order routing",
      text: "Many Indian companies list their shares on both BSE and NSE, allowing brokers and investors to check liquidity and execute orders on either exchange subject to broker connectivity.",
    },
    {
      title: "Clearing and depository settlement",
      text: "Executing a trade on the exchange order book is followed by clearing and settlement, where clearing corporations and depositories transfer funds and electronic securities between buyer and seller.",
    },
  ],
  terminology: [
    { term: "Stock exchange", definition: "A regulated marketplace where listed securities and derivatives are bought and sold." },
    { term: "Electronic order book", definition: "An automated digital ledger that records and matches buy and sell orders by price and time." },
    { term: "SEBI", definition: "The Securities and Exchange Board of India, the statutory regulator overseeing Indian securities markets." },
    { term: "SENSEX", definition: "The flagship benchmark equity index published by BSE." },
    { term: "Stockbroker", definition: "A SEBI-registered intermediary that routes investor orders to a stock exchange." },
    { term: "Listing", definition: "Admission of a company's securities to trading on a stock exchange after meeting regulatory criteria." },
  ],
  faqs: [
    {
      question: "When was BSE established and who regulates it?",
      answer:
        "BSE traces its origins to 1875 and operates as a regulated stock exchange overseen by the Securities and Exchange Board of India (SEBI).",
    },
    {
      question: "What is BSE's flagship stock market index?",
      answer:
         "BSE publishes SENSEX as its flagship equity benchmark index, representing a selected group of listed companies.",
    },
    {
      question: "Can a company be listed on both BSE and NSE?",
      answer:
        "Yes. Many Indian companies meet the listing criteria of both exchanges and trade simultaneously on BSE and NSE, as explained in [NSE and BSE: India's Two Main Stock Exchanges](/learn/beginner/nse-and-bse-explained/nse-and-bse-compared).",
    },
  ],
  lessons: [
    "beginner/nse-and-bse-explained/nse-and-bse-compared",
    "beginner/understanding-the-stock-market/what-is-the-stock-market",
    "beginner/market-participants/who-are-the-market-participants",
    "beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work",
  ],
  related: [],
  // Development only until reviewed. After you have checked every statement,
  // set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09",
};