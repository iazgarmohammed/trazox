import type { Lesson } from "@/content/types";

export const expiryBehaviourExplained: Lesson = {
  slug: "expiry-behaviour-explained",
  title: "Expiry Behaviour Explained",
  description:
    "Learn how options behave near expiry, how time decay and payoff work at expiration, and where leveraged positions can lose money.",
  intro:
    "As an option approaches expiry, its pricing mechanics shift noticeably. Remaining time shrinks toward zero, extrinsic value fades, and small price moves near expiration can have an outsized impact on option values. This lesson covers expiry behaviour, payoff calculations per unit and per lot, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "expiry-behaviour",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Describe how option value and sensitivity behave as the expiry date approaches.",
    "Calculate expiry payoff, net profit or loss, and breakeven per unit and per hypothetical lot for call and put positions.",
    "Identify who can lose more than the premium or margin in leveraged derivative positions near or at expiry.",
    "Examine scenarios where a position loses money or expires worthless around expiry.",
  ],
  sections: [
    {
      heading: "What happens to options near expiry",
      blocks: [
        {
          type: "paragraph",
          text: "Every option contract has a fixed **expiry date**, after which the contract ceases to exist. As expiry gets closer, the **time to expiry** shortens and the **extrinsic value**—the portion of the option premium above **intrinsic value**—erodes toward zero. At expiration, an option's intrinsic value determines its settlement value, while any remaining time value disappears.",
        },
        {
          type: "paragraph",
          text: "Near expiry, out-of-the-money options with no intrinsic value face steep loss of remaining time value if the underlying asset does not move decisively in their favour. Meanwhile, options trading right near the strike price can experience rapid percentage swings in premium when the underlying fluctuates around that strike.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Expiry rules and contract terms vary",
          text: "Expiry schedules, settlement mechanics, lot sizes, margin rules, and transaction charges vary by contract and change over time. Check NSE, BSE, SEBI, or your broker for current contract specifications.",
        },
      ],
    },
    {
      heading: "Leverage, loss exposure, and seller risk",
      blocks: [
        {
          type: "paragraph",
          text: "Options are leveraged instruments because a relatively small premium controls a larger notional value of the underlying asset. A small percentage change in the underlying can translate into a much larger percentage gain or loss on the option premium.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or margin? An option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts **margin**, yet can lose far more than the premium received—and potentially more than initial margin if the underlying gaps sharply against the position and margin calls are not met. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller faces large losses if the share drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Expiry behaviour is a set of structural tendencies, not a guaranteed path to profit. Nothing in this lesson is a recommendation to buy or sell any option or strategy.",
        },
      ],
    },
    {
      heading: "Expiry payoff maths and worked examples",
      blocks: [
        {
          type: "paragraph",
          text: "At expiry, ignoring transaction charges, a long call's payoff is the greater of zero or the expiry price minus the strike price, and a long put's payoff is the greater of zero or the strike price minus the expiry price. Subtracting the premium paid gives net profit or loss per unit.",
        },
        {
          type: "formula",
          name: "Long call net profit and breakeven at expiry",
          expression: "Net profit = max(0, S_T − K) − P_c;  Breakeven = K + P_c",
          variables: [
            { symbol: "S_T", meaning: "Underlying price at expiry, in rupees" },
            { symbol: "K", meaning: "Strike price of the option, in rupees" },
            { symbol: "P_c", meaning: "Call premium paid per unit, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Long put net profit and breakeven at expiry",
          expression: "Net profit = max(0, K − S_T) − P_p;  Breakeven = K − P_p",
          variables: [
            { symbol: "S_T", meaning: "Underlying price at expiry, in rupees" },
            { symbol: "K", meaning: "Strike price of the option, in rupees" },
            { symbol: "P_p", meaning: "Put premium paid per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Expiry payoff on hypothetical Dakshin Energy Ltd",
          scenario:
            "Hypothetical Dakshin Energy Ltd trades at ₹300. Assume a hypothetical lot of 100 units. A trader buys 1 lot of a ₹300 call option for ₹9 per unit and 1 lot of a ₹290 put option for ₹6 per unit as separate positions. Ignore brokerage, taxes, and other charges.",
          steps: [
            {
              label: "Upfront cost per lot (100 units)",
              detail: "Call outlay = ₹9 × 100 = ₹900. Put outlay = ₹6 × 100 = ₹600.",
            },
            {
              label: "Breakeven prices at expiry",
              detail: "Call breakeven = ₹300 + ₹9 = ₹309. Put breakeven = ₹290 − ₹6 = ₹284.",
            },
            {
              label: "Scenario A (S_T = ₹318 at expiry)",
              detail: "For the ₹300 call: payoff = max(0, ₹318 − ₹300) = ₹18 per unit; net profit = ₹18 − ₹9 = ₹9 per unit, or ₹9 × 100 = ₹900 per lot. For the ₹290 put: payoff = max(0, ₹290 − ₹318) = ₹0; net loss = −₹6 × 100 = −₹600 per lot.",
            },
            {
              label: "Scenario B (Loss scenario: S_T = ₹295 at expiry)",
              detail: "At ₹295, the ₹300 call has payoff max(0, ₹295 − ₹300) = ₹0 and loses ₹9 × 100 = −₹900 per lot (100% of premium paid). The ₹290 put also has payoff max(0, ₹290 − ₹295) = ₹0 and loses ₹6 × 100 = −₹600 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In Scenario B, when the share settles at ₹295 at expiry, both the ₹300 call and the ₹290 put expire worthless, causing a 100% loss of the premium paid on each separate position. Meanwhile, an uncovered seller of a ₹300 call at ₹9 would lose (₹318 − ₹300) − ₹9 = ₹9 per unit (₹900 per lot) in Scenario A—or even more if the share spiked higher.",
        },
      ],
    },
    {
      heading: "Common pitfalls near expiry",
      blocks: [
        {
          type: "paragraph",
          text: "Trading close to expiry amplifies timing risk. Small delays or minor price misses around the strike can turn an expected gain into a full loss of premium or a sharp adverse move for an uncovered seller.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Buying short-dated options without enough move:** If the underlying does not pass the breakeven level before expiry, extrinsic value vanishes and the buyer can lose the entire premium.",
            "**Pinning around a strike:** Prices hovering near a strike price around expiry can create sharp back-and-forth option price swings.",
            "**Underestimating gap risk on short legs:** Uncovered sellers face rapid adverse moves if the underlying jumps past their strike.",
          ],
        },
        {
          type: "table",
          caption: "Expiry summary for long call and long put positions (before charges)",
          headers: ["Position", "Expiry payoff per unit", "Breakeven at expiry", "Maximum loss for buyer"],
          rows: [
            ["Long call", "max(0, S_T − K)", "K + P_c", "P_c × lot size"],
            ["Long put", "max(0, K − S_T)", "K − P_p", "P_p × lot size"],
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Expiry date",
      definition:
        "The scheduled final day on which an option contract remains valid before expiring or settling.",
    },
    {
      term: "Time to expiry",
      definition:
        "The remaining time period from the current moment until the contract's expiry date.",
    },
    {
      term: "Extrinsic value",
      definition:
        "The portion of an option's price above its intrinsic value, driven mainly by time remaining until expiry and expected price volatility.",
    },
    {
      term: "Intrinsic value",
      definition:
        "The immediate exercise value of an option relative to the underlying price, floored at zero.",
    },
    {
      term: "Margin",
      definition:
        "Collateral deposited with a broker or clearing corporation to cover potential losses on derivative positions.",
    },
  ],
  commonMistakes: [
    "Holding an out-of-the-money option into expiry expecting time value to recover when remaining time is running out.",
    "Assuming a small move in the right direction guarantees profit at expiry when the underlying stops short of the breakeven price.",
    "Forgetting that uncovered short options can lose more than the premium collected and potentially more than initial margin on sharp price jumps.",
    "Calculating per-unit payoff and forgetting to multiply by the lot size to see total rupee impact.",
  ],
  keyTakeaways: [
    "As expiry approaches, extrinsic value erodes toward zero and options near the strike can swing sharply.",
    "At expiry, option payoff depends on intrinsic value relative to the strike price, minus any premium paid or plus any premium received.",
    "Option buyers risk up to the premium paid, while uncovered sellers can lose far more than the premium received.",
    "Always check current contract rules with NSE, BSE, SEBI, or your broker before trading.",
  ],
  quiz: [
    {
      question:
        "What happens to an option's extrinsic value as the expiry date approaches, holding other factors constant?",
      options: [
  "It increases steadily toward expiry",
  "It erodes toward zero at expiry",
  "It becomes equal to the underlying share price",
   "It remains constant until the expiry date",
],
      correctIndex: 1,
      explanation:
        "Extrinsic value reflects remaining time and expected movement, so it erodes toward zero as expiry arrives.",
    },
    {
      question:
        "A long call has a strike price of ₹400 and a premium of ₹15 per unit. If the underlying closes at ₹425 at expiry, what is the net profit per unit before charges?",
      options: ["₹10", "₹25", "₹40", "−₹15"],
      correctIndex: 0,
      explanation:
        "Payoff at expiry is ₹425 − ₹400 = ₹25. Subtracting the ₹15 premium paid gives ₹10 per unit. ₹25 omits the premium paid.",
    },
    {
      question:
        "A long put has a strike price of ₹500 and a premium of ₹20 per unit. What is the breakeven price at expiry before charges?",
      options: ["₹520", "₹480", "₹500", "₹460"],
      correctIndex: 1,
      explanation:
        "Long put breakeven at expiry is strike minus premium: ₹500 − ₹20 = ₹480. Adding ₹20 gives ₹520, which is the wrong direction.",
    },
    {
      question:
        "Assume a hypothetical lot of 100 units and a long put bought at ₹11 per unit. If the underlying closes above the strike at expiry, what is the net loss per lot before charges?",
      options: ["₹0", "−₹110", "−₹1,100", "−₹11"],
      correctIndex: 2,
      explanation:
        "Above the strike at expiry, the put expires with zero payoff and loses the full ₹11 × 100 units = −₹1,100 per lot.",
    },
    {
      question:
        "Which market participant can face losses exceeding the premium collected if the underlying gaps sharply against the position?",
      options: [
        "A long call buyer",
        "A long put buyer",
        "An uncovered option seller",
        "An investor holding cash",
      ],
      correctIndex: 2,
      explanation:
        "Uncovered option sellers collect a limited premium upfront but face large or theoretically uncapped losses if the market moves sharply against them.",
    },
    {
      question:
        "If a call option has a strike price of ₹750 and the underlying closes at ₹740 at expiry, what is the call's expiry payoff per unit?",
      options: ["₹10", "−₹10", "₹0", "₹740"],
      correctIndex: 2,
      explanation:
        "Call expiry payoff is max(0, S_T − K). Since ₹740 is below ₹750, the payoff is ₹0.",
    },
  ],
  faqs: [
    {
      question: "Why can option prices move rapidly near expiry?",
      answer:
        "With very little time left, small changes in the underlying price around a strike price can quickly shift an option between expiring worthless and finishing in the money.",
    },
    {
      question: "Does an option buyer ever lose more than the premium paid on the option?",
      answer:
        "For a standalone long option position, the buyer's loss on that option contract is capped at the premium paid upfront, excluding transaction costs.",
    },
  ],
  related: [],
};