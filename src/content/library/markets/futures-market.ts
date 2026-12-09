import type { Market } from "@/content/market-types";

export const futuresMarket: Market = {
  slug: "futures-market",
  description:
    "A map of the futures market: how standardized futures contracts, margin leverage, and daily settlement work, with a worked losing example and risk rules.",
  intro:
    "The futures market is where standardized contracts obligating the purchase or sale of an underlying asset at a predetermined price on a future expiry date are traded on regulated exchanges. This page maps how futures contracts, margin collateral, and daily settlement fit together, and points to lessons for deeper study. It explains market mechanics only and contains no live prices, contract lists, or margin rates.",
  definition:
  "The **futures market** is an exchange-traded derivative segment where buyers and sellers enter standardized **futures contracts** to buy or sell an underlying asset—such as a stock, index, commodity, or currency—at an agreed price on a future date, or settle the price difference under exchange rules. Both parties have binding obligations backed by clearing infrastructure and margin deposits.",
  howItWorks: [
    {
      type: "paragraph",
      text: "A **futures contract** is standardized by the exchange in terms of underlying asset, contract multiplier (**lot size**), and **expiry date**. A **long futures** participant agrees to buy at the entry futures price and gains if the futures price rises, whereas a **short futures** participant agrees to sell at the entry futures price and gains if the futures price falls. Open positions can normally be closed before expiry through an offsetting trade.",
    },
    {
      type: "paragraph",
      text: "Instead of paying the full contract value upfront, both buyer and seller deposit **margin** collateral with their broker and the clearing corporation. Because margin represents a fraction of total notional contract exposure, **leverage** amplifies every rupee move in the underlying relative to the capital put up. At the close of each session, **daily settlement** (mark-to-market) credits gains and debits losses in cash against the daily settlement price.",
    },
    {
      type: "example",
      title: "Hypothetical losing long futures trade on a 100-unit lot",
      scenario:
        "Suppose a trader goes long 1 contract of a hypothetical futures contract with a hypothetical lot of 100 units at ₹300 per unit (notional exposure = 300 × 100 = ₹30,000), depositing an assumed illustrative margin of ₹6,000. Ignore brokerage, taxes, and financing charges.",
      steps: [
        {
          label: "Initial notional exposure compared with margin put up",
          detail:
            "Notional value = 300 × 100 = ₹30,000 against ₹6,000 of margin collateral put up.",
        },
        {
          label: "Daily loss if the futures price falls from ₹300 to ₹285",
          detail:
            "Price change = 285 − 300 = −₹15 per unit. Daily settlement debit = −15 × 100 = −₹1,500, reducing available margin from ₹6,000 to 6,000 − 1,500 = ₹4,500.",
        },
        {
          label: "Severe gap-down losing case exceeding the capital put up",
          detail:
            "Suppose adverse news gaps the futures price open at ₹230 before exit: total loss = (230 − 300) × 100 = −70 × 100 = −₹7,000—exceeding the ₹6,000 margin put up by ₹1,000.",
        },
      ],
      interpretation:
        "Margin leverage multiplies losses as rapidly as gains, and a sharp adverse move or overnight gap can cause a futures trader to lose more than the initial capital put up.",
    },
    {
      type: "paragraph",
      text: "Permitted underlying contracts, lot sizes, initial and maintenance margin rates, expiry schedules, physical versus cash settlement rules, and statutory charges vary by contract and exchange and change over time. Check NSE, BSE, SEBI, or your broker for current contract specifications. For deeper study, read [What Are Futures Contracts?](/resources/articles/what-are-futures-contracts) and [Futures Trading Introduction](/learn/specialisations/futures-trading/futures-trading-introduction).",
    },
    {
      type: "callout",
      tone: "warning",
      title: "High leverage risk: losses can exceed capital put up",
      text: "Futures contracts create binding leveraged obligations where daily mark-to-market debits and sharp price gaps can produce losses exceeding the initial margin deposited. Nothing here suggests trading futures or guarantees returns.",
    },
  ],
  concepts: [
    {
      title: "Standardised contracts",
      text: "Unlike privately negotiated forward agreements, exchange-traded futures follow uniform rules on contract size, tick size, and expiry date so contracts can trade transparently on an open order book.",
    },
    {
      title: "Margin collateral",
      text: "Margin in futures is a performance bond deposited by both buyers and sellers rather than a down payment on ownership, ensuring clearing houses can cover adverse daily price movements.",
    },
    {
      title: "Daily settlement (mark-to-market)",
      text: "At the end of every trading session, profits and losses on open futures positions are settled in cash against the official daily settlement price, requiring traders to top up funds if shortfalls occur.",
    },
    {
      title: "Leverage and gap risk",
      text: "Controlling a large notional contract with a smaller margin deposit magnifies percentage swings in account equity, meaning sudden gaps or volatile sessions can wipe out deposited margin and create additional liability.",
    },
    {
      title: "Hedging versus directional trading",
      text: "Portfolio managers and businesses use futures to offset price risk on existing holdings, whereas directional traders use them to express bullish or bearish views without buying the underlying outright.",
    },
  ],
  terminology: [
    { term: "Futures contract", definition: "A standardized exchange-traded agreement to buy or sell an asset at a fixed price on a specified expiry date." },
    { term: "Long futures", definition: "A futures position that gains when the contract price rises and loses when it falls." },
    { term: "Short futures", definition: "A futures position that gains when the contract price falls and loses when it rises." },
    { term: "Margin", definition: "Collateral deposited by a futures trader to cover potential adverse price moves." },
    { term: "Mark-to-market (MTM)", definition: "Daily cash settlement of unrealized gains and losses on open futures positions." },
    { term: "Leverage", definition: "Using margin collateral to control a larger notional contract exposure than the cash deposited." },
    { term: "Open interest", definition: "The total number of active, unsettled derivative contracts open at a given moment." },
  ],
  faqs: [
    {
      question: "Can I lose more money than the margin I deposited in a futures trade?",
      answer:
        "Yes. Because futures involve binding leveraged obligations across the full notional contract value, sharp adverse moves or overnight gaps can cause losses larger than the initial margin put up.",
    },
    {
      question: "How is a futures contract different from buying shares in the equity market?",
      answer:
        "In the [equity market](/markets/equity-market), you pay full value to own company shares indefinitely, whereas a futures contract is a time-bound leveraged derivative obligation settled through margin and daily mark-to-market.",
    },
    {
      question: "Do I have to hold a futures contract until its expiry date?",
      answer:
        "No. Traders can normally close an open futures position at any time during market hours before expiry by executing an offsetting trade on the exchange.",
    },
  ],
  lessons: [
    "specialisations/futures-trading/futures-trading-introduction",
    "advanced/futures-contracts/futures-contracts-explained",
    "advanced/futures-vs-options/futures-vs-options-explained",
    "beginner/introduction-to-risk/what-is-investment-risk",
  ],
  related: ["equity-market", "commodity-market"],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09",
};