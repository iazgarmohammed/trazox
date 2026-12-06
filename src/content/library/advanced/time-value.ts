import type { Lesson } from "@/content/types";

export const timeValueExplained: Lesson = {
  slug: "time-value-explained",
  title: "Time Value Explained",
  description:
    "Learn how option time value (extrinsic value) works as expiry nears, calculate payoffs per unit and per lot, and see leverage and loss risks.",
  intro:
    "In options trading, time value—commonly discussed as extrinsic value—is the portion of an option's premium above its immediate intrinsic value, reflecting remaining time until expiry and expected price movement. Because time value erodes toward zero as expiration approaches, understanding how time value behaves helps explain why time affects buyers and sellers differently. This lesson covers time value mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "time-value",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain what option time value (extrinsic value) is and how it relates to intrinsic value, option premium, and remaining time to expiry.",
    "Calculate time value, breakeven price, and net profit or loss per unit and per hypothetical lot.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where an option loses part or all of its premium as time passes or at expiry.",
  ],
  sections: [
    {
      heading: "What time value means in options",
      blocks: [
        {
          type: "paragraph",
          text: "In options markets, **time value**—also referred to as **extrinsic value**—is the part of an option's **premium** above its **intrinsic value**. While intrinsic value reflects immediate exercise value relative to the **strike price** (floored at zero), time value reflects the remaining window until the **expiry date** and expectations of price movement before expiration.",
        },
        {
          type: "paragraph",
          text: "As the expiry date draws closer, time value erodes toward zero, reaching zero at expiration. This erosion affects standalone long option buyers as a headwind when price moves slowly or stays flat, while option sellers receive the premium upfront and face obligations if the underlying moves sharply against their short position.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract terms and market rules vary",
          text: "Expiry schedules, lot sizes, strike intervals, margin requirements, settlement rules, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options and futures are leveraged instruments because a relatively small premium or **margin** deposit controls exposure to a larger notional contract value. Time erosion combined with leverage can cause an option buyer to lose a large share—or 100%—of the premium paid even without a steep drop in the underlying asset.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying moves sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller or futures trader faces heavy adverse losses when prices move sharply against them.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Holding an option until or near expiry does not guarantee a net profit, and collecting a premium does not eliminate sharp loss potential. Nothing in this lesson is a recommendation to buy, sell, or trade any option or strategy.",
        },
      ],
    },
    {
      heading: "Time value formula and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Ignoring brokerage, taxes, and exchange fees, time value (extrinsic value) per unit equals the option premium minus intrinsic value. At expiry, a long call's net profit or loss per unit equals its expiry intrinsic value minus the call premium paid.",
        },
        {
          type: "formula",
          name: "Time value (extrinsic value) per unit",
          expression: "Time value = Premium − max(0, S − K)",
          variables: [
            { symbol: "Premium", meaning: "Market price of the call option per unit, in rupees" },
            { symbol: "S", meaning: "Current underlying asset price, in rupees" },
            { symbol: "K", meaning: "Strike price of the call option, in rupees" },
          ],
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
          title: "Time value erosion and expiry loss on hypothetical Palar Agro Ltd",
          scenario:
            "Hypothetical Palar Agro Ltd trades at ₹300. Assume a hypothetical lot of 100 units. A trader buys 1 lot of a ₹300 call option at a premium of ₹14 per unit (₹1,400 upfront outlay). Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Initial intrinsic value and time value at ₹300 spot",
              detail:
                "Intrinsic value = max(0, ₹300 − ₹300) = ₹0 per unit. Time value = ₹14 − ₹0 = ₹14 per unit (100% of the ₹1,400 premium is time value). Breakeven at expiry = ₹300 + ₹14 = ₹314.",
            },
            {
              label: "Partial time value erosion before expiry (premium falls from ₹14 to ₹6)",
              detail:
                "If Palar Agro is still at ₹300 closer to expiry and the call trades at ₹6 per unit, time value has fallen by ₹8 per unit, or −₹8 × 100 = −₹800 per lot on paper if closed at ₹6.",
            },
            {
              label: "Full time value loss at expiry if share stays at ₹300 (S_T = ₹300)",
              detail:
                "At expiry, time value is ₹0 and intrinsic value is max(0, ₹300 − ₹300) = ₹0. The option expires worthless, producing a net loss of −₹14 × 100 = −₹1,400 per lot (100% of premium paid).",
            },
            {
              label: "Favourable rally scenario at expiry (S_T = ₹325)",
              detail:
                "At ₹325, time value is ₹0 and intrinsic value is max(0, ₹325 − ₹300) = ₹25 per unit. Net profit = (₹25 − ₹14) × 100 = +₹1,100 per lot.",
            },
          ],
          interpretation:
            "Because the ₹300 call started with ₹14 of time value per unit, staying flat at ₹300 into expiry erased all ₹1,400 of the buyer's premium. By contrast, an uncovered seller of that ₹300 call at ₹14 would keep ₹1,400 at ₹300 expiry but face a (₹360 − ₹300) × 100 − ₹1,400 = −₹4,600 loss if Palar Agro surged to ₹360.",
        },
      ],
    },
    {
      heading: "Common pitfalls around option time value",
      blocks: [
        {
          type: "paragraph",
          text: "Treating time value casually often leads traders to misjudge how quickly option premiums can shrink or how sharp a price move must be.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Assuming flat prices preserve option value:** An option with high time value can still lose value or expire worthless if the underlying price goes nowhere.",
            "**Ignoring remaining days to expiry:** Shorter time windows leave less room for a slow move in the underlying to overcome the premium paid.",
            "**Assuming short-option time decay eliminates tail risk:** Collecting time value does not prevent large or theoretically uncapped losses if the underlying moves sharply against a short option.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Time value",
      definition:
        "In options trading, the extrinsic portion of an option's premium above intrinsic value, reflecting remaining time to expiry and expected price movement.",
    },
    {
      term: "Extrinsic value",
      definition:
        "The portion of an option's market premium above its immediate intrinsic value, eroding toward zero by expiry.",
    },
    {
      term: "Intrinsic value",
      definition:
        "The immediate exercise value of an option based on underlying price versus strike price, floored at zero.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Assuming a long option will hold its value if the underlying share price stays unchanged rather than moving past breakeven.",
    "Forgetting that option time value erodes to zero at expiration.",
    "Underestimating how uncovered option sellers can lose more than the premium collected and initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit premiums and payoffs by the lot size.",
  ],
  keyTakeaways: [
    "Option time value (extrinsic value) is the portion of option premium above intrinsic value and erodes toward zero as expiry approaches.",
    "A long option can lose part or all of its premium even when the underlying does not fall, if price movement is too small or too late.",
    "Long option buyers risk up to the premium paid, whereas uncovered option sellers and futures traders can lose more than collected premium or initial margin.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is time value (extrinsic value) in an option's market price?",
      options: [
        "The portion of the option's premium above its intrinsic value, reflecting remaining time and expected price movement",
        "The guaranteed cash profit paid at expiry regardless of price",
        "The fixed brokerage fee charged on every contract",
        "The total number of shares in a company's index",
      ],
      correctIndex: 0,
      explanation:
        "Time value (extrinsic value) is the part of an option's premium above intrinsic value that erodes toward zero as expiry approaches.",
    },
    {
      question:
        "A call option has a strike price of ₹600 and trades at ₹22 per unit when the underlying share is at ₹610. What is its time value (extrinsic value) per unit?",
      options: ["₹10", "₹12", "₹22", "₹32"],
      correctIndex: 1,
      explanation:
        "Intrinsic value is ₹610 − ₹600 = ₹10. Time value is premium minus intrinsic value: ₹22 − ₹10 = ₹12 per unit.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹18 per unit. If the option expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹18", "−₹1,800", "−₹180"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹18 × 100 = −₹1,800 per lot.",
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
        "What happens to an option's time value (extrinsic value) as the expiry date arrives?",
      options: [
        "It erodes to zero at expiry",
        "It doubles regardless of the underlying price",
        "It becomes equal to the contract lot size",
        "It prevents a long option from expiring worthless",
      ],
      correctIndex: 0,
      explanation:
        "Extrinsic (time) value erodes toward zero as expiration approaches and is zero at expiry.",
    },
    {
      question:
        "A long call is bought at a strike of ₹250 for ₹10 per unit. What is the breakeven price at expiry before charges?",
      options: ["₹240", "₹260", "₹250", "₹270"],
      correctIndex: 1,
      explanation:
        "Long call breakeven at expiry is strike plus call premium paid: ₹250 + ₹10 = ₹260.",
    },
  ],
  faqs: [
    {
      question: "Why does time value decay matter even if I do not plan to hold an option until expiry?",
      answer:
        "Because market option prices reflect remaining time and expected movement before expiry, erosion of time value can reduce an option's market price during the life of the trade even if the underlying price does not drop.",
    },
    {
      question: "Can a long option with time value still lose 100% of its cost?",
      answer:
        "Yes. If the underlying asset does not finish past the strike price at expiry, intrinsic value is zero and time value is zero, resulting in a 100% loss of the premium paid.",
    },
  ],
  related: [],
};