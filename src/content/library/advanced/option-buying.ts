import type { Lesson } from "@/content/types";

export const optionBuyingExplained: Lesson = {
  slug: "option-buying-explained",
  title: "Option Buying Explained",
  description:
    "Learn how buying call and put options works, calculate payoffs and breakevens per unit and per lot, and see leverage and loss scenarios.",
  intro:
    "Option buying gives the buyer the right, without the obligation, to buy (call) or sell (put) an underlying asset at a set strike price on or before expiry in exchange for paying an upfront premium. While a standalone long option caps loss at the premium paid, leverage and time decay mean full-premium losses happen frequently. This lesson covers option buying mechanics, worked calculations, seller comparisons, and losing scenarios.",
  level: "advanced",
  module: "option-buying",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain how buying a call or put option works, including rights, upfront premium, and breakeven levels.",
    "Calculate expiry payoff, net profit or loss, and breakeven per unit and per hypothetical lot for long calls and long puts.",
    "Distinguish maximum loss on a standalone long option from the potentially large or uncapped loss exposure of uncovered option sellers and futures traders.",
    "Evaluate scenarios where buying an option loses part or all of the premium paid.",
  ],
  sections: [
    {
      heading: "How option buying works",
      blocks: [
        {
          type: "paragraph",
          text: "**Option buying** means entering an options contract as the buyer by paying an upfront **premium** per unit to the seller (writer). A **long call** gives the right, not the obligation, to buy the **underlying asset** at the **strike price** on or before the **expiry date**. A **long put** gives the right, not the obligation, to sell the underlying asset at the strike price on or before the expiry date.",
        },
        {
          type: "paragraph",
          text: "Because option buying grants a choice rather than a binding obligation to exercise when unfavourable, a standalone option buyer's maximum loss on that contract is limited to the premium paid upfront. Even so, losing 100% of a smaller rupee outlay can happen quickly if the underlying price does not move past the strike and breakeven before expiry.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract rules and charges vary",
          text: "Lot sizes, strike intervals, expiry schedules, settlement rules, margin rules, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options are leveraged instruments because paying a relatively small premium controls exposure to a larger notional value of the underlying asset. A modest percentage move in the underlying can cause a sharp percentage gain or loss on the option premium.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts **margin**, yet can lose far more than the premium received—and potentially more than initial margin if the underlying moves sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller or futures trader faces heavy adverse losses when prices move sharply against them.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Buying an option does not offer easy gains or a certain outcome, even when your market view seems reasonable. Nothing in this lesson is a recommendation to buy, sell, or trade any option or strategy.",
        },
      ],
    },
    {
      heading: "Option buying formulas and worked examples",
      blocks: [
        {
          type: "paragraph",
          text: "At expiry, ignoring brokerage, taxes, and exchange charges, a long call's net profit or loss per unit is its intrinsic value minus the call premium paid, and a long put's net profit or loss per unit is its intrinsic value minus the put premium paid.",
        },
        {
          type: "formula",
          name: "Long call net profit and breakeven at expiry",
          expression: "Long call net profit = max(0, S_T − K_c) − P_c;  Call breakeven = K_c + P_c",
          variables: [
            { symbol: "S_T", meaning: "Underlying asset price at expiry, in rupees" },
            { symbol: "K_c", meaning: "Strike price of the call option, in rupees" },
            { symbol: "P_c", meaning: "Call premium paid per unit, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Long put net profit and breakeven at expiry",
          expression: "Long put net profit = max(0, K_p − S_T) − P_p;  Put breakeven = K_p − P_p",
          variables: [
            { symbol: "K_p", meaning: "Strike price of the put option, in rupees" },
            { symbol: "S_T", meaning: "Underlying asset price at expiry, in rupees" },
            { symbol: "P_p", meaning: "Put premium paid per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Long put and long call examples on hypothetical Palar Steels Ltd",
          scenario:
            "Hypothetical Palar Steels Ltd trades at ₹500. Assume a hypothetical lot of 100 units. Trader A buys 1 lot of a ₹480 put option for ₹10 per unit. Trader B buys 1 lot of a ₹520 call option for ₹12 per unit as a separate position. Ignore brokerage, taxes, and other charges.",
          steps: [
            {
              label: "Upfront premium and breakevens per lot (100 units)",
              detail:
                "Trader A's put outlay = ₹10 × 100 = ₹1,000; put breakeven = ₹480 − ₹10 = ₹470. Trader B's call outlay = ₹12 × 100 = ₹1,200; call breakeven = ₹520 + ₹12 = ₹532.",
            },
            {
              label: "Favourable down move for the long put (S_T = ₹455 at expiry)",
              detail:
                "Put intrinsic value = max(0, ₹480 − ₹455) = ₹25 per unit. Net profit = (₹25 − ₹10) × 100 = +₹1,500 per lot.",
            },
            {
              label: "Losing scenario for the long put (S_T = ₹475 at expiry)",
              detail:
                "Put intrinsic value = max(0, ₹480 − ₹475) = ₹5 per unit (₹500 per lot). Because ₹10 per unit was paid upfront, net profit or loss = (₹5 − ₹10) × 100 = −₹500 per lot.",
            },
            {
              label: "Full premium loss scenario for the long call (S_T = ₹510 at expiry)",
              detail:
                "Call intrinsic value = max(0, ₹510 − ₹520) = ₹0. The call expires worthless, losing −₹12 × 100 = −₹1,200 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "Even when Palar Steels fell to ₹475—below the ₹480 put strike—the long put still lost ₹500 per lot because the ₹5 intrinsic value was less than the ₹10 premium paid. Meanwhile, the ₹520 call lost 100% of its ₹1,200 cost at ₹510 despite the underlying being above its initial ₹500 price.",
        },
      ],
    },
    {
      heading: "Common pitfalls in option buying",
      blocks: [
        {
          type: "paragraph",
          text: "Option buyers often focus on capped downside in rupees while overlooking how easily full-premium losses occur.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Ignoring the breakeven hurdle:** Crossing the strike price is not enough for net profit; the underlying must pass strike plus call premium (or fall below strike minus put premium) at expiry.",
            "**Underestimating time decay:** Extrinsic value erodes as expiry approaches, so a slow or late move can leave an option with little or no value.",
            "**Multiplying by lot size late:** Always check total rupee outlay and loss across the full contract lot size before entering.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Option buying",
      definition:
        "Entering an options contract as the buyer by paying a premium upfront in exchange for the right, without obligation, to buy or sell under the contract terms.",
    },
    {
      term: "Long call",
      definition:
        "Buying a call option, giving the right to buy the underlying asset at the strike price on or before expiry.",
    },
    {
      term: "Long put",
      definition:
        "Buying a put option, giving the right to sell the underlying asset at the strike price on or before expiry.",
    },
    {
      term: "Premium",
      definition:
        "The price paid by an option buyer to an option seller for the rights granted by the option contract.",
    },
    {
      term: "Margin",
      definition:
        "Collateral required from derivative sellers or futures traders to cover potential losses, whereas standalone option buyers pay the option premium upfront.",
    },
  ],
  commonMistakes: [
    "Assuming an option buyer makes a net profit simply because the underlying moves past the strike price without clearing the breakeven level.",
    "Treating capped option premium loss as a reason to ignore position sizing, since losing 100% of the premium on multiple trades adds up.",
    "Assuming uncovered option sellers face the same capped loss as option buyers, when sellers can face losses far exceeding collected premium and initial margin.",
    "Forgetting to multiply per-unit premiums and payoffs by the lot size.",
  ],
  keyTakeaways: [
    "Option buying gives the right—not the obligation—to buy (call) or sell (put) at the strike price on or before expiry in exchange for the premium paid.",
    "Long call breakeven at expiry is strike plus call premium; long put breakeven at expiry is strike minus put premium.",
    "Standalone option buyers risk up to the premium paid, whereas uncovered option sellers and futures traders can lose more than collected premium or initial margin.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does buying a long put option give the buyer?",
      options: [
        "The right, but not the obligation, to sell the underlying asset at the strike price on or before expiry",
        "The obligation to buy the underlying asset at any price above the strike",
        "A guaranteed cash payout regardless of the underlying price",
        "Ownership of the company's voting shares without an expiry date",
      ],
      correctIndex: 0,
      explanation:
        "A long put gives the buyer the right—without an obligation—to sell the underlying at the strike price on or before expiry.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a ₹350 put option for ₹14 per unit. What is the put's breakeven price at expiry before charges?",
      options: ["₹364", "₹336", "₹350", "₹322"],
      correctIndex: 1,
      explanation:
        "Long put breakeven at expiry is strike minus put premium: ₹350 − ₹14 = ₹336.",
    },
    {
      question:
        "Using the same ₹350 put bought at ₹14 per unit on a hypothetical lot of 100 units, if the share closes at ₹342 at expiry, what is the net profit or loss per lot before charges?",
      options: ["+₹800", "−₹600", "+₹600", "−₹1,400"],
      correctIndex: 1,
      explanation:
        "Put intrinsic value at ₹342 is ₹350 − ₹342 = ₹8 per unit. Subtracting the ₹14 premium gives −₹6 per unit, or −₹600 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹9 per unit. If the option expires out of the money with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹9", "−₹900", "−₹90"],
      correctIndex: 2,
      explanation:
        "An out-of-the-money call expires with zero intrinsic value, losing the full ₹9 × 100 = −₹900 per lot.",
    },
    {
      question:
        "A long call is bought at a strike of ₹800 for ₹25 per unit. What is its breakeven price at expiry before charges?",
      options: ["₹775", "₹825", "₹800", "₹850"],
      correctIndex: 1,
      explanation:
        "Long call breakeven at expiry is strike plus call premium: ₹800 + ₹25 = ₹825.",
    },
  ],
  faqs: [
    {
      question: "Why can a long option buyer lose money even when the underlying moves in the expected direction?",
      answer:
        "If the underlying moves only modestly—stopping short of the breakeven price at expiry or moving too slowly before time value erodes—the option's value can end up below the premium paid.",
    },
    {
      question: "Does buying an option require margin like selling an option does?",
      answer:
        "Option buyers pay the upfront option premium for their position, whereas uncovered option sellers and futures traders post margin collateral to cover potential losses on their obligations. Check NSE, BSE, SEBI, or your broker for current rules.",
    },
  ],
  related: [],
};