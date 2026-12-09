import type { Market } from "@/content/market-types";

export const optionsMarket: Market = {
  slug: "options-market",
  description:
    "A map of the options market: how call and put options, premiums, and asymmetric buyer versus seller risks work, with a worked example and lesson links.",
  intro:
    "The options market is where standardized derivative contracts granting the right, without the obligation, to buy or sell an underlying asset at a fixed strike price are traded. This page maps how calls, puts, premiums, and buyer versus seller risk profiles fit together, and points to lessons for deeper study. It explains market structure only and contains no live prices, strike intervals, or margin rates.",
  definition:
    "The **options market** is an exchange-traded derivative segment in which buyers pay an upfront **premium** for the right—without the obligation—to buy or sell an underlying stock, index, commodity, or currency at a predetermined **strike price** on or before a specified **expiry date**. Unlike futures, options create asymmetric rights for buyers and conditional obligations for sellers.",
  howItWorks: [
    {
      type: "paragraph",
      text: "Every option contract is built around two contract types: a **call option**, which gives the buyer the right to buy the underlying asset at the strike price, and a **put option**, which gives the buyer the right to sell the underlying asset at the strike price. Each contract also has two participants: the **option buyer** (holder), who pays the upfront **option premium** for that right, and the **option seller** (writer), who receives the premium and accepts the obligation to settle or fulfill the contract if exercised.",
    },
    {
      type: "paragraph",
      text: "Because the buyer holds a choice rather than a binding obligation, an option buyer's maximum possible loss is strictly capped at 100% of the premium paid upfront. By contrast, an uncovered option seller's potential gain is capped at the premium collected, while adverse price swings can produce losses far larger than the premium received or initial margin deposited. Most exchange-traded option positions are closed before expiry through an offsetting market trade rather than held to exercise.",
    },
    {
      type: "example",
      title: "Comparing maximum loss for a call buyer versus an uncovered call seller",
      scenario:
        "Suppose a hypothetical share trades at ₹300, and assume a hypothetical lot of 100 units. A ₹300 call option trades at a premium of ₹10 per unit (10 × 100 = ₹1,000 upfront premium). Ignore brokerage, taxes, and margin rules.",
      steps: [
        {
          label: "Maximum loss for the call buyer if the share closes at or below ₹300 at expiry",
          detail:
            "If the share closes at ₹285 at expiry, call payoff = max(0, 285 − 300) = ₹0. Buyer net P&L = (0 − 10) × 100 = −₹1,000—losing 100% of the ₹1,000 premium paid, which is the worst possible loss even if the share falls further.",
        },
        {
          label: "Favourable case for the call buyer if the share closes at ₹320 at expiry",
          detail:
            "Call payoff = max(0, 320 − 300) = ₹20 per unit. Buyer net P&L = (20 − 10) × 100 = 10 × 100 = +₹1,000.",
        },
        {
          label: "Heavy-loss case for an uncovered call seller if the share surges to ₹350 at expiry",
          detail:
            "Call payoff = max(0, 350 − 300) = ₹50 per unit. The uncovered seller who collected ₹10 per unit loses (10 − 50) × 100 = −40 × 100 = −₹4,000—four times the ₹1,000 premium collected.",
        },
      ],
      interpretation:
        "A standalone option buyer can lose at most the upfront premium paid (₹1,000 here), whereas an uncovered option seller faces leveraged obligations where losses can exceed the premium collected or initial margin put up.",
    },
    {
      type: "paragraph",
      text: "Strike intervals, lot sizes, initial and exposure margin rules, expiry calendars, physical versus cash settlement rules, and statutory charges vary across contracts and exchanges and change over time. Check NSE, BSE, SEBI, or your broker for current contract specifications. For deeper study, read [What Are Call and Put Options?](/resources/articles/what-are-call-and-put-options) and [Options Trading Introduction](/learn/specialisations/options-trading/options-trading-introduction).",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Derivative risk: total premium loss or losses exceeding margin",
      text: "Options are leveraged derivatives. Standalone option buyers can lose 100% of the premium paid, while uncovered option sellers can suffer losses far exceeding the premium collected or initial margin deposited. Nothing here guarantees returns.",
    },
  ],
  concepts: [
    {
      title: "Call and put options",
      text: "A call option grants the right to buy at a fixed strike price, whereas a put option grants the right to sell at a fixed strike price. Neither contract obligates the buyer to exercise if doing so is unfavourable.",
    },
    {
      title: "Option premium",
      text: "The premium is the upfront price paid by the option buyer to the option seller. It combines intrinsic value (if the strike is already favourable) and time value reflecting remaining time to expiry and implied volatility.",
    },
    {
      title: "Asymmetric buyer and seller risk",
      text: "Option buyers have capped downside equal to the premium paid and leveraged upside when price moves strongly past the strike, whereas uncovered sellers collect limited premium in exchange for bearing large downside obligations.",
    },
    {
      title: "Time decay and implied volatility",
      text: "Unlike shares in the [equity market](/markets/equity-market), options expire on a fixed date, so time value erodes as expiry nears and option prices fluctuate with shifts in market-implied volatility.",
    },
    {
      title: "Option chains and open interest",
      text: "Exchanges display available call and put strikes side by side in an option chain alongside trading volume and open interest, helping participants inspect liquidity and positioning across strikes.",
    },
  ],
  terminology: [
    { term: "Call option", definition: "An option contract giving the buyer the right, without obligation, to buy an underlying asset at the strike price." },
    { term: "Put option", definition: "An option contract giving the buyer the right, without obligation, to sell an underlying asset at the strike price." },
    { term: "Option premium", definition: "The upfront price paid by the option buyer to the option seller for the contract's rights." },
    { term: "Strike price", definition: "The fixed price at which an option contract allows the underlying asset to be bought or sold." },
    { term: "Expiry date", definition: "The final date on which an option contract remains valid before expiration or settlement." },
    { term: "Option writer", definition: "The seller of an option contract who receives the premium and takes on the conditional obligation." },
    { term: "Intrinsic value", definition: "The immediate payoff value an option would hold if settled at the current underlying price." },
  ],
  faqs: [
    {
      question: "What is the difference between a call option and a put option?",
      answer:
        "A call option gives the buyer the right to buy the underlying asset at the strike price, whereas a put option gives the buyer the right to sell the underlying asset at the strike price.",
    },
    {
      question: "Why do option buyers and option sellers face different risks?",
      answer:
        "A standalone option buyer's maximum loss is limited to the premium paid, whereas an uncovered option seller's gain is capped at the premium collected while losses on sharp market moves can be far larger than the premium or initial margin.",
    },
    {
      question: "How is the options market different from the futures market?",
      answer:
        "In the [Futures Market](/markets/futures-market), both buyer and seller are obligated to fulfill or settle the contract, whereas in the options market the buyer pays a premium for a right without obligation.",
    },
  ],
  lessons: [
    "specialisations/options-trading/options-trading-introduction",
    "advanced/call-options/call-options-explained",
    "advanced/put-options/put-options-explained",
    "advanced/futures-vs-options/futures-vs-options-explained",
  ],
  related: ["futures-market", "equity-market", "nifty-50"],
  // Development only until reviewed. After you have checked every statement,
  // set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09",
};