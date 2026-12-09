import type { Article } from "@/content/article-types";

export const whatAreCallAndPutOptionsArticle: Article = {
  slug: "what-are-call-and-put-options",
  title: "What Are Call and Put Options?",
  description:
    "Learn what call and put options are, how buyers and sellers differ, see worked payoff examples, and understand derivative loss risks.",
  category: "derivatives",
  tags: ["call options", "put options", "options", "derivatives", "strike price"],
  featured: false,
  intro:
    "A call option gives the buyer the right, without the obligation, to buy an underlying asset at a fixed strike price on or before expiry, whereas a put option gives the buyer the right, without the obligation, to sell it at a fixed strike price. Both contracts require an upfront premium and carry significant risk, with neither guaranteeing profit.",
  sections: [
    {
      heading: "How call options and put options work",
      blocks: [
        {
          type: "paragraph",
          text: "An **option** is a standardized derivative contract built around an underlying stock or index, a fixed **strike price**, a specific **expiry date**, and an upfront price called the **option premium**. Every option has two sides: the **buyer** (holder), who pays the premium for a right, and the **seller** (writer), who receives the premium and accepts a conditional obligation.",
        },
        {
          type: "paragraph",
          text: "A **call option** grants the right to buy the underlying at the strike price, which generally gains value if the underlying rises above the strike. A **put option** grants the right to sell the underlying at the strike price, which generally gains value if the underlying falls below the strike. In Indian equity and index derivatives, exchange-traded options follow European-style exercise—meaning exercise occurs only at expiry—though open positions can normally be closed in the market before expiry.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract specifications and exchange rules vary",
          text: "Lot sizes, strike intervals, margin requirements, expiry schedules, physical versus cash settlement rules, and statutory charges vary across contracts, brokers, and exchanges and change over time. Check NSE, BSE, SEBI, or your broker for current rules.",
        },
      ],
    },
    {
      heading: "Comparing call buyers, call sellers, put buyers, and put sellers",
      blocks: [
        {
          type: "paragraph",
          text: "The risk profile of an option trade depends heavily on whether you buy or sell the contract. A standalone **option buyer** pays the full premium upfront, and the maximum loss on that position is limited to the premium paid. An **uncovered option seller** receives the premium but accepts obligations that can result in substantially larger losses if the market moves sharply against the position.",
        },
        {
          type: "table",
          caption: "Comparing the four basic option positions",
          headers: ["Position", "Contract right or obligation", "Maximum gain", "Maximum loss"],
          rows: [
            ["Long Call (buyer)", "Right to buy at strike price", "Substantial if underlying rises strongly", "Capped at 100% of premium paid upfront"],
            ["Short Call (uncovered seller)", "Obligation to deliver or settle if exercised", "Capped at premium collected", "Theoretically unlimited if underlying rises without limit"],
            ["Long Put (buyer)", "Right to sell at strike price", "Substantial if underlying falls toward zero", "Capped at 100% of premium paid upfront"],
            ["Short Put (uncovered seller)", "Obligation to buy or settle if exercised", "Capped at premium collected", "Up to (strike price − premium) × lot size if price drops to zero"],
          ],
        },
        {
          type: "paragraph",
          text: "To see how option pricing and sensitivity work in more detail, read [Options Trading Introduction](/learn/specialisations/options-trading/options-trading-introduction), [How Option Greeks Work](/resources/articles/how-option-greeks-work), and [How to Read an Option Chain](/resources/articles/how-to-read-an-option-chain).",
        },
      ],
    },
    {
      heading: "Worked example: expiry payoffs and losses on a call and a put",
      blocks: [
        {
          type: "formula",
          name: "Expiry payoffs for call and put options",
          expression: "Call payoff = max(0, S_T − K);  Put payoff = max(0, K − S_T)",
          variables: [
            { symbol: "S_T", meaning: "Underlying settlement price per unit at expiry, in rupees" },
            { symbol: "K", meaning: "Option strike price per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Comparing a ₹300 call and a ₹300 put on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose hypothetical Cauvery Power Ltd trades at ₹300, and assume a hypothetical lot of 100 units. A ₹300 call trades at ₹10 per unit (10 × 100 = ₹1,000 per lot) and a ₹300 put trades at ₹9 per unit (9 × 100 = ₹900 per lot). Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Long call losing case if underlying closes at ₹292 at expiry",
              detail:
                "Call payoff = max(0, 292 − 300) = ₹0. Buyer net P&L = (0 − 10) × 100 = −₹1,000, losing 100% of the ₹1,000 premium paid.",
            },
            {
              label: "Long call favourable case if underlying closes at ₹322 at expiry",
              detail:
                "Call payoff = max(0, 322 − 300) = ₹22 per unit. Buyer net P&L = (22 − 10) × 100 = 12 × 100 = +₹1,200.",
            },
            {
              label: "Long put favourable case if underlying closes at ₹280 at expiry",
              detail:
                "Put payoff = max(0, 300 − 280) = ₹20 per unit. Buyer net P&L = (20 − 9) × 100 = 11 × 100 = +₹1,100.",
            },
            {
              label: "Uncovered short call heavy-loss case if underlying surges to ₹345 at expiry",
              detail:
                "Call payoff = max(0, 345 − 300) = ₹45 per unit. An uncovered call seller who collected ₹10 per unit loses (10 − 45) × 100 = −35 × 100 = −₹3,500—more than three times the ₹1,000 premium collected.",
            },
          ],
          interpretation:
            "A standalone option buyer can lose 100% of the upfront premium paid when price finishes on the wrong side of the strike, whereas an uncovered option seller can lose far more than the premium collected or initial margin posted.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about call and put options",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Buying a call always makes money if the stock goes up.** If the stock rises slightly but finishes at or below the strike—or rises by less than the premium paid—a long call still ends in a net loss.",
            "**Put options are only for bearish speculation.** Investors also buy puts to hedge existing shareholdings against steep drops, though hedging carries premium costs and can still leave net losses.",
            "**Selling options is steady, low-risk income.** Uncovered option sellers and futures traders can suffer losses far exceeding the premium collected or initial margin during sharp price gaps.",
            "**Option time value lasts until the final minute.** Time value erodes continuously toward expiry and reaches zero at expiration.",
          ],
        },
      ],
    },
    {
      heading: "Limits and risks of options trading",
      blocks: [
        {
          type: "paragraph",
          text: "Options combine directional movement, time decay, and implied volatility changes in one contract. Even when a trader anticipates direction correctly, falling implied volatility, slow price movement, wide bid-ask spreads, or transaction costs can erode value quickly.",
        },
        {
          type: "paragraph",
          text: "For deeper study, see [Call Options Explained](/learn/advanced/call-options/call-options-explained) and [Put Options Explained](/learn/advanced/put-options/put-options-explained).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Educational information only",
          text: "Options are leveraged derivatives that can result in losing 100% of paid premium or losses exceeding initial margin for uncovered writers. Nothing here is a recommendation to buy or sell; consult a SEBI-registered investment adviser for personal guidance.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "A call option grants the right to buy at a fixed strike price, while a put option grants the right to sell at a fixed strike price.",
    "Standalone option buyers pay an upfront premium that caps their maximum loss at 100% of that premium.",
    "Uncovered option sellers and futures traders hold obligations where losses can exceed the premium collected or initial margin put up.",
    "Verify current lot sizes, margin rules, settlement rules, and charges with NSE, BSE, SEBI, or your broker.",
  ],
  faqs: [
    {
      question: "Who can lose more than the premium or initial margin in options trading?",
      answer:
        "A standalone long call or long put buyer can lose at most the upfront premium paid, whereas uncovered option sellers and futures traders can lose more than the premium collected or initial margin deposited on sharp adverse moves.",
    },
    {
      question: "Do I have to exercise an option to close my trade?",
      answer:
        "No. Most exchange-traded option positions are closed before expiry through an offsetting trade in the market rather than waiting for expiry exercise.",
    },
    {
      question: "Why can a long call lose money even when the underlying price rises?",
      answer:
        "If the underlying finishes below the strike price, or finishes above the strike by less than the premium paid per unit, the expiry payoff does not cover the upfront cost.",
    },
  ],
  related: [
  "how-to-read-an-option-chain",
  "how-option-greeks-work",
],
  lessons: [
    "advanced/call-options/call-options-explained",
    "advanced/put-options/put-options-explained",
    "specialisations/options-trading/options-trading-introduction",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};