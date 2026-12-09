import type { Market } from "@/content/market-types";

export const currencyMarket: Market = {
  slug: "currency-market",
  description:
    "A map of the currency market: how exchange rates work, what moves them, spot versus currency derivatives, and regulatory and leverage warnings.",
  intro:
    "The currency market is where one national currency is priced and exchanged against another for trade, investment, hedging, or market participation. This page maps how exchange rates work, how spot and derivative segments differ, and where to learn related concepts in depth. It explains market structure only and contains no live exchange rates, permitted pairs, or trading rules.",
  definition:
    "The **currency market** (also called the foreign exchange or forex market) is the market in which currencies are valued against one another through **exchange rates** and traded via spot transactions or currency derivatives. Because every currency transaction compares two currencies simultaneously, prices are always quoted as a pair rather than in isolation.",
  howItWorks: [
    {
      type: "paragraph",
      text: "An **exchange rate** states how many units of one currency are needed to buy one unit of another currency. In a currency quote, the first currency is the **base currency** and the second is the **quote currency**; when the rate rises, the base currency has strengthened relative to the quote currency, and when it falls, the base currency has weakened.",
    },
    {
      type: "paragraph",
      text: "Exchange rates respond continuously to broad macroeconomic forces—including interest-rate differentials between central banks, inflation trends, trade balances, capital flows, and economic growth expectations. Market activity takes place across two main channels: **spot currency markets**, where currencies are exchanged for near-term settlement through authorized banking channels, and **currency derivatives**, where standardized futures and options contracts settle against an underlying exchange rate.",
    },
    {
      type: "table",
      caption: "Comparing spot currency transactions and exchange-traded currency derivatives",
      headers: ["Dimension", "Spot currency market", "Currency derivatives market"],
      rows: [
        ["Purpose", "Direct currency conversion for trade, travel, or authorized settlement", "Hedging exchange-rate exposure or taking directional views"],
        ["Contract structure", "Over-the-counter bank or authorized dealer conversion", "Standardized futures and options contracts on regulated exchanges"],
        ["Capital requirement", "Full value of the currency amount being converted", "Margin deposit for futures or upfront premium for option buyers"],
        ["Regulatory framework", "Governed by foreign-exchange regulations and banking rules", "Governed by securities and foreign-exchange regulators"],
      ],
    },
    {
      type: "paragraph",
      text: "Rules governing permitted currency pairs, participant eligibility, position limits, underlying exposure requirements, lot sizes, margin norms, and trading hours are specific and change over time. Check the **Reserve Bank of India (RBI)** and the **Securities and Exchange Board of India (SEBI)**—as well as your authorized bank or broker—for current published rules before participating.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Unregulated platform warning and derivative leverage risk",
      text: "Be careful with unregulated online apps and offshore platforms offering foreign-exchange trading—always check published guidance from RBI and SEBI on authorized entities and permitted products. In leveraged currency futures and uncovered options, losses can exceed initial margin or capital put up.",
    },
  ],
  concepts: [
    {
      title: "Base and quote currencies",
      text: "Currencies are always quoted in pairs because you simultaneously buy one currency and sell another. The rate expresses the value of one unit of the base currency measured in units of the quote currency.",
    },
    {
      title: "Macroeconomic drivers",
      text: "Interest-rate expectations, inflation differences, current-account balances, and cross-border investment flows influence supply and demand for a currency over short and long horizons.",
    },
    {
      title: "Currency hedging",
      text: "Importers, exporters, and businesses with foreign-currency payables or receivables use currency contracts to lock in conversion rates and protect profit margins against adverse currency swings.",
    },
    {
      title: "Spot versus derivatives",
      text: "Spot transactions involve actual currency exchange through authorized banking channels, whereas exchange-traded currency futures and options derive their payoff from exchange-rate changes without requiring full principal upfront.",
    },
    {
      title: "Regulatory compliance and authorized channels",
      text: "In India, foreign-exchange transactions and exchange-traded currency derivatives are subject to specific rules issued by RBI and SEBI, and participating through unauthorized online platforms carries severe legal and counterparty risks.",
    },
  ],
  terminology: [
    { term: "Exchange rate", definition: "The price of one currency expressed in terms of another currency." },
    { term: "Base currency", definition: "The first currency listed in a currency pair, representing one unit being priced." },
    { term: "Quote currency", definition: "The second currency listed in a currency pair, showing how much is needed to buy one unit of the base currency." },
    { term: "Appreciation", definition: "An increase in the value of one currency relative to another currency." },
    { term: "Depreciation", definition: "A decrease in the value of one currency relative to another currency." },
    { term: "Currency derivative", definition: "A futures or options contract whose value depends on an underlying exchange rate." },
  ],
  faqs: [
    {
      question: "Why are currencies always quoted in pairs?",
      answer:
        "A currency has value only in comparison to another currency or asset, so every quote shows how many units of the quote currency equal one unit of the base currency.",
    },
    {
      question: "Where should I check which currency pairs and platforms are permitted in India?",
      answer:
        "Rules on permitted currency pairs, participant eligibility, and authorized intermediaries are specific and change over time; check the Reserve Bank of India (RBI) and the Securities and Exchange Board of India (SEBI) directly for current published guidance.",
    },
    {
      question: "Can losses in currency derivatives exceed the money put up?",
      answer:
        "Yes. Currency futures traders and uncovered option sellers use leverage where sharp exchange-rate moves can cause losses larger than initial margin or collected premium, whereas a standalone long option buyer risks up to the upfront premium paid.",
    },
  ],
  lessons: [
    "specialisations/futures-trading/futures-trading-introduction",
    "specialisations/options-trading/options-trading-introduction",
    "beginner/introduction-to-risk/what-is-investment-risk",
    "beginner/market-participants/who-are-the-market-participants",
  ],
  related: ["commodity-market"],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09",
};