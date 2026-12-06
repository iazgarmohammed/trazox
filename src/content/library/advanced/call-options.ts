import type { Lesson } from "@/content/types";

export const callOptionsExplained: Lesson = {
  slug: "call-options-explained",
  title: "Call Options Explained",
  description:
    "Understand how call options work, calculate buyer and seller payoffs per unit and per lot, and see how leverage and loss risk differ.",
  intro:
    "A call option is a contract tied to an underlying asset such as a share or market index. It gives the buyer the right, without the obligation, to buy at a set price before or at expiry, while placing obligations on the seller. This lesson covers call mechanics, payoff maths, breakeven levels, and where losses occur.",
  level: "advanced",
  module: "call-options",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define a call option and distinguish the rights and obligations of the buyer and seller.",
    "Calculate intrinsic value, time value, payoff, and net profit or loss per unit and per hypothetical lot.",
    "Explain how leverage works in call options and identify who can lose more than the premium or margin.",
    "Work through scenarios where a call option loses money or expires worthless.",
  ],
  sections: [
    {
      heading: "How a call option works",
      blocks: [
        {
          type: "paragraph",
          text: "A **call option** gives the buyer the right, but not the obligation, to buy a specified quantity of an **underlying asset** at a predetermined **strike price** on or before a set **expiry date**. To acquire this right, the buyer pays an upfront price called the **premium** to the option seller, also known as the **option writer**.",
        },
        {
          type: "paragraph",
          text: "The buyer and seller hold asymmetric positions. The buyer chooses whether to exercise the right if it is advantageous, and can walk away if the market price stays below the strike price. The seller receives the premium upfront and takes on the obligation to meet the contract terms if assigned, which is why exchanges require margin collateral from sellers.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**In-the-money (ITM) call:** The underlying price is above the strike price, so the option has positive **intrinsic value**.",
            "**At-the-money (ATM) call:** The underlying price is equal or very close to the strike price.",
            "**Out-of-the-money (OTM) call:** The underlying price is below the strike price, so intrinsic value is zero.",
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
      heading: "Intrinsic value, time value, and leverage",
      blocks: [
        {
          type: "paragraph",
          text: "A call option's premium can be viewed as **intrinsic value**—the immediate value if exercised at the current spot price—plus **time value** (or extrinsic value), which reflects the remaining time until expiry and expectations of price movement. As expiry approaches, time value erodes toward zero, leaving only intrinsic value at expiration.",
        },
        {
          type: "formula",
          name: "Call intrinsic value",
          expression: "Intrinsic value = max(0, S − K)",
          variables: [
            { symbol: "S", meaning: "Current or expiry price of the underlying asset, in rupees" },
            { symbol: "K", meaning: "Strike price of the call option, in rupees" },
          ],
        },
        {
          type: "paragraph",
          text: "Call options are leveraged derivatives because a relatively small premium controls exposure to a larger notional value of the underlying asset. A percentage move in the underlying can produce a much larger percentage gain or loss on the option premium.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Who can lose more than premium or margin",
          text: "For a long call buyer, the maximum loss is strictly limited to the premium paid upfront. For an uncovered call seller, potential losses are theoretically unlimited because the underlying share price has no upper limit, and losses can exceed both the premium received and initial margin if the price spikes sharply and margin calls are not met.",
        },
      ],
    },
    {
      heading: "Payoff, breakeven, and worked examples",
      blocks: [
        {
          type: "paragraph",
          text: "At expiry, ignoring transaction charges, a long call's gross payoff equals its intrinsic value. Subtracting the premium paid gives net profit or loss. A call seller's gross payoff is the negative of the buyer's payoff, and net profit or loss adds the premium received.",
        },
        {
          type: "formula",
          name: "Long call net profit and breakeven at expiry",
          expression: "Net profit = max(0, S_T − K) − P;  Breakeven = K + P",
          variables: [
            { symbol: "S_T", meaning: "Underlying price at expiry, in rupees" },
            { symbol: "K", meaning: "Strike price of the call option, in rupees" },
            { symbol: "P", meaning: "Premium paid per unit for the call option, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Short call net profit at expiry",
          expression: "Net profit = P − max(0, S_T − K)",
          variables: [
            { symbol: "P", meaning: "Premium received per unit for selling the call option, in rupees" },
            { symbol: "S_T", meaning: "Underlying price at expiry, in rupees" },
            { symbol: "K", meaning: "Strike price of the call option, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Buying a call on hypothetical Kaveri Textiles Ltd",
          scenario:
            "Hypothetical Kaveri Textiles Ltd trades at ₹400. Assume a hypothetical lot of 100 units. A trader buys 1 lot of a ₹420 call option at a premium of ₹12 per unit. Ignore brokerage, taxes, and other charges.",
          steps: [
            {
              label: "Total upfront premium paid",
              detail: "₹12 × 100 units = ₹1,200. This ₹1,200 is the maximum loss for the call buyer.",
            },
            {
              label: "Breakeven price at expiry",
              detail: "₹420 + ₹12 = ₹432 per unit. The share must close above ₹432 at expiry for the buyer to make a net profit before charges.",
            },
            {
              label: "Profitable expiry scenario (S_T = ₹450)",
              detail: "Intrinsic value = max(0, ₹450 − ₹420) = ₹30 per unit. Net profit per unit = ₹30 − ₹12 = ₹18. Per lot of 100 units = ₹18 × 100 = ₹1,800.",
            },
            {
              label: "Losing expiry scenario (S_T = ₹415)",
              detail: "Because ₹415 is below the ₹420 strike, intrinsic value = max(0, ₹415 − ₹420) = ₹0. The option expires worthless, and the buyer loses the full ₹12 per unit, or ₹1,200 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "Even though the share rose from ₹400 to ₹415, the long ₹420 call lost 100% of its ₹1,200 cost because the price stayed below the strike at expiry. Conversely, if an uncovered seller had written that call and the share jumped to ₹490, the seller's loss would be (₹490 − ₹420) − ₹12 = ₹58 per unit, or ₹5,800 per lot, showing why uncovered call selling carries severe upside tail risk.",
        },
      ],
    },
    {
      heading: "Risks and limits of call options",
      blocks: [
        {
          type: "paragraph",
          text: "A call option does not guarantee profit even when your directional view on the underlying is right. A stock can rise modestly while still ending below the strike price or below the breakeven price, leaving a call buyer with a loss.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Time decay:** A call with a short time left to expiry can lose value even if the underlying does not fall.",
            "**Volatility shifts:** Lower expected volatility can reduce option premiums, affecting positions closed before expiry.",
            "**Uncovered seller risk:** Writing calls without a hedge exposes the seller to sharp upward price spikes and margin demands.",
          ],
        },
        {
          type: "table",
          caption: "Summary of long call and uncovered short call at expiry (before charges)",
          headers: ["Feature", "Long call buyer", "Uncovered short call seller"],
          rows: [
            ["Upfront cash flow", "Pays premium", "Receives premium; posts margin"],
            ["Maximum profit", "Uncapped above breakeven", "Premium received"],
            ["Maximum loss", "Premium paid", "Theoretically uncapped as price rises"],
            ["Breakeven price", "Strike + premium", "Strike + premium"],
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Call option",
      definition:
        "An options contract giving the buyer the right, but not the obligation, to buy the underlying asset at a set strike price on or before expiry.",
    },
    {
      term: "Strike price",
      definition:
        "The fixed price per unit at which the underlying asset can be bought or sold under the option contract.",
    },
    {
      term: "Premium",
      definition:
        "The price of the option contract paid by the buyer to the seller.",
    },
    {
      term: "Intrinsic value",
      definition:
        "The value of an option if exercised immediately against the current underlying price, floored at zero for a call.",
    },
    {
      term: "Time value",
      definition:
        "The portion of an option's premium above its intrinsic value, tied to time remaining until expiry and expected price movement.",
    },
    {
      term: "Option writer",
      definition:
        "The seller of an option contract who receives the premium upfront and takes on the corresponding obligation.",
    },
  ],
  commonMistakes: [
    "Assuming any rise in the underlying share makes a long call profitable. The underlying must pass the breakeven price at expiry to overcome the strike and premium.",
    "Ignoring time decay and buying short-dated options without accounting for how quickly time value erodes.",
    "Treating uncovered call selling as a low-risk way to collect small premiums without accounting for unlimited upside loss risk and margin requirements.",
    "Forgetting to multiply per-unit figures by the lot size when calculating total rupee exposure.",
  ],
  keyTakeaways: [
    "A call option gives the buyer the right to buy at the strike price; it is not an obligation.",
    "Intrinsic value at expiry is max(0, underlying price − strike price), and breakeven for a long call is strike plus premium.",
    "Long call losses are capped at the premium paid, whereas uncovered short call losses can be unlimited if the underlying rises sharply.",
    "Leverage magnifies both percentage gains and percentage losses relative to the capital committed.",
  ],
  quiz: [
    {
      question:
        "What right does buying a call option give the holder?",
      options: [
        "The obligation to buy the underlying at expiry regardless of price",
        "The right, but not the obligation, to buy the underlying at the strike price",
        "The right to sell the underlying at the strike price",
        "The obligation to deliver shares if the price falls",
      ],
      correctIndex: 1,
      explanation:
        "A call buyer holds the right, without an obligation, to buy the underlying asset at the strike price.",
    },
    {
      question:
        "A call option has a strike price of ₹600 and a premium of ₹25 per unit. If the underlying closes at ₹640 at expiry, what is the net profit per unit for the buyer before charges?",
      options: ["₹15", "₹40", "₹65", "₹25"],
      correctIndex: 0,
      explanation:
        "Intrinsic value is ₹640 − ₹600 = ₹40. Subtracting the ₹25 premium paid gives ₹15 per unit. ₹40 forgets to subtract the premium, and ₹65 adds it.",
    },
    {
      question:
        "Using a hypothetical lot of 100 units, a trader buys a call at ₹14 per unit. What is the maximum loss for the buyer before charges?",
      options: ["₹14", "₹1,400", "₹140", "Unlimited"],
      correctIndex: 1,
      explanation:
        "Maximum loss for a long call buyer is the total premium paid: ₹14 × 100 units = ₹1,400.",
    },
    {
      question:
        "The underlying asset is at ₹250 and a call option has a strike price of ₹270. What is the call's intrinsic value?",
      options: ["₹20", "−₹20", "₹0", "₹250"],
      correctIndex: 2,
      explanation:
        "Intrinsic value for a call is max(0, underlying price − strike price). Since ₹250 is below ₹270, intrinsic value is ₹0.",
    },
    {
      question:
        "Who faces potentially unlimited loss from a sharp rise in the underlying asset's price?",
      options: [
        "A long call buyer",
        "An uncovered short call seller",
        "A trader holding only cash",
        "A buyer of a call at strike ₹100",
      ],
      correctIndex: 1,
      explanation:
        "An uncovered call seller has no upper limit on how high the underlying price can rise, creating potentially unlimited loss.",
    },
    {
      question:
        "A call has a strike price of ₹850 and a premium of ₹30 per unit. What is the breakeven price at expiry before charges?",
      options: ["₹820", "₹880", "₹850", "₹910"],
      correctIndex: 1,
      explanation:
        "Breakeven for a long call at expiry is strike price plus premium: ₹850 + ₹30 = ₹880. Subtracting ₹30 gives ₹820, which is the wrong direction.",
    },
  ],
  faqs: [
    {
      question: "Does a call option have to be held until expiry?",
      answer:
        "No. Before expiry, traders may close a position in the market if liquidity and contract rules allow, though the price will reflect both intrinsic value and remaining time value or volatility.",
    },
    {
      question: "Why does a call option often expire worthless even when the stock moves up slightly?",
      answer:
        "If the stock rises but stays at or below the strike price at expiry, intrinsic value is zero and the option expires worthless. Even if it finishes above the strike but below strike plus premium, the buyer still has a net loss.",
    },
  ],
  related: [],
};