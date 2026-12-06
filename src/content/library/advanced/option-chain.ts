import type { Lesson } from "@/content/types";

export const optionChainExplained: Lesson = {
  slug: "option-chain-explained",
  title: "Option Chain Explained",
  description:
    "Learn how an option chain organizes strikes, premiums, and open interest, calculate payoffs per unit and per lot, and see leverage and loss risks.",
  intro:
    "An option chain displays call and put contracts across strike prices for a given underlying asset and expiry date, typically showing prices, open interest, and activity in one structured view. Reading an option chain helps organize market data, though it does not guarantee future price direction or trading profit. This lesson covers option chain structure, worked calculations, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "option-chain",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain how an option chain is structured across strike prices for call and put contracts on a chosen expiry.",
    "Calculate strike spreads, net open interest changes, and option payoffs per unit and per hypothetical lot.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a position taken after reading an option chain loses money.",
  ],
  sections: [
    {
      heading: "How an option chain is organized",
      blocks: [
        {
          type: "paragraph",
          text: "An **option chain** (or options table) lists available call and put contracts for a single **underlying asset** and **expiry date**, arranged by **strike price**. Commonly, call columns sit on one side of the strike column and put columns sit on the other, showing fields such as **premium** (last traded or quoted price), **open interest**, and traded volume.",
        },
        {
          type: "paragraph",
          text: "Strikes near the current underlying price are around **at-the-money (ATM)**, while strikes away from the underlying price are **in-the-money (ITM)** or **out-of-the-money (OTM)** depending on whether the contract is a call or a put. An option chain is a data display—not a guarantee of where the price will go next.",
        },
        {
          type: "table",
          caption: "Simplified hypothetical option chain around ₹500 spot (hypothetical figures)",
          headers: ["Call OI (contracts)", "Call premium (₹)", "Strike (₹)", "Put premium (₹)", "Put OI (contracts)"],
          rows: [
            ["420", "₹34", "₹480", "₹5", "190"],
            ["580", "₹18", "₹500", "₹16", "540"],
            ["210", "₹7", "₹520", "₹31", "390"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract rules and data feeds vary",
          text: "Strike intervals, available strikes, lot sizes, margin rules, expiry schedules, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options are leveraged instruments because a relatively small premium or **margin** deposit controls exposure to a larger notional contract value. A modest move in the underlying can produce a large percentage gain or loss on the option premium.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying moves sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller or futures trader faces heavy adverse losses when prices move sharply against them.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "High open interest or large activity at a strike does not lock in support, resistance, or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any option or strategy.",
        },
      ],
    },
    {
      heading: "Option chain numbers and payoff worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Using the table above, traders can compare premiums across strikes, compute strike spacing, and calculate expiry payoffs per unit and per hypothetical lot, ignoring brokerage, taxes, and exchange fees.",
        },
        {
          type: "formula",
          name: "Long call net profit and breakeven at expiry",
          expression: "Long call net profit = max(0, S_T − K) − P_c;  Breakeven = K + P_c",
          variables: [
            { symbol: "S_T", meaning: "Underlying asset price at expiry, in rupees" },
            { symbol: "K", meaning: "Strike price of the call option, in rupees" },
            { symbol: "P_c", meaning: "Call premium paid per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Reading strikes and payoffs on hypothetical Deccan Metals Ltd",
          scenario:
            "Hypothetical Deccan Metals Ltd trades at ₹500. Assume a hypothetical lot of 100 units. From the hypothetical option chain above, the ₹520 call trades at ₹7 per unit with 210 open contracts, and the ₹500 put trades at ₹16 per unit with 540 open contracts. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Total open contracts across the three listed strikes",
              detail:
                "Total call OI = 420 + 580 + 210 = 1,210 contracts. Total put OI = 190 + 540 + 390 = 1,120 contracts. Combined OI = 2,330 contracts.",
            },
            {
              label: "Buying 1 lot of the ₹520 call at ₹7 per unit",
              detail:
                "Upfront cost = ₹7 × 100 = ₹700 (maximum loss on the standalone call). Breakeven at expiry = ₹520 + ₹7 = ₹527.",
            },
            {
              label: "Favourable expiry scenario (S_T = ₹535)",
              detail:
                "Call payoff = max(0, ₹535 − ₹520) = ₹15 per unit. Net profit = (₹15 − ₹7) × 100 = +₹800 per lot.",
            },
            {
              label: "Losing expiry scenario (S_T = ₹518)",
              detail:
                "Because ₹518 is below the ₹520 strike, payoff = max(0, ₹518 − ₹520) = ₹0. The ₹520 call expires worthless, losing −₹7 × 100 = −₹700 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical setup, the ₹520 call needed the share to finish above ₹527 at expiry to net a profit, and lost 100% of its ₹700 cost at ₹518 even though the share was above its initial ₹500 level. Meanwhile, an uncovered seller of that ₹520 call at ₹7 would lose (₹560 − ₹520) × 100 − ₹700 = ₹3,300 per lot if the share surged to ₹560.",
        },
      ],
    },
    {
      heading: "Limits of reading an option chain",
      blocks: [
        {
          type: "paragraph",
          text: "An option chain organizes market quotes and open contracts cleanly, but several limitations apply when interpreting what you see.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Open interest does not prove intent:** A large open interest number at a strike does not show whether existing positions are hedges, spreads, or directional bets, or whether they will hold until expiry.",
            "**Stale quotes and wide spreads:** Less active strikes can show wide bid-ask differences or delayed updates compared to liquid strikes.",
            "**No certainty of price barriers:** Prices can cross high-open-interest strikes rapidly when new information arrives.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Option chain",
      definition:
        "A structured table listing call and put option contracts across strike prices for a chosen underlying asset and expiry date.",
    },
    {
      term: "Strike price",
      definition:
        "The fixed price per unit at which the underlying asset can be bought or sold under an option contract.",
    },
    {
      term: "Open interest",
      definition:
        "The total number of active, unsettled derivative contracts open at a given time for a contract series.",
    },
    {
      term: "Margin",
      definition:
        "Collateral required by exchanges and brokers to cover potential losses on derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating high open interest at a strike as a reliable ceiling or floor that price will respect.",
    "Assuming a strike with low open interest is automatically cheap or easy to exit without wide bid-ask costs.",
    "Forgetting that uncovered option sellers can lose far more than the premium collected and initial margin on sharp moves.",
    "Forgetting to multiply per-unit premiums and payoffs by the lot size.",
  ],
  keyTakeaways: [
    "An option chain organizes call and put data—such as premiums and open interest—across strike prices for a specific expiry.",
    "Open interest and premiums on an option chain do not guarantee future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas uncovered option sellers and futures traders can lose more than initial margin or collected premium.",
    "Verify current lot sizes, strike rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does an option chain display for a chosen underlying asset and expiry date?",
      options: [
        "Call and put contract information—such as premiums and open interest—organized across strike prices",
        "A company's audited annual balance sheet and profit statement",
        "Guaranteed future closing prices for every strike",
        "Fixed brokerage rates set by individual traders",
      ],
      correctIndex: 0,
      explanation:
        "An option chain groups call and put contracts across strike prices for a given underlying and expiry date.",
    },
    {
      question:
        "In a hypothetical option chain, the ₹400 call has 300 open contracts, the ₹420 call has 450 open contracts, and the ₹440 call has 150 open contracts. What is the total call open interest across these three strikes?",
      options: ["450 contracts", "750 contracts", "900 contracts", "1,050 contracts"],
      correctIndex: 2,
      explanation:
        "300 + 450 + 150 = 900 contracts.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a ₹600 call at ₹9 per unit from an option chain. If the share closes at ₹606 at expiry, what is the net profit or loss per lot before charges?",
      options: ["+₹600", "−₹300", "+₹300", "−₹900"],
      correctIndex: 1,
      explanation:
        "Call payoff per unit is ₹606 − ₹600 = ₹6. Subtracting the ₹9 premium gives −₹3 per unit, or −₹300 per lot.",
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
        "Uncovered option sellers carry leveraged obligations where sharp price moves can cause losses far exceeding the premium collected and initial margin.",
    },
    {
      question:
        "If a standalone long put bought for ₹11 per unit on a hypothetical lot of 100 units finishes out of the money at expiry, what is the buyer's net loss per lot before charges?",
      options: ["₹0", "−₹11", "−₹1,100", "−₹110"],
      correctIndex: 2,
      explanation:
        "An out-of-the-money put expires with zero intrinsic value, losing the full ₹11 × 100 = −₹1,100 per lot.",
    },
    {
      question:
        "Why is reading an option chain alone not a guarantee of a profitable trade?",
      options: [
        "Option chain figures show market quotes and active contracts, not future price direction or certainty of outcome",
        "Option chains never show strike prices or premiums",
        "Option prices cannot move after an option chain is viewed",
        "Long options on an option chain always retain some premium value at expiry",
      ],
      correctIndex: 0,
      explanation:
        "An option chain summarizes contract data and market pricing at a point in time; it does not determine future prices or guarantee profit.",
    },
  ],
  faqs: [
    {
      question: "Why do option chains show both calls and puts side by side around a strike column?",
      answer:
        "Placing call data and put data on opposite sides of the strike price makes it easier to compare contracts at the same strike and see which strikes are ITM, ATM, or OTM for each side.",
    },
    {
      question: "Does a strike with high open interest always stop the underlying price from moving past it?",
      answer:
        "No. High open interest shows active open contracts at that strike, but prices can move through high-open-interest strikes when market conditions or news shift.",
    },
  ],
  related: [],
};