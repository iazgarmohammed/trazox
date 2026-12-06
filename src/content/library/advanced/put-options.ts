import type { Lesson } from "@/content/types";

export const putOptionsExplained: Lesson = {
  slug: "put-options-explained",
  title: "Put Options Explained",
  description:
    "Learn how put options work, calculate buyer and seller payoffs per unit and per lot, and see leverage and loss risks.",
  intro:
    "A put option is a contract tied to an underlying asset such as a share or market index. It gives the buyer the right, without the obligation, to sell at a set strike price on or before expiry, while placing obligations on the seller. This lesson covers put mechanics, payoff maths, breakeven levels, and where losses occur.",
  level: "advanced",
  module: "put-options",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define a put option and distinguish the rights and obligations of the buyer and seller.",
    "Calculate intrinsic value, extrinsic value, payoff, and net profit or loss per unit and per hypothetical lot.",
    "Explain how leverage works in put options and identify clearly who can lose more than the premium or initial margin.",
    "Work through scenarios where a put option loses money or expires worthless.",
  ],
  sections: [
    {
      heading: "How a put option works",
      blocks: [
        {
          type: "paragraph",
          text: "A **put option** gives the buyer the right, but not the obligation, to sell a specified quantity of an **underlying asset** at a predetermined **strike price** on or before a set **expiry date**. To acquire this right, the buyer pays an upfront price called the **premium** to the option seller, also known as the **option writer**.",
        },
        {
          type: "paragraph",
          text: "The buyer and seller hold asymmetric positions. The buyer chooses whether to exercise the right if advantageous, and can let the option lapse if the market price stays above the strike price. The seller receives the premium upfront and takes on the obligation to meet the contract terms if assigned or settled in the money.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**In-the-money (ITM) put:** The underlying price is below the strike price, so the option has positive **intrinsic value**.",
            "**At-the-money (ATM) put:** The underlying price is equal or very close to the strike price.",
            "**Out-of-the-money (OTM) put:** The underlying price is above the strike price, so intrinsic value is zero.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract specifications change over time",
          text: "Lot sizes, strike intervals, margin requirements, expiry schedules, and transaction costs vary across contracts and are updated periodically by exchanges and regulators. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Intrinsic value, extrinsic value, and seller loss risk",
      blocks: [
        {
          type: "paragraph",
          text: "A put option's premium consists of **intrinsic value**—the immediate value if exercised relative to the strike price, floored at zero—plus **extrinsic value** (time value), which reflects remaining time until expiry and expected price movement. As expiry approaches, extrinsic value erodes toward zero.",
        },
        {
          type: "formula",
          name: "Put intrinsic value",
          expression: "Intrinsic value = max(0, K − S)",
          variables: [
            { symbol: "K", meaning: "Strike price of the put option, in rupees" },
            { symbol: "S", meaning: "Current or expiry price of the underlying asset, in rupees" },
          ],
        },
        {
          type: "paragraph",
          text: "Put options are leveraged instruments because a relatively small premium or **margin** deposit controls exposure to a larger notional value of the underlying asset. Who can lose more than the premium or initial margin? A standalone long put buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying moves sharply against the position and margin calls go unmet. An uncovered put writer faces heavy losses if the share price drops sharply toward zero (capped per unit only by strike minus premium received), while an uncovered call writer faces theoretically unlimited loss because a share price has no upper ceiling.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A put option does not guarantee profit even when the underlying asset falls. Nothing in this lesson is a recommendation to buy, sell, or trade any option or strategy.",
        },
      ],
    },
    {
      heading: "Payoff formulas, breakeven, and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "At expiry, ignoring brokerage, taxes, and exchange fees, a long put's net profit or loss per unit equals its expiry intrinsic value minus the put premium paid. A short put's net profit or loss per unit equals the put premium collected minus the put's expiry intrinsic value.",
        },
        {
          type: "formula",
          name: "Long put net profit and breakeven at expiry",
          expression: "Long put net profit = max(0, K − S_T) − P_p;  Breakeven = K − P_p",
          variables: [
            { symbol: "K", meaning: "Strike price of the put option, in rupees" },
            { symbol: "S_T", meaning: "Underlying price at expiry, in rupees" },
            { symbol: "P_p", meaning: "Put premium paid per unit for the put option, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Short put net profit at expiry",
          expression: "Short put net profit = P_p − max(0, K − S_T)",
          variables: [
            { symbol: "P_p", meaning: "Put premium received per unit for selling the put option, in rupees" },
            { symbol: "K", meaning: "Strike price of the put option, in rupees" },
            { symbol: "S_T", meaning: "Underlying price at expiry, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Buying a put on hypothetical Penna Cement Ltd",
          scenario:
            "Hypothetical Penna Cement Ltd trades at ₹500. Assume a hypothetical lot of 100 units. A trader buys 1 lot of a ₹480 put option at a premium of ₹11 per unit. Ignore brokerage, taxes, and other charges.",
          steps: [
            {
              label: "Total upfront premium paid per lot (100 units)",
              detail: "₹11 × 100 units = ₹1,100. This ₹1,100 is the maximum loss for the standalone put buyer.",
            },
            {
              label: "Breakeven price at expiry",
              detail: "₹480 − ₹11 = ₹469 per unit. The share must close below ₹469 at expiry for the buyer to make a net profit before charges.",
            },
            {
              label: "Favourable expiry scenario (S_T = ₹450)",
              detail: "Intrinsic value = max(0, ₹480 − ₹450) = ₹30 per unit. Net profit per unit = ₹30 − ₹11 = ₹19. Per lot of 100 units = ₹19 × 100 = +₹1,900.",
            },
            {
              label: "Losing expiry scenario (S_T = ₹474)",
              detail: "At ₹474, intrinsic value is max(0, ₹480 − ₹474) = ₹6 per unit (₹600 per lot). Because ₹11 per unit was paid upfront, net profit or loss = (₹6 − ₹11) × 100 = −₹500 per lot. If the share instead closed at ₹485, intrinsic value would be ₹0 and the buyer would lose the full −₹1,100 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "Even when Penna Cement fell from ₹500 to ₹474—below the ₹480 strike—the long put buyer still lost ₹500 per lot because the ₹6 intrinsic value did not cover the ₹11 premium paid. Meanwhile, an uncovered seller of that ₹480 put at ₹11 would lose (₹480 − ₹430) × 100 − ₹1,100 = ₹3,900 per lot if the share dropped sharply to ₹430.",
        },
      ],
    },
    {
      heading: "Risks and limits of put options",
      blocks: [
        {
          type: "paragraph",
          text: "A put option is shaped by time, price movement relative to the strike, and contract obligations.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Falling short of breakeven:** A share can drop below the put strike yet still end above strike minus premium, leaving a net loss for the put buyer.",
            "**Time decay:** Extrinsic value erodes toward zero as expiry approaches, hurting long puts if the drop arrives too slowly.",
            "**Uncovered put seller downside:** Writing puts without a hedge exposes the seller to steep losses if the underlying falls sharply.",
          ],
        },
        {
          type: "table",
          caption: "Summary of long put and uncovered short put at expiry (before charges)",
          headers: ["Feature", "Long put buyer", "Uncovered short put seller"],
          rows: [
            ["Upfront cash flow", "Pays premium", "Receives premium; posts margin"],
            ["Maximum profit", "(Strike − ₹0 − premium) × lot size (if price reaches ₹0)", "Put premium received × lot size"],
            ["Maximum loss", "Put premium paid × lot size", "Large; up to (strike − premium received) × lot size if price reaches ₹0"],
            ["Breakeven price", "Strike − premium", "Strike − premium"],
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Put option",
      definition:
        "An options contract giving the buyer the right, but not the obligation, to sell the underlying asset at a set strike price on or before expiry.",
    },
    {
      term: "Strike price",
      definition:
        "The fixed price per unit at which the underlying asset can be bought or sold under the option contract.",
    },
    {
      term: "Premium",
      definition:
        "The market price per unit of the option contract paid by the buyer and received by the seller.",
    },
    {
      term: "Intrinsic value",
      definition:
        "The immediate exercise value of a put option, equal to max(0, strike price − underlying price).",
    },
    {
      term: "Extrinsic value",
      definition:
        "The portion of an option's premium above its intrinsic value, driven by remaining time to expiry and expected volatility.",
    },
    {
      term: "Margin",
      definition:
        "Collateral deposited with a broker or clearing house to cover potential losses on derivative positions.",
    },
  ],
  commonMistakes: [
    "Assuming any drop in the underlying share makes a long put profitable, even if the share stays above the strike or above strike minus premium.",
    "Ignoring time decay when holding a put option while the underlying moves slowly.",
    "Assuming uncovered put writing has small downside risk, when a sharp drop can create losses far exceeding the premium collected and initial margin.",
    "Forgetting to multiply per-unit premiums and payoffs by the lot size.",
  ],
  keyTakeaways: [
    "A put option gives the buyer the right—not the obligation—to sell at the strike price on or before expiry.",
    "Put intrinsic value is max(0, strike price − underlying price), and long put breakeven at expiry is strike minus premium paid.",
    "Long put buyers risk up to the premium paid, whereas uncovered short put sellers and futures traders can lose more than collected premium or initial margin.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What right does buying a put option give the holder?",
      options: [
        "The right, but not the obligation, to sell the underlying asset at the strike price on or before expiry",
        "The obligation to buy the underlying asset at any price above the strike",
        "The right to collect fixed interest regardless of price movement",
        "A share certificate with no expiry date",
      ],
      correctIndex: 0,
      explanation:
        "A put buyer holds the right—without an obligation—to sell the underlying asset at the strike price on or before expiry.",
    },
    {
      question:
        "A put option has a strike price of ₹550 and a premium of ₹16 per unit. What is the breakeven price at expiry for a long put buyer before charges?",
      options: ["₹566", "₹534", "₹550", "₹518"],
      correctIndex: 1,
      explanation:
        "Long put breakeven at expiry is strike minus put premium: ₹550 − ₹16 = ₹534.",
    },
    {
      question:
        "Using a hypothetical lot of 100 units, a trader buys a put at ₹12 per unit. What is the maximum loss for the standalone put buyer before charges?",
      options: ["₹12", "−₹120", "−₹1,200", "₹0"],
      correctIndex: 2,
      explanation:
        "Maximum loss for a standalone long put buyer before charges is the total premium paid: −₹12 × 100 = −₹1,200 per lot.",
    },
    {
      question:
        "The underlying share trades at ₹420 and a put option has a strike price of ₹400. What is the put's intrinsic value per unit?",
      options: ["₹20", "−₹20", "₹0", "₹400"],
      correctIndex: 2,
      explanation:
        "Put intrinsic value is max(0, K − S) = max(0, ₹400 − ₹420) = ₹0 because ₹420 is above the ₹400 strike.",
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
        "A trader buys 1 hypothetical lot of 100 units of a ₹300 put for ₹10 per unit. If the share closes at ₹294 at expiry, what is the net profit or loss per lot before charges?",
      options: ["+₹600", "−₹400", "+₹400", "−₹1,000"],
      correctIndex: 1,
      explanation:
        "Put intrinsic value at ₹294 is ₹300 − ₹294 = ₹6 per unit. Subtracting the ₹10 premium gives −₹4 per unit, or −₹400 per lot.",
    },
  ],
  faqs: [
    {
      question: "How is a put option different from selling a stock short in the cash market?",
      answer:
        "Buying a put option pays a premium for a right to sell at the strike price with loss on the option capped at the premium paid, whereas shorting shares directly involves borrowing or selling shares without an option contract and carries different margin and price-rise risks.",
    },
    {
      question: "Why can a long put lose money even if the underlying price falls?",
      answer:
        "If the underlying falls by less than the premium paid below the strike at expiry—or moves too slowly before extrinsic value decays—the option's value can end up below the initial premium.",
    },
  ],
  related: [],
};