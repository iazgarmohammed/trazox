import type { Market } from "@/content/market-types";

export const bankNiftyMarket: Market = {
  slug: "bank-nifty",
  description:
    "A map of BANK NIFTY: how this NSE banking-sector index works, how it compares with broad indices, and where to learn index and derivative mechanics.",
  intro:
    "BANK NIFTY is a sector-focused equity index that tracks banking-sector companies listed on the National Stock Exchange of India (NSE). This page maps how it fits into the Indian market, the ideas you will meet when following it, and where to study each concept in depth. It explains structure only and contains no live index levels, weights, or contract specifications.",
  definition:
    "**BANK NIFTY** (officially Nifty Bank) is a benchmark stock market index published by NSE Indices that tracks banking-sector companies listed on **NSE**. Because it focuses exclusively on eligible listed banks rather than multiple industries, it reflects how the banking sector is valued as a group.",
  howItWorks: [
    {
      type: "paragraph",
      text: "An **index** is a statistical measure computed from the prices of a selected basket of listed shares. **BANK NIFTY** groups eligible banking-sector companies listed on **NSE** so market participants can track banking-sector performance through a single benchmark rather than watching every bank share separately.",
    },
    {
      type: "paragraph",
      text: "You cannot buy or sell an index number directly in the cash equity market. Instead, participants gain exposure to BANK NIFTY through passive index funds or exchange-traded funds (ETFs) that replicate the basket, or through exchange-traded index futures and options linked to the index level.",
    },
    {
      type: "table",
      caption: "Comparing BANK NIFTY with a broad equity benchmark",
      headers: ["Dimension", "BANK NIFTY", "Broad equity index (such as NIFTY 50)"],
      rows: [
        ["Sector coverage", "Banking-sector companies listed on NSE", "Companies spread across multiple economic sectors"],
        ["Primary catalysts", "Interest-rate expectations, credit growth, banking regulations", "Broad corporate earnings, macro trends, multi-sector flows"],
        ["Concentration risk", "Higher single-sector sensitivity", "Diversified across several industries"],
        ["Ways to participate", "Index funds, ETFs, and index futures or options", "Index funds, ETFs, and index futures or options"],
      ],
    },
    {
      type: "paragraph",
      text: "Index eligibility rules, constituent lists, periodic rebalancing schedules, derivative lot sizes, margin requirements, expiry schedules, and transaction charges vary and change over time. Check NSE, SEBI, or your broker for current methodology and contract specifications.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Sector concentration and derivative leverage risk",
      text: "Because BANK NIFTY tracks banking-sector companies listed on NSE, single-sector news can cause sharp swings. When accessed via leveraged futures or options, losses can exceed initial margin or collected premium, and nothing here guarantees returns.",
    },
  ],
  concepts: [
    {
      title: "Sector concentration",
      text: "Unlike a broad market benchmark spanning many industries, BANK NIFTY tracks banking-sector companies listed on NSE. Sector-wide developments such as policy rate shifts, liquidity conditions, or credit-quality updates can move many constituents in the same direction at once.",
    },
    {
      title: "Index funds and ETFs",
      text: "Because an index is a mathematical calculation rather than a company share, long-term investors use index funds or exchange-traded funds designed to mirror the basket's holdings, subject to tracking error and fund expenses.",
    },
    {
      title: "Index futures",
      text: "Index futures are standardized contracts that obligate buyers and sellers to settle the difference in index value at expiry. They use margin leverage, meaning losses can exceed the initial capital put up, as [Futures Trading Introduction](/learn/specialisations/futures-trading/futures-trading-introduction) explains.",
    },
    {
      title: "Index options",
      text: "Index call and put options give buyers the right without obligation to settle against a strike price at expiry in exchange for an upfront premium. Uncovered sellers face leveraged risk, which [Options Trading Introduction](/learn/specialisations/options-trading/options-trading-introduction) covers in depth.",
    },
    {
      title: "Periodic index reviews",
      text: "Index providers review constituent baskets periodically against published liquidity and eligibility rules, so companies can be added or removed over time rather than staying fixed permanently.",
    },
  ],
  terminology: [
    { term: "Sector index", definition: "An equity index that tracks listed companies operating within a single industry sector." },
    { term: "Constituent", definition: "An individual listed company included in an index basket." },
    { term: "Rebalancing", definition: "Periodic updating of index constituents and weights under published methodology rules." },
    { term: "Index ETF", definition: "An exchange-traded fund designed to track the performance of a specific market index." },
    { term: "Tracking error", definition: "The difference between an index fund's return and the return of the benchmark index it follows." },
    { term: "Index derivative", definition: "A futures or options contract whose payoff is derived from the level of an underlying index." },
  ],
  faqs: [
    {
      question: "What does BANK NIFTY track?",
      answer:
        "BANK NIFTY tracks banking-sector companies listed on the National Stock Exchange of India (NSE), providing a single benchmark for listed banking stocks.",
    },
    {
      question: "Can I buy BANK NIFTY directly like an individual share?",
      answer:
        "No. An index is a benchmark calculation rather than a single company stock; market participants gain exposure through index funds, ETFs, or index derivatives.",
    },
    {
      question: "How is BANK NIFTY different from NIFTY 50?",
      answer:
        "To understand the wider Indian market structure, explore the NIFTY 50 and NSE and BSE learning modules.",
    },
  ],
  lessons: [
    "beginner/understanding-nifty-50-and-sensex/how-nifty-50-and-sensex-work",
    "beginner/nse-and-bse-explained/nse-and-bse-compared",
    "specialisations/futures-trading/futures-trading-introduction",
    "specialisations/options-trading/options-trading-introduction",
  ],
  related: [],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09",
};