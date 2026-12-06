import type { Lesson } from "@/content/types";

export const strikePriceExplained: Lesson = {
  slug: "strike-price-explained",
  title: "Strike Price Explained",
  description:
    "Learn how strike price sets exercise levels, moneyness, and breakevens, calculate payoffs per unit and per lot, and see loss risks.",
  intro:
    "The strike price (or exercise price) is the fixed price per unit at which an option buyer can buy (call) or sell (put) the underlying asset under the contract terms, and against which sellers face obligations. Choosing a strike price shapes intrinsic value, breakeven distance, and exposure to loss. This lesson covers strike price mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "strike-price",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define strike price and explain how it determines intrinsic value and moneyness for call and put options.",
    "Calculate intrinsic value, breakeven price, and net profit or loss per unit and per hypothetical lot across strike choices.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where buying or writing an option at a given strike price loses money.",
  ],
  sections: [
    {
      heading: "What strike price does in an option contract",
      blocks: [
        {
          type: "paragraph",
          text: "The **strike price** (also called the **exercise price**) is the contracted price per unit at which the **underlying asset** can be bought under a **call option** or sold under a **put option** on or before the **expiry date**, subject to contract rules. Unlike the market price of the underlying asset—which fluctuates continuously—the strike price on a given contract is fixed.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Call strike relative to spot:** A call is in-the-money (ITM) when spot is above the strike, at-the-money (ATM) near spot, and out-of-the-money (OTM) when spot is below the strike.",
            "**Put strike relative to spot:** A put is in-the-money (ITM) when spot is below the strike, at-the-money (ATM) near spot, and out-of-the-money (OTM) when spot is above the strike.",
            "**Breakeven anchor:** Strike price anchors expiry breakeven alongside the option **premium** paid or received.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Strike intervals and contract rules vary",
          text: "Available strike prices, strike price intervals, lot sizes, margin rules, expiry schedules, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options are leveraged instruments because a relatively small premium or **margin** deposit controls exposure to a larger notional value of the underlying asset. Across strikes for the same expiry, OTM strikes typically carry lower per-unit premiums than ITM strikes, which can lead to a 100% loss of premium if price does not clear the strike and breakeven.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying moves sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller or futures trader faces heavy adverse losses when prices move sharply against them.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Picking a particular strike price does not guarantee profit or prevent losses. Nothing in this lesson is a recommendation to buy, sell, or trade any option or strategy.",
        },
      ],
    },
    {
      heading: "Strike payoff formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Ignoring brokerage, taxes, and exchange fees, expiry intrinsic value for a call is max(0, S_T − K) and for a put is max(0, K − S_T). Subtracting the premium paid from expiry intrinsic value gives net profit or loss per unit.",
        },
        {
          type: "formula",
          name: "Long call and long put net profit at expiry",
          expression: "Long call P&L = max(0, S_T − K) − P_c;  Long put P&L = max(0, K − S_T) − P_p",
          variables: [
            { symbol: "S_T", meaning: "Underlying asset price at expiry, in rupees" },
            { symbol: "K", meaning: "Strike price of the option contract, in rupees" },
            { symbol: "P_c", meaning: "Call premium paid per unit, in rupees" },
            { symbol: "P_p", meaning: "Put premium paid per unit, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Expiry breakeven prices for long call and long put",
          expression: "Call breakeven = K + P_c;  Put breakeven = K − P_p",
          variables: [
            { symbol: "K", meaning: "Strike price of the option contract, in rupees" },
            { symbol: "P_c", meaning: "Call premium paid per unit, in rupees" },
            { symbol: "P_p", meaning: "Put premium paid per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Comparing two call strikes on hypothetical Godavari Agro Ltd",
          scenario:
            "Hypothetical Godavari Agro Ltd trades at ₹300. Assume a hypothetical lot of 100 units. Trader A buys 1 lot of a ₹300 ATM call at ₹12 per unit. Trader B buys 1 lot of a ₹320 OTM call at ₹5 per unit as a separate position. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Upfront outlay and breakevens per lot (100 units)",
              detail:
                "₹300 call: outlay = ₹12 × 100 = ₹1,200; breakeven = ₹300 + ₹12 = ₹312. ₹320 call: outlay = ₹5 × 100 = ₹500; breakeven = ₹320 + ₹5 = ₹325.",
            },
            {
              label: "Moderate rally scenario (S_T = ₹318 at expiry)",
              detail:
                "₹300 call: payoff = ₹318 − ₹300 = ₹18 per unit; net profit = (₹18 − ₹12) × 100 = +₹600 per lot. ₹320 call: payoff = max(0, ₹318 − ₹320) = ₹0; expires worthless with net loss = −₹5 × 100 = −₹500 per lot (100% of premium paid).",
            },
            {
              label: "Strong rally scenario (S_T = ₹340 at expiry)",
              detail:
                "₹300 call: payoff = ₹340 − ₹300 = ₹40 per unit; net profit = (₹40 − ₹12) × 100 = +₹2,800 per lot. ₹320 call: payoff = ₹340 − ₹320 = ₹20 per unit; net profit = (₹20 − ₹5) × 100 = +₹1,500 per lot.",
            },
            {
              label: "Downward loss scenario for both calls (S_T = ₹290 at expiry)",
              detail:
                "At ₹290, both calls expire with ₹0 payoff. Net losses per lot: −₹1,200 on the ₹300 call and −₹500 on the ₹320 call (100% of each buyer's premium paid).",
            },
          ],
          interpretation:
            "At ₹318, the ₹300 call cleared its ₹312 breakeven for a +₹600 gain, while the ₹320 call finished below its strike and lost 100% of its ₹500 cost. At ₹340, both netted profits (+₹2,800 and +₹1,500), whereas at ₹290 both lost their full upfront premiums (−₹1,200 and −₹500).",
        },
      ],
    },
    {
      heading: "Common pitfalls when choosing a strike price",
      blocks: [
        {
          type: "paragraph",
          text: "Strike price choices shift the trade-off between upfront cost, breakeven distance, and likelihood of expiring without intrinsic value.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Chasing cheap OTM strikes blindly:** A lower premium costs less upfront in rupees, but requires a larger price move and can still lose 100% of the outlay.",
            "**Underestimating the risk of ITM strikes:** ITM options require a larger upfront outlay, so a move against the position creates a larger rupee loss.",
            "**Overlooking seller obligation at the strike:** An uncovered writer at or near the strike faces sharp losses if the underlying moves past the strike against the short side.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Strike price",
      definition:
        "The fixed price per unit at which the underlying asset can be bought under a call option or sold under a put option under the contract terms.",
    },
    {
      term: "Underlying asset",
      definition:
        "The share, index, or other asset whose price determines an option contract's intrinsic value and settlement payoff.",
    },
    {
      term: "Premium",
      definition:
        "The market price per unit of the option contract paid by the buyer and received by the seller.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Confusing the strike price with the current market price of the underlying asset or with the expiry breakeven price.",
    "Assuming a lower-priced OTM strike carries lower percentage risk simply because its rupee premium is smaller.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit premiums and payoffs by the lot size.",
  ],
  keyTakeaways: [
    "The strike price is the fixed contract price per unit governing exercise or settlement relative to the underlying asset's price.",
    "Strike selection trades off upfront cost, breakeven distance, and intrinsic value at expiry.",
    "Long option buyers risk up to the premium paid, whereas uncovered option sellers and futures traders can lose more than collected premium or initial margin.",
    "Verify current strike intervals, lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is the strike price of an option contract?",
      options: [
        "The fixed price per unit set in the contract at which the underlying can be bought (call) or sold (put) under the contract terms",
        "The daily brokerage fee charged by an exchange",
        "The total number of shares issued by the underlying company",
        "A price guaranteed never to be crossed by the underlying asset",
      ],
      correctIndex: 0,
      explanation:
        "The strike price is the contracted per-unit price level used to determine exercise or settlement value relative to the underlying price.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a ₹450 call option at ₹14 per unit. What is the breakeven price at expiry before charges?",
      options: ["₹436", "₹464", "₹450", "₹478"],
      correctIndex: 1,
      explanation:
        "Call breakeven at expiry is strike plus call premium paid: ₹450 + ₹14 = ₹464.",
    },
    {
      question:
        "Using the same ₹450 call bought at ₹14 per unit on a hypothetical lot of 100 units, if the share closes at ₹458 at expiry, what is the net profit or loss per lot before charges?",
      options: ["+₹800", "−₹600", "+₹600", "−₹1,400"],
      correctIndex: 1,
      explanation:
        "Call payoff per unit at ₹458 is ₹458 − ₹450 = ₹8. Subtracting the ₹14 premium gives −₹6 per unit, or −₹600 per lot.",
    },
    {
      question:
        "Which participant can lose more than the premium collected or initial margin if the underlying moves sharply against the position?",
      options: [
        "A standalone long call buyer",
        "A standalone long put buyer",
        "An uncovered option seller",
        "An investor holding cash only",
      ],
      correctIndex: 2,
      explanation:
        "Uncovered option sellers carry leveraged obligations where sharp underlying price moves can cause losses far exceeding the premium collected and initial margin.",
    },
    {
      question:
        "If a standalone long put bought for ₹9 per unit on a hypothetical lot of 100 units expires with zero payoff at expiry, what is the buyer's net loss per lot before charges?",
      options: ["₹0", "−₹9", "−₹900", "−₹90"],
      correctIndex: 2,
      explanation:
        "A put expiring with zero payoff loses the full ₹9 × 100 = −₹900 per lot.",
    },
    {
      question:
        "Why does an OTM call option generally need a larger move from current spot than an ATM call to break even at expiry?",
      options: [
        "Because its strike price is already above the current spot price, adding both the gap to the strike and the premium paid",
        "Because OTM calls have higher intrinsic value than ATM calls",
        "Because strike prices on OTM calls are doubled at expiry",
        "Because OTM calls have no expiry date",
      ],
      correctIndex: 0,
      explanation:
        "An OTM call's strike starts above current spot, so the underlying must rise past the strike plus the premium paid to break even.",
    },
  ],
  faqs: [
    {
      question: "Can the strike price of an existing option contract change while the contract is listed?",
      answer:
        "Contract strike prices are fixed terms of each listed contract, though exchanges can introduce new strikes or make corporate-action adjustments under exchange and SEBI rules.",
    },
    {
      question: "Does a strike price above the current share price always mean an option is unprofitable?",
      answer:
        "A call with a strike above the current share price starts out of the money, but if the underlying rises past strike plus premium before expiry it can finish in profit; conversely, a put with a strike above the current share price starts in the money.",
    },
  ],
  related: [],
};