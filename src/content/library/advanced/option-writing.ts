import type { Lesson } from "@/content/types";

export const optionWritingExplained: Lesson = {
  slug: "option-writing-explained",
  title: "Option Writing Explained",
  description:
    "Learn how option writing works, calculate seller payoffs and breakevens per unit and per lot, and see why uncovered writers face severe loss risk.",
  intro:
    "Option writing means selling a call or put option to collect the upfront premium while taking on the obligation to meet the contract terms if the buyer exercises or at expiry settlement. Because an option seller's upside is capped at the premium collected while downside exposure can far exceed that premium, risk management is critical. This lesson covers option writing mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "option-writing",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define option writing and contrast the capped gain of an option writer with the obligations owed to the option buyer.",
    "Calculate net profit or loss and breakeven levels per unit and per hypothetical lot for short calls and short puts.",
    "Explain clearly why uncovered option writers can lose far more than the premium collected or initial margin deposited.",
    "Evaluate scenarios where writing a call or put option produces heavy losses.",
  ],
  sections: [
    {
      heading: "What option writing is",
      blocks: [
        {
          type: "paragraph",
          text: "**Option writing** (also called option selling or shorting an option) means opening an option position as the seller rather than the buyer. The **option writer** receives the **option premium** upfront from the buyer and assumes the contractual obligation to buy or sell the **underlying asset** at the **strike price** if assigned or settled in the money on or before the **expiry date**.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Short call (call writing):** The writer collects the call premium upfront and faces losses if the underlying rises above the strike price plus premium collected.",
            "**Short put (put writing):** The writer collects the put premium upfront and faces losses if the underlying falls below the strike price minus premium collected.",
            "**Covered versus uncovered writing:** A **covered** writer holds the underlying asset (or an offsetting option) to cap or offset obligation risk, whereas an **uncovered** (naked) writer holds no offsetting hedge.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Margin and contract rules vary",
          text: "Option writers must deposit margin collateral with their broker or clearing house. Margin requirements, lot sizes, strike intervals, expiry schedules, settlement rules, and transaction charges vary across contracts and change over time—check NSE, BSE, SEBI, or your broker for current rules.",
        },
      ],
    },
    {
      heading: "Leverage and why option writers can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options are leveraged instruments because a relatively small premium or **margin** deposit controls exposure to a much larger notional contract value. For an option writer, leverage works asymmetrically: maximum profit is fixed at the premium collected upfront, while adverse price moves can erase that premium many times over.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying gaps sharply against the position and margin calls go unmet. An uncovered call writer faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put writer faces large losses if the share drops sharply toward zero (limited only by the strike price minus the premium collected).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "High risk and no trading recommendation",
          text: "Collecting an option premium upfront does not make option writing low risk or easy income. Nothing in this lesson is a recommendation to write, buy, or sell any option or strategy.",
        },
      ],
    },
    {
      heading: "Option writing formulas and worked examples",
      blocks: [
        {
          type: "paragraph",
          text: "Ignoring brokerage, taxes, and exchange charges, a short call's net profit or loss per unit at expiry equals the call premium collected minus the call's expiry intrinsic value, and a short put's net profit or loss per unit equals the put premium collected minus the put's expiry intrinsic value.",
        },
        {
          type: "formula",
          name: "Short call net profit and breakeven at expiry",
          expression: "Short call net profit = P_c − max(0, S_T − K_c);  Call breakeven = K_c + P_c",
          variables: [
            { symbol: "P_c", meaning: "Call premium received per unit when writing the call, in rupees" },
            { symbol: "S_T", meaning: "Underlying asset price at expiry, in rupees" },
            { symbol: "K_c", meaning: "Strike price of the short call option, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Short put net profit and breakeven at expiry",
          expression: "Short put net profit = P_p − max(0, K_p − S_T);  Put breakeven = K_p − P_p",
          variables: [
            { symbol: "P_p", meaning: "Put premium received per unit when writing the put, in rupees" },
            { symbol: "K_p", meaning: "Strike price of the short put option, in rupees" },
            { symbol: "S_T", meaning: "Underlying asset price at expiry, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Uncovered call and put writing on hypothetical Tungabhadra Power Ltd",
          scenario:
            "Hypothetical Tungabhadra Power Ltd trades at ₹500. Assume a hypothetical lot of 100 units. Trader A writes 1 lot of an uncovered ₹520 call option for ₹10 per unit. Trader B writes 1 lot of an uncovered ₹480 put option for ₹9 per unit as a separate position. Ignore brokerage, taxes, margin interest, and other charges.",
          steps: [
            {
              label: "Maximum profit and breakeven levels per lot (100 units)",
              detail:
                "Trader A's maximum profit on the short ₹520 call = ₹10 × 100 = ₹1,000 per lot; breakeven = ₹520 + ₹10 = ₹530. Trader B's maximum profit on the short ₹480 put = ₹9 × 100 = ₹900 per lot; breakeven = ₹480 − ₹9 = ₹471.",
            },
            {
              label: "Quiet expiry scenario (S_T = ₹505 at expiry)",
              detail:
                "At ₹505, both the ₹520 call and the ₹480 put finish out of the money with ₹0 intrinsic value. Trader A keeps +₹1,000 per lot, and Trader B keeps +₹900 per lot.",
            },
            {
              label: "Sharp rally loss scenario for Trader A's uncovered call (S_T = ₹575 at expiry)",
              detail:
                "Call intrinsic obligation = max(0, ₹575 − ₹520) = ₹55 per unit. Trader A's net profit or loss = (₹10 − ₹55) × 100 = −₹4,500 per lot—a loss 4.5 times larger than the ₹1,000 premium collected.",
            },
            {
              label: "Sharp drop loss scenario for Trader B's uncovered put (S_T = ₹430 at expiry)",
              detail:
                "Put intrinsic obligation = max(0, ₹480 − ₹430) = ₹50 per unit. Trader B's net profit or loss = (₹9 − ₹50) × 100 = −₹4,100 per lot—more than 4.5 times the ₹900 premium collected.",
            },
          ],
          interpretation:
            "When Tungabhadra Power stayed near ₹505, both writers kept their modest premiums (₹1,000 and ₹900). However, a sharp upward move to ₹575 inflicted a −₹4,500 loss on the uncovered call writer, and a sharp downward move to ₹430 inflicted a −₹4,100 loss on the uncovered put writer—demonstrating how one large move can wipe out several small premium gains.",
        },
        {
          type: "table",
          caption: "Comparison of uncovered short call and uncovered short put at expiry (before charges)",
          headers: ["Position", "Maximum profit", "Breakeven at expiry", "Loss exposure"],
          rows: [
            ["Uncovered short call", "Call premium received × lot size", "Call strike + premium received", "Theoretically uncapped as underlying rises"],
            ["Uncovered short put", "Put premium received × lot size", "Put strike − premium received", "Large; up to (put strike − premium) × lot size if price reaches ₹0"],
          ],
        },
      ],
    },
    {
      heading: "Common pitfalls in option writing",
      blocks: [
        {
          type: "paragraph",
          text: "Because option writing often produces frequent small gains when prices stay calm, writers can fall into serious risk-management traps.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Confusing frequent small wins with low risk:** Small premiums can build slowly while a single sharp gap creates a loss several times larger than prior gains.",
            "**Writing uncovered options without a stop or hedge:** Leaving short options unhedged exposes the account to rapid margin increases and forced liquidation during volatility spikes.",
            "**Ignoring margin expansion:** When volatility rises or price moves against a short option, required margin can rise abruptly even before expiry.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Option writing",
      definition:
        "Selling an option contract to open a short position, receiving the premium upfront and taking on the obligation to fulfil the contract if assigned or settled in the money.",
    },
    {
      term: "Uncovered option",
      definition:
        "A short option position held without owning the underlying asset or an offsetting option contract to cap losses.",
    },
    {
      term: "Covered option",
      definition:
        "A short option position paired with the underlying asset or an offsetting contract that limits or covers the delivery or payoff obligation.",
    },
    {
      term: "Margin",
      definition:
        "Collateral required by exchanges and brokers to cover potential losses on short option or futures positions.",
    },
    {
      term: "Premium",
      definition:
        "The upfront price per unit received by the option writer from the option buyer.",
    },
  ],
  commonMistakes: [
    "Treating option writing as steady or low-risk income while ignoring severe tail losses during sudden price jumps.",
    "Assuming maximum loss on a short option is limited to the premium collected, when the premium collected is actually the maximum profit.",
    "Forgetting that uncovered option sellers can lose more than initial margin if the market gaps sharply and margin calls go unmet.",
    "Forgetting to multiply per-unit premiums and payoffs by the lot size.",
  ],
  keyTakeaways: [
    "An option writer collects the option premium upfront (maximum profit) and takes on the obligation to meet the contract terms at expiry or assignment.",
    "Short call breakeven at expiry is strike plus premium received; short put breakeven at expiry is strike minus premium received.",
    "Uncovered call writers face theoretically unlimited loss as prices rise, while uncovered put writers face heavy losses as prices fall toward zero—both can lose more than initial margin.",
    "Verify current margin rules, lot sizes, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is the maximum possible profit for a trader who writes a standalone call option and holds it to expiry, before charges?",
      options: [
        "The strike price multiplied by the lot size",
        "The option premium received upfront multiplied by the lot size",
        "Unlimited profit if the stock rises sharply",
        "Half of the underlying share price",
      ],
      correctIndex: 1,
      explanation:
        "An option writer's gain is capped at the premium collected upfront when opening the short position.",
    },
    {
      question:
        "A trader writes 1 hypothetical lot of 100 units of an uncovered ₹600 call option for ₹14 per unit. What is the breakeven price at expiry before charges?",
      options: ["₹586", "₹614", "₹600", "₹628"],
      correctIndex: 1,
      explanation:
        "Short call breakeven at expiry is strike plus premium received: ₹600 + ₹14 = ₹614.",
    },
    {
      question:
        "Using the same uncovered ₹600 call written at ₹14 per unit on a hypothetical lot of 100 units, if the underlying closes at ₹645 at expiry, what is the writer's net profit or loss per lot before charges?",
      options: ["+₹1,400", "−₹3,100", "−₹4,500", "+₹3,100"],
      correctIndex: 1,
      explanation:
        "Call obligation at ₹645 is ₹645 − ₹600 = ₹45 per unit. Net P&L is (₹14 − ₹45) × 100 = −₹3,100 per lot. −₹4,500 forgets to credit the ₹14 premium collected.",
    },
    {
      question:
        "Which participant faces theoretically unlimited loss if the underlying share price rises without limit?",
      options: [
        "A standalone long call buyer",
        "A standalone long put buyer",
        "An uncovered short call writer",
        "An investor holding only cash",
      ],
      correctIndex: 2,
      explanation:
        "Because a share price has no upper ceiling, an uncovered call writer's obligation grows without limit as the share price rises.",
    },
    {
      question:
        "A trader writes 1 hypothetical lot of 100 units of an uncovered ₹450 put option for ₹11 per unit. If the share closes at ₹420 at expiry, what is the writer's net profit or loss per lot before charges?",
      options: ["+₹1,100", "−₹1,900", "−₹3,000", "+₹1,900"],
      correctIndex: 1,
      explanation:
        "Put obligation at ₹420 is ₹450 − ₹420 = ₹30 per unit. Net P&L is (₹11 − ₹30) × 100 = −₹1,900 per lot.",
    },
    {
      question:
        "Why must option writers post margin collateral when opening a short option position?",
      options: [
        "Because the writer carries a binding financial obligation whose potential loss can far exceed the premium collected",
        "Because option writers receive free shares at expiry",
        "Because margin guarantees the option will expire worthless",
        "Because option buyers do not pay any premium",
      ],
      correctIndex: 0,
      explanation:
        "Option writers owe performance if assigned or settled in the money, and potential losses can exceed the premium collected upfront.",
    },
  ],
  faqs: [
    {
      question: "How is covered option writing different from uncovered option writing?",
      answer:
        "In covered writing, the seller holds the underlying shares or an offsetting option that covers or limits the delivery or payoff obligation; in uncovered writing, there is no offsetting hedge, leaving the seller exposed to large or uncapped adverse moves.",
    },
    {
      question: "Can an option writer lose more than the initial margin deposited?",
      answer:
        "Yes. If the underlying asset gaps or moves sharply against an uncovered short option, losses can exceed both the premium collected and the initial margin posted.",
    },
  ],
  related: [],
};