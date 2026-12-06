import type { Lesson } from "@/content/types";

export const itmAtmAndOtmExplained: Lesson = {
  slug: "itm-atm-and-otm-explained",
  title: "ITM, ATM and OTM Options Explained",
  description:
    "Learn how in-the-money, at-the-money, and out-of-the-money options work, calculate intrinsic value and payoffs per unit and per lot, and see loss risks.",
  intro:
    "Option traders group contracts by moneyness—comparing the current price of the underlying asset against the option's strike price. Whether a call or put is in-the-money (ITM), at-the-money (ATM), or out-of-the-money (OTM) shapes its intrinsic value, premium cost, and expiry payoff. This lesson explains moneyness rules, worked calculations per unit and per lot, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "itm-atm-and-otm",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Classify call and put options as in-the-money (ITM), at-the-money (ATM), or out-of-the-money (OTM) from the underlying price and strike price.",
    "Calculate intrinsic value, extrinsic value, expiry payoff, and net profit or loss per unit and per hypothetical lot.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where ITM, ATM, or OTM option positions lose money.",
  ],
  sections: [
    {
      heading: "What moneyness means for calls and puts",
      blocks: [
        {
          type: "paragraph",
          text: "**Moneyness** describes the relationship between the current price of the **underlying asset** and an option's **strike price**. It tells you whether exercising the option right now would produce positive **intrinsic value** or zero intrinsic value.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**In-the-money (ITM):** A call option is ITM when the underlying price is above the strike price. A put option is ITM when the underlying price is below the strike price. Only ITM options have positive intrinsic value.",
            "**At-the-money (ATM):** A call or put option is ATM when the underlying price is equal or very close to the strike price. Intrinsic value is zero (or negligible), and the option premium consists of **extrinsic value** (time value).",
            "**Out-of-the-money (OTM):** A call option is OTM when the underlying price is below the strike price. A put option is OTM when the underlying price is above the strike price. OTM options have zero intrinsic value and consist entirely of extrinsic value.",
          ],
        },
        {
          type: "table",
          caption: "Moneyness classification for call and put options",
          headers: ["Category", "Call option condition", "Put option condition", "Intrinsic value"],
          rows: [
            ["In-the-money (ITM)", "Underlying price > Strike price", "Underlying price < Strike price", "Positive (greater than ₹0)"],
            ["At-the-money (ATM)", "Underlying price ≈ Strike price", "Underlying price ≈ Strike price", "₹0 (or near ₹0)"],
            ["Out-of-the-money (OTM)", "Underlying price < Strike price", "Underlying price > Strike price", "₹0"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract rules and strike intervals vary",
          text: "Strike price intervals, lot sizes, margin requirements, expiry schedules, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, option sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options are leveraged instruments because a relatively small premium or **margin** deposit controls exposure to a larger notional value of the underlying asset. OTM options carry lower rupee premiums per unit than ITM options for the same expiry, which can produce steep percentage swings—including a 100% loss of premium—if the underlying does not cross the strike price.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer (whether buying ITM, ATM, or OTM) can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying moves sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller or futures trader faces heavy adverse losses if prices drop sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Buying an ITM option does not ensure a net profit, and buying a cheap OTM option does not offer low-risk gains. Nothing in this lesson is a recommendation to buy, sell, or trade any option or strategy.",
        },
      ],
    },
    {
      heading: "Intrinsic value formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Ignoring brokerage, taxes, and exchange charges, call intrinsic value is the greater of zero or underlying price minus strike price, while put intrinsic value is the greater of zero or strike price minus underlying price. Subtracting the premium paid from expiry intrinsic value gives net profit or loss per unit.",
        },
        {
          type: "formula",
          name: "Call and put intrinsic value",
          expression: "Call IV = max(0, S − K);  Put IV = max(0, K − S)",
          variables: [
            { symbol: "S", meaning: "Current or expiry price of the underlying asset, in rupees" },
            { symbol: "K", meaning: "Strike price of the option contract, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Long option net profit at expiry",
          expression: "Net profit = Expiry IV − P",
          variables: [
            { symbol: "Expiry IV", meaning: "Intrinsic value at expiry (max(0, S_T − K) for a call or max(0, K − S_T) for a put), in rupees" },
            { symbol: "P", meaning: "Option premium paid per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Comparing ITM, ATM, and OTM calls on hypothetical Vindhya Cement Ltd",
          scenario:
            "Hypothetical Vindhya Cement Ltd trades at ₹500. Assume a hypothetical lot of 100 units. A trader examines three calls with the same expiry: a ₹480 ITM call at ₹28 per unit, a ₹500 ATM call at ₹15 per unit, and a ₹520 OTM call at ₹6 per unit. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Initial intrinsic and extrinsic value at ₹500 spot",
              detail:
                "₹480 ITM call: IV = max(0, ₹500 − ₹480) = ₹20; extrinsic = ₹28 − ₹20 = ₹8 per unit (₹2,800 outlay per lot). ₹500 ATM call: IV = ₹0; extrinsic = ₹15 per unit (₹1,500 outlay per lot). ₹520 OTM call: IV = max(0, ₹500 − ₹520) = ₹0; extrinsic = ₹6 per unit (₹600 outlay per lot).",
            },
            {
              label: "Breakeven prices at expiry (K + P)",
              detail:
                "₹480 ITM call breakeven = ₹480 + ₹28 = ₹508. ₹500 ATM call breakeven = ₹500 + ₹15 = ₹515. ₹520 OTM call breakeven = ₹520 + ₹6 = ₹526.",
            },
            {
              label: "Scenario A (Share closes at ₹512 at expiry)",
              detail:
                "₹480 ITM call: expiry IV = ₹512 − ₹480 = ₹32; net profit = (₹32 − ₹28) × 100 = +₹400 per lot. ₹500 ATM call: expiry IV = ₹512 − ₹500 = ₹12; net loss = (₹12 − ₹15) × 100 = −₹300 per lot. ₹520 OTM call: expiry IV = ₹0; net loss = −₹6 × 100 = −₹600 per lot (100% of premium paid).",
            },
            {
              label: "Scenario B (Loss across all three: share falls to ₹475 at expiry)",
              detail:
                "At ₹475, all three calls finish below their strikes with ₹0 intrinsic value and expire worthless. Net losses per lot: −₹2,800 on the ₹480 ITM call, −₹1,500 on the ₹500 ATM call, and −₹600 on the ₹520 OTM call.",
            },
          ],
          interpretation:
            "When the share rose moderately to ₹512, only the ₹480 ITM call finished above its ₹508 breakeven (+₹400), while the ATM call lost ₹300 and the OTM call lost 100% of its ₹600 outlay. However, when the share dropped to ₹475, the ITM call suffered the largest rupee loss (−₹2,800) because its upfront cost was highest.",
        },
      ],
    },
    {
      heading: "Common pitfalls across ITM, ATM, and OTM choices",
      blocks: [
        {
          type: "paragraph",
          text: "Each moneyness category balances upfront cost, breakeven distance, and rupee exposure differently.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Buying far OTM options solely because the premium looks small:** A lower rupee price comes with a farther breakeven and high likelihood of expiring with zero intrinsic value.",
            "**Underestimating the loss potential of ITM options:** ITM options require a larger upfront premium, so an adverse move can wipe out a larger rupee amount.",
            "**Selling OTM options assuming they will expire worthless:** An uncovered seller of an OTM call or put still faces large or theoretically uncapped losses if the underlying gaps past the strike.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Moneyness",
      definition:
        "The relationship between the underlying asset's price and an option's strike price, indicating whether immediate exercise has positive intrinsic value.",
    },
    {
      term: "In-the-money (ITM)",
      definition:
        "An option with positive intrinsic value: a call with strike below the underlying price, or a put with strike above the underlying price.",
    },
    {
      term: "At-the-money (ATM)",
      definition:
        "An option whose strike price is equal or very close to the current price of the underlying asset.",
    },
    {
      term: "Out-of-the-money (OTM)",
      definition:
        "An option with zero intrinsic value: a call with strike above the underlying price, or a put with strike below the underlying price.",
    },
    {
      term: "Extrinsic value",
      definition:
        "The portion of an option's premium above its intrinsic value, driven by remaining time to expiry and expected volatility.",
    },
  ],
  commonMistakes: [
    "Reversing the ITM and OTM conditions for put options by applying call rules to puts.",
    "Assuming an OTM option is low risk because its rupee premium is small, even though 100% of that premium can be lost.",
    "Assuming an ITM option protects against steep rupee losses if the underlying drops below the strike price.",
    "Overlooking that uncovered sellers of OTM options can lose far more than the premium collected and initial margin on sharp moves.",
  ],
  keyTakeaways: [
    "Calls are ITM when underlying price exceeds strike price; puts are ITM when underlying price is below strike price.",
    "ATM and OTM options have zero intrinsic value and consist entirely of extrinsic value.",
    "ITM options have closer breakevens but higher upfront rupee risk, whereas OTM options cost less upfront but need a larger move to reach breakeven.",
    "Long option buyers risk up to the premium paid, while uncovered sellers can lose more than initial margin or collected premium.",
  ],
  quiz: [
    {
      question:
        "When is a put option classified as in-the-money (ITM)?",
      options: [
        "When the underlying price is above the strike price",
        "When the underlying price is below the strike price",
        "When the option premium is zero",
        "Only on the expiry date",
      ],
      correctIndex: 1,
      explanation:
        "A put gives the right to sell at the strike price, so it has positive intrinsic value (is ITM) when the underlying price is below the strike price.",
    },
    {
      question:
        "An underlying share trades at ₹400. A call option has a strike price of ₹430 and trades at a premium of ₹9 per unit. How is this call classified and what is its intrinsic value?",
      options: [
        "ITM with ₹30 intrinsic value",
        "OTM with ₹0 intrinsic value",
        "ATM with ₹9 intrinsic value",
        "OTM with ₹30 intrinsic value",
      ],
      correctIndex: 1,
      explanation:
        "Because the underlying (₹400) is below the call strike (₹430), the call is out-of-the-money (OTM) and has ₹0 intrinsic value.",
    },
    {
      question:
        "An underlying share trades at ₹620. A put option has a strike price of ₹650 and a premium of ₹38 per unit. What is the put's extrinsic value per unit?",
      options: ["₹30", "₹8", "₹38", "₹68"],
      correctIndex: 1,
      explanation:
        "Put intrinsic value is ₹650 − ₹620 = ₹30. Extrinsic value is premium minus intrinsic value: ₹38 − ₹30 = ₹8 per unit.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a ₹500 ITM call when the share is at ₹530, paying ₹36 per unit. If the share closes at ₹490 at expiry, what is the net loss per lot before charges?",
      options: ["−₹600", "−₹3,000", "−₹3,600", "−₹1,000"],
      correctIndex: 2,
      explanation:
        "At ₹490, the ₹500 call expires out of the money with ₹0 intrinsic value, losing the full ₹36 × 100 = −₹3,600 per lot.",
    },
    {
      question:
        "Which participant can lose more than the premium collected or initial margin if the underlying moves sharply against the position?",
      options: [
        "A standalone buyer of an ITM call",
        "A standalone buyer of an OTM put",
        "An uncovered seller of an OTM call or put",
        "An investor holding cash only",
      ],
      correctIndex: 2,
      explanation:
        "Uncovered option sellers hold leveraged obligations where sharp price moves past the strike can produce losses far exceeding the premium collected and initial margin.",
    },
    {
      question:
        "Why does an OTM call option require a larger upward price move from the current spot price to break even at expiry than an ITM call for the same expiry?",
      options: [
        "Because the OTM call's strike price is already above the current spot price, and the underlying must exceed strike plus premium paid",
        "Because OTM calls have higher intrinsic value than ITM calls",
        "Because exchanges add a penalty to OTM strike prices",
        "Because OTM calls never expire",
      ],
      correctIndex: 0,
      explanation:
        "An OTM call starts with its strike above the current spot price, so the underlying must rise past the strike plus the premium paid to reach breakeven.",
    },
  ],
  faqs: [
    {
      question: "Does an option stay in the same moneyness category until expiry?",
      answer:
        "No. As the underlying asset's price rises and falls, a contract can shift between OTM, ATM, and ITM multiple times before expiry.",
    },
    {
      question: "Why do OTM options have zero intrinsic value yet still trade at a positive price before expiry?",
      answer:
        "Before expiry, an OTM option's price reflects extrinsic value—the possibility that the underlying asset could move past the strike price before expiration.",
    },
  ],
  related: [],
};