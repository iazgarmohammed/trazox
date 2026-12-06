import type { Lesson } from "@/content/types";

export const expiryDatesExplained: Lesson = {
  slug: "expiry-dates-explained",
  title: "Expiry Dates Explained",
  description:
    "Learn what derivative expiry dates are, how near, next, and far contracts differ, and how expiry affects time value and leveraged losses.",
  intro:
    "Unlike equity shares that can be held indefinitely, futures and options contracts have a fixed lifespan ending on an expiry date. Understanding how contract cycles work, how remaining time affects option pricing, and what happens at settlement is essential before trading derivatives. This lesson covers expiry mechanics, payoff maths, leverage risk, and common pitfalls.",
  level: "advanced",
  module: "expiry-dates",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define an expiry date and distinguish between near-month, next-month, and far-month derivative contracts.",
    "Calculate days to expiry, time value, and expiry payoffs per unit and per hypothetical lot.",
    "Explain who can lose more than the premium or initial margin in leveraged futures and options positions.",
    "Evaluate scenarios where holding a contract into expiry leads to total premium loss or adverse settlement.",
  ],
  sections: [
    {
      heading: "What an expiry date is",
      blocks: [
        {
          type: "paragraph",
          text: "An **expiry date** is the final scheduled trading day on which a futures or options contract remains active before it expires or undergoes final settlement. Once the expiry date passes, the contract ceases to trade and any remaining rights or obligations are settled according to exchange rules.",
        },
        {
          type: "paragraph",
          text: "Exchanges typically list multiple expiration cycles at the same time so market participants can choose shorter or longer horizons. Depending on the underlying contract, listings may include weekly cycles as well as monthly cycles commonly grouped into three active months:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Near-month contract:** The contract expiring in the current calendar cycle, usually carrying the highest trading volume and tightest bid-ask spreads.",
            "**Next-month contract:** The contract expiring in the cycle immediately following the near month.",
            "**Far-month contract:** The contract expiring two cycles ahead of the near month, typically used by participants seeking a longer horizon.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Expiry weekdays and schedules change",
          text: "Specific expiry weekdays, holiday adjustments, available weekly or monthly series, lot sizes, and margin requirements vary by contract and are periodically revised by exchanges and regulators. Always verify current expiry calendars and contract specifications with NSE, BSE, SEBI, or your broker.",
        },
      ],
    },
    {
      heading: "How expiry dates affect pricing and leverage",
      blocks: [
        {
          type: "paragraph",
          text: "For options, the distance to the expiry date directly shapes the **extrinsic value** (time value) embedded in the option premium. Longer-dated contracts give the underlying asset more time to move, so they generally cost more upfront than shorter-dated contracts at the same strike price, holding other factors equal. As the expiry date approaches, extrinsic value decays toward zero.",
        },
        {
          type: "paragraph",
          text: "For futures contracts, the price converges toward the underlying spot price as the expiry date arrives, because any carrying cost or financing difference shrinks to zero at settlement.",
        },
        {
          type: "paragraph",
          text: "Derivatives are leveraged instruments because a modest upfront outlay controls a much larger contract value. Who can lose more than the premium or margin? An option buyer can lose at most the **premium** paid upfront. In contrast, both futures traders and uncovered option sellers post **margin** and can lose far more than their initial margin—or the premium received—if the market moves sharply against them and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper limit, while a long futures buyer can lose up to the full contract value if the price falls toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Choosing a shorter or longer expiry date changes cost and sensitivity, not the certainty of profit. Nothing in this lesson is a recommendation to buy, sell, or roll over any derivative contract.",
        },
      ],
    },
    {
      heading: "Expiry valuation formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Before expiry, an option's market premium consists of intrinsic value plus extrinsic value. At the moment of expiry, extrinsic value is zero, so the contract's settlement value equals its intrinsic value.",
        },
        {
          type: "formula",
          name: "Extrinsic value before expiry",
          expression: "Extrinsic value = Option premium − Intrinsic value",
          variables: [
            { symbol: "Option premium", meaning: "Current market price of the option per unit, in rupees" },
            { symbol: "Intrinsic value", meaning: "max(0, S − K) for a call or max(0, K − S) for a put, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Long call net profit at expiry",
          expression: "Net profit = max(0, S_T − K) − P",
          variables: [
            { symbol: "S_T", meaning: "Underlying settlement price at expiry, in rupees" },
            { symbol: "K", meaning: "Strike price of the call option, in rupees" },
            { symbol: "P", meaning: "Premium paid per unit to buy the call, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Comparing near-expiry and next-expiry calls on hypothetical Aravalli Steel Ltd",
          scenario:
            "Hypothetical Aravalli Steel Ltd trades at ₹600. Assume a hypothetical lot of 100 units. A trader compares buying 1 lot of a ₹620 near-expiry call priced at ₹8 per unit versus 1 lot of a ₹620 next-expiry call priced at ₹21 per unit. Ignore brokerage, taxes, and other charges.",
          steps: [
            {
              label: "Calculate initial intrinsic and extrinsic value",
              detail:
                "Because ₹600 is below the ₹620 strike, intrinsic value = max(0, ₹600 − ₹620) = ₹0 for both options. Thus, 100% of the ₹8 near-expiry premium and 100% of the ₹21 next-expiry premium is extrinsic value.",
            },
            {
              label: "Compare upfront cost per lot (100 units) and breakevens",
              detail:
                "Near-expiry outlay = ₹8 × 100 = ₹800; breakeven = ₹620 + ₹8 = ₹628. Next-expiry outlay = ₹21 × 100 = ₹2,100; breakeven = ₹620 + ₹21 = ₹641.",
            },
            {
              label: "Loss scenario at near expiry (S_T = ₹615)",
              detail:
                "At the near expiry date, Aravalli Steel closes at ₹615. The near-expiry ₹620 call has intrinsic value max(0, ₹615 − ₹620) = ₹0 and expires worthless, producing a net loss of −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
            {
              label: "Follow-on scenario if share rises to ₹650 before next expiry",
              detail:
                "Suppose the share later rises to ₹650 at the next expiry date. The next-expiry ₹620 call now has intrinsic value ₹650 − ₹620 = ₹30 per unit. Net profit = ₹30 − ₹21 = ₹9 per unit, or ₹9 × 100 = ₹900 per lot. However, if the share instead fell to ₹580 at next expiry, the next-expiry call would expire worthless for a larger loss of −₹21 × 100 = −₹2,100 per lot.",
            },
          ],
          interpretation:
            "The near-expiry call was cheaper (₹800 vs ₹2,100) and had a lower breakeven (₹628 vs ₹641), but ran out of time at ₹615 and lost 100% of its cost. The next-expiry call bought extra time to reach ₹650, yet risked ₹2,100—more than double the near-expiry outlay—if the share failed to rise.",
        },
      ],
    },
    {
      heading: "Managing positions around expiry dates",
      blocks: [
        {
          type: "paragraph",
          text: "Traders do not always hold contracts until expiration. Many close positions before the expiry date or **roll over**—closing the expiring contract and opening a new one in a later expiry cycle—when they want to maintain exposure without entering final settlement.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Liquidity shifts:** Trading volume often migrates from the near-month contract to the next-month contract during the final days before expiry.",
            "**Settlement obligations:** Holding certain contracts into expiry can trigger cash settlement or physical delivery obligations depending on exchange rules and contract type.",
            "**Weekend and holiday gaps:** Because calendar days pass even when markets are closed, time decay and gap risk continue over non-trading days.",
          ],
        },
        {
          type: "table",
          caption: "Comparison of shorter-dated versus longer-dated options (other inputs equal)",
          headers: ["Feature", "Shorter-dated (near expiry)", "Longer-dated (next or far expiry)"],
          rows: [
            ["Upfront premium", "Lower", "Higher due to greater extrinsic value"],
            ["Breakeven distance", "Closer to strike price", "Farther from strike price"],
            ["Time decay pace", "Faster near expiration", "Slower initially, accelerates later"],
            ["Maximum buyer loss", "Smaller rupee outlay, higher chance of full loss", "Larger rupee outlay if thesis fails"],
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Expiry date",
      definition:
        "The final scheduled date on which a futures or options contract can be traded before expiration and final settlement.",
    },
    {
      term: "Near-month contract",
      definition:
        "The derivative contract expiring in the nearest upcoming monthly cycle.",
    },
    {
      term: "Next-month contract",
      definition:
        "The derivative contract expiring in the monthly cycle immediately following the near-month contract.",
    },
    {
      term: "Far-month contract",
      definition:
        "The derivative contract expiring two cycles after the near-month contract.",
    },
    {
      term: "Rollover",
      definition:
        "Closing a position in an expiring contract and simultaneously opening a comparable position in a later expiry contract.",
    },
    {
      term: "Extrinsic value",
      definition:
        "The portion of an option's premium above its intrinsic value, reflecting remaining time to expiry and expected volatility.",
    },
  ],
  commonMistakes: [
    "Buying cheap near-expiry options without realising how quickly extrinsic value vanishes if the move arrives even a few days late.",
    "Assuming expiry weekdays or settlement rules never change instead of checking current NSE, BSE, or SEBI notices.",
    "Leaving an expiring position unmonitored into final settlement without checking whether it settles in cash or physical delivery.",
    "Overlooking that uncovered option sellers and futures traders can lose more than initial margin during sharp price gaps.",
  ],
  keyTakeaways: [
    "Every futures and options contract has a fixed expiry date, with active series across near, next, and far cycles.",
    "Extrinsic value shrinks as expiry approaches and reaches zero at expiration, leaving only intrinsic value.",
    "Shorter-dated options cost less upfront but give less time for the underlying to pass breakeven; longer-dated options buy time at a higher upfront risk.",
    "Option buyers risk up to the premium paid, while uncovered sellers and futures participants face losses beyond initial margin on sharp adverse moves.",
  ],
  quiz: [
    {
      question:
        "What is the near-month contract in exchange-traded derivatives?",
      options: [
        "A contract that never expires",
        "The contract expiring in the nearest upcoming monthly cycle",
        "The contract expiring two cycles after the current month",
        "An option that can only be traded after market hours",
      ],
      correctIndex: 1,
      explanation:
        "The near-month contract is the series closest to expiration in the current monthly cycle.",
    },
    {
      question:
        "A call option with a strike price of ₹500 trades at a premium of ₹19 when the underlying share is at ₹506. What is the option's extrinsic value per unit?",
      options: ["₹6", "₹13", "₹19", "₹25"],
      correctIndex: 1,
      explanation:
        "Intrinsic value is ₹506 − ₹500 = ₹6. Extrinsic value is premium minus intrinsic value: ₹19 − ₹6 = ₹13 per unit.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a ₹400 call at ₹10 per unit. If the underlying closes at ₹404 on the expiry date, what is the net profit or loss per lot before charges?",
      options: ["+₹400", "−₹600", "−₹1,000", "+₹600"],
      correctIndex: 1,
      explanation:
        "Payoff at expiry is ₹404 − ₹400 = ₹4 per unit. Net loss is ₹4 − ₹10 = −₹6 per unit, or −₹600 per lot. +₹400 ignores the premium paid.",
    },
    {
      question:
        "What does rolling over a derivative position mean?",
      options: [
        "Converting an option into equity shares for free",
        "Closing an expiring contract and opening a similar position in a later expiry cycle",
        "Extending the expiry date of the exact same contract by one month",
        "Avoiding margin requirements on short options",
      ],
      correctIndex: 1,
      explanation:
        "Because an existing contract's expiry date cannot be changed, rolling over involves closing the expiring contract and opening one in a later cycle.",
    },
    {
      question:
        "Compared to a shorter-dated option at the same strike price, a longer-dated option typically has which characteristic, holding other inputs equal?",
      options: [
  "Lower upfront premium and closer breakeven",
  "Higher upfront premium due to greater extrinsic value",
  "Zero extrinsic value until the final week",
  "The premium is unaffected by time to expiry",
],
      correctIndex: 1,
      explanation:
        "More time to expiry adds extrinsic value, resulting in a higher upfront premium and a wider breakeven distance.",
    },
    {
      question:
        "Which participant can lose more than the initial margin deposited if the underlying price moves sharply against the position?",
      options: [
        "A long call buyer who paid the full premium upfront",
        "A long put buyer who paid the full premium upfront",
        "An uncovered option seller or futures trader",
        "An investor holding no derivative positions",
      ],
      correctIndex: 2,
      explanation:
        "Futures traders and uncovered option sellers hold leveraged obligations where sharp adverse moves can cause losses exceeding initial margin.",
    },
  ],
  faqs: [
    {
      question: "Why do exchanges list weekly as well as monthly expiry dates?",
      answer:
        "Shorter weekly cycles let market participants hedge or express views over specific short windows with lower upfront option premiums, while monthly cycles serve longer horizons. Available cycles depend on exchange rules and can change over time.",
    },
    {
      question: "What happens if I do nothing and hold a long option through its expiry date?",
      answer:
        "If the option finishes out of the money with zero intrinsic value, it expires worthless and you lose the premium paid. If it finishes in the money, final settlement follows the exchange's cash or physical settlement rules for that contract—check your broker's expiry policies beforehand.",
    },
  ],
  related: [],
};