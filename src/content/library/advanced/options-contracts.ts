import type { Lesson } from "@/content/types";

export const optionsContractsExplained: Lesson = {
  slug: "options-contracts-explained",
  title: "Options Contracts Explained",
  description:
    "Learn how options contracts work, calculate payoffs and breakevens per unit and per lot, and see how leverage and loss risks differ.",
  intro:
    "An options contract is a derivative agreement tied to an underlying asset that sets out a strike price, an expiry date, and the rights and obligations of the buyer and seller. Because a modest premium or margin controls a larger notional contract value, leverage shapes both gains and losses. This lesson explains options contract mechanics, worked payoff calculations, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "options-contracts",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Identify the core terms of an options contract and contrast the rights of the buyer with the obligations of the seller.",
    "Calculate expiry payoff, net profit or loss, and breakeven per unit and per hypothetical lot for call and put contracts.",
    "Explain clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where an options contract loses money or expires with zero payoff.",
  ],
  sections: [
    {
      heading: "Key terms inside an options contract",
      blocks: [
        {
          type: "paragraph",
          text: "An **options contract** is a standardized or specified derivative agreement between a buyer and a seller based on an **underlying asset**, such as a share or index. Every options contract defines its option type—a **call option** (right to buy) or a **put option** (right to sell)—along with a fixed **strike price**, a scheduled **expiry date**, a **contract multiplier** or lot size, and settlement rules.",
        },
        {
          type: "paragraph",
          text: "The **option buyer** pays an upfront **premium** per unit for a right without an obligation to exercise. The **option seller** (or writer) receives that premium upfront and takes on the obligation to meet the contract terms if assigned or settled in the money.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract terms and rules vary",
          text: "Lot sizes, strike intervals, margin rules, settlement procedures, expiry schedules, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options are leveraged instruments because paying a relatively small option premium or posting **margin** controls exposure to a larger notional value of the underlying asset. Modest price moves in the underlying can cause sharp percentage gains or losses on the contract.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront for that contract. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying gaps sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller or futures trader faces heavy adverse losses when prices move sharply against them.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Entering an options contract involves leverage and loss potential, and no contract or structure guarantees profit. Nothing in this lesson is a recommendation to buy, sell, or trade any options contract or strategy.",
        },
      ],
    },
    {
      heading: "Contract payoff formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "At expiry, ignoring brokerage, taxes, and exchange fees, a long call's payoff per unit is max(0, S_T − K) minus call premium paid, and a long put's payoff per unit is max(0, K − S_T) minus put premium paid. Multiplying by a hypothetical lot size gives total rupee payoff per contract.",
        },
        {
          type: "formula",
          name: "Long call net profit and breakeven at expiry",
          expression: "Long call net profit = max(0, S_T − K_c) − P_c;  Call breakeven = K_c + P_c",
          variables: [
            { symbol: "S_T", meaning: "Underlying asset price at expiry, in rupees" },
            { symbol: "K_c", meaning: "Strike price of the call contract, in rupees" },
            { symbol: "P_c", meaning: "Call premium paid per unit, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Long put net profit and breakeven at expiry",
          expression: "Long put net profit = max(0, K_p − S_T) − P_p;  Put breakeven = K_p − P_p",
          variables: [
            { symbol: "K_p", meaning: "Strike price of the put contract, in rupees" },
            { symbol: "S_T", meaning: "Underlying asset price at expiry, in rupees" },
            { symbol: "P_p", meaning: "Put premium paid per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Call and put contract payoffs on hypothetical Narmada Polymers Ltd",
          scenario:
            "Hypothetical Narmada Polymers Ltd trades at ₹600. Assume a hypothetical lot of 100 units. Trader A buys 1 lot of a ₹620 call contract at ₹14 per unit. Trader B buys 1 lot of a ₹580 put contract at ₹11 per unit as a separate position. Ignore brokerage, taxes, and other charges.",
          steps: [
            {
              label: "Upfront cost and breakevens per lot (100 units)",
              detail:
                "Call contract cost = ₹14 × 100 = ₹1,400; call breakeven = ₹620 + ₹14 = ₹634. Put contract cost = ₹11 × 100 = ₹1,100; put breakeven = ₹580 − ₹11 = ₹569.",
            },
            {
              label: "Favourable move for the call contract (S_T = ₹650 at expiry)",
              detail:
                "Call payoff per unit = max(0, ₹650 − ₹620) = ₹30. Net profit = (₹30 − ₹14) × 100 = +₹1,600 per lot.",
            },
            {
              label: "Losing scenario for the put contract (S_T = ₹590 at expiry)",
              detail:
                "At ₹590, the ₹580 put has payoff max(0, ₹580 − ₹590) = ₹0 and expires worthless, producing a net loss of −₹11 × 100 = −₹1,100 per lot (100% of premium paid).",
            },
            {
              label: "Losing scenario for the call contract (S_T = ₹625 at expiry)",
              detail:
                "At ₹625, the ₹620 call has payoff ₹625 − ₹620 = ₹5 per unit (₹500 per lot), but because ₹14 per unit was paid upfront, net profit or loss = (₹5 − ₹14) × 100 = −₹900 per lot.",
            },
          ],
          interpretation:
            "Even when Narmada Polymers fell to ₹590, the ₹580 put expired worthless and lost 100% of its ₹1,100 premium because the price stayed above ₹580. And when the share rose to ₹625—above the ₹620 call strike—the call still netted −₹900 per lot because it had not crossed the ₹634 breakeven.",
        },
      ],
    },
    {
      heading: "Common pitfalls with options contracts",
      blocks: [
        {
          type: "paragraph",
          text: "Understanding contract terms helps prevent avoidable mistakes when reading quotes or calculating position exposure.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Confusing strike price with breakeven price:** For a long option, breakeven at expiry accounts for the premium paid as well as the strike price.",
            "**Overlooking contract multiplier or lot size:** A per-unit premium or payoff looks small until multiplied by the full contract size.",
            "**Treating uncovered short options lightly:** Writing an option collects a limited premium while exposing the seller to potentially large or uncapped adverse losses.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Options contract",
      definition:
        "A derivative agreement specifying an underlying asset, option type (call or put), strike price, expiry date, and contract size.",
    },
    {
      term: "Strike price",
      definition:
        "The fixed price per unit at which the underlying asset can be bought under a call contract or sold under a put contract.",
    },
    {
      term: "Expiry date",
      definition:
        "The scheduled final day on which an options contract remains active before expiration and settlement.",
    },
    {
      term: "Premium",
      definition:
        "The price per unit paid by the option buyer and received by the option seller for the contract.",
    },
    {
      term: "Margin",
      definition:
        "Collateral required from derivative sellers or futures traders to cover potential losses on their obligations.",
    },
  ],
  commonMistakes: [
    "Treating a long call or put as a binding obligation like a futures contract rather than a right without an obligation.",
    "Assuming passing the strike price at expiry automatically produces a net profit for a long option buyer.",
    "Assuming uncovered option sellers have limited downside similar to an option buyer, when sellers can face losses far exceeding collected premium and initial margin.",
    "Forgetting to multiply per-unit premiums and payoffs by the lot size.",
  ],
  keyTakeaways: [
    "An options contract defines the underlying asset, call or put right, strike price, expiry date, and contract lot size.",
    "Long call breakeven at expiry is strike plus call premium paid; long put breakeven is strike minus put premium paid.",
    "Standalone long option buyers risk up to the premium paid, whereas uncovered option sellers and futures traders can lose more than collected premium or initial margin.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "Which elements are specified in an options contract?",
      options: [
        "Underlying asset, call or put type, strike price, expiry date, and contract size",
        "Guaranteed future dividend yield and fixed profit margin",
        "Company board members and annual employee salaries",
        "A permanent ownership stake with no expiry date",
      ],
      correctIndex: 0,
      explanation:
        "An options contract specifies the underlying asset, call or put rights, strike price, expiry date, and contract size.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a ₹400 put contract for ₹13 per unit. What is the breakeven price at expiry before charges?",
      options: ["₹413", "₹387", "₹400", "₹374"],
      correctIndex: 1,
      explanation:
        "Long put breakeven at expiry is strike minus put premium: ₹400 − ₹13 = ₹387.",
    },
    {
      question:
        "Using the same ₹400 put contract bought at ₹13 per unit on a hypothetical lot of 100 units, if the share closes at ₹392 at expiry, what is the net profit or loss per lot before charges?",
      options: ["+₹800", "−₹500", "+₹500", "−₹1,300"],
      correctIndex: 1,
      explanation:
        "Put payoff per unit at ₹392 is ₹400 − ₹392 = ₹8. Subtracting the ₹13 premium gives −₹5 per unit, or −₹500 per lot.",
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
        "Uncovered option sellers carry leveraged obligations where sharp adverse price moves can cause losses far exceeding the premium collected and initial margin.",
    },
    {
      question:
        "If a standalone long call contract bought for ₹16 per unit on a hypothetical lot of 100 units expires out of the money with zero payoff, what is the buyer's net loss per lot before charges?",
      options: ["₹0", "−₹16", "−₹1,600", "−₹160"],
      correctIndex: 2,
      explanation:
        "A call expiring out of the money has zero payoff at expiry, losing the full ₹16 × 100 = −₹1,600 per lot.",
    },
    {
      question:
        "A long call contract has a strike price of ₹950 and a premium of ₹20 per unit. What is its breakeven price at expiry before charges?",
      options: ["₹930", "₹970", "₹950", "₹990"],
      correctIndex: 1,
      explanation:
        "Long call breakeven at expiry is strike plus call premium paid: ₹950 + ₹20 = ₹970.",
    },
  ],
  faqs: [
    {
      question: "Why does an options contract have a fixed expiry date?",
      answer:
        "An options contract defines a limited window of time over which the buyer holds the right to exercise or trade the contract before expiration and settlement under exchange rules.",
    },
    {
      question: "Can an option buyer choose not to exercise an in-the-money contract if it is not worthwhile?",
      answer:
        "An option buyer holds a right rather than an obligation, though actual exercise or final settlement mechanics depend on exchange and broker rules (such as European versus American exercise and cash versus physical settlement).",
    },
  ],
  related: [],
};