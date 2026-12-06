import type { Lesson } from "@/content/types";

export const basicOptionsStrategiesExplained: Lesson = {
  slug: "basic-options-strategies-explained",
  title: "Basic Options Strategies Explained",
  description:
    "Learn how single-leg and two-leg basic options strategies work, how to calculate payoffs and breakevens, and where each strategy can lose money.",
  intro:
    "Buying or selling a single call or put is only the starting point in options trading. Traders often combine an option with the underlying share or with another option to reshape risk, lower upfront cost, or cap losses. This lesson explains the foundational strategies, their payoff formulas, and the exact scenarios in which each one fails.",
  level: "advanced",
  module: "basic-options-strategies",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain how single-leg and two-leg basic options strategies alter risk and reward compared to holding shares alone.",
    "Calculate payoff, net profit or loss, and breakeven points per unit and per hypothetical lot for covered calls, protective puts, and bull call spreads.",
    "Identify clearly which market participants face limited loss versus potentially uncapped or large losses in leveraged derivative positions.",
    "Analyse a scenario where a basic options strategy loses money or underperforms the underlying share.",
  ],
  sections: [
    {
      heading: "What makes an options strategy",
      blocks: [
        {
          type: "paragraph",
          text: "An **options strategy** is a planned position built from one or more option contracts, sometimes combined with the underlying share or index. Each individual option contract in a multi-part position is called a **leg**. A single-leg strategy uses one option contract, such as buying a call or selling a put. A multi-leg strategy combines two or more contracts with different strike prices, expiry dates, or option types.",
        },
        {
          type: "paragraph",
          text: "Derivatives are leveraged instruments because a small upfront payment controls a much larger notional contract value. Leverage magnifies both percentage gains and percentage losses. Anyone who buys an option can lose at most the **premium** paid to enter the trade. By contrast, an uncovered option seller collects the premium upfront but faces losses far larger than the premium received if the underlying moves sharply against the position, and an uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No strategy fits every market or trader",
          text: "Every options strategy trades off one risk for another. Capping your downside usually costs money upfront, and reducing upfront cost usually caps your upside. None of the strategies in this lesson are suitable for every situation or recommended for live trading without thorough testing and risk controls.",
        },
      ],
    },
    {
      heading: "Single-leg strategies and share-plus-option combinations",
      blocks: [
        {
          type: "paragraph",
          text: "Before combining multiple options, traders usually learn four foundational building blocks: two single-leg positions and two combinations that pair an option with shares already held.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Long call:** Buying a call option gives the right, not the obligation, to buy the underlying at the strike price on or before expiry. Maximum loss is the premium paid; upside is uncapped above the breakeven price.",
            "**Long put:** Buying a put option gives the right to sell the underlying at the strike price. Maximum loss is the premium paid; gains rise if the underlying falls below the breakeven price.",
            "**Covered call:** Holding the underlying shares while selling a call option against them. The seller collects the call premium as extra income, which cushions a small drop in the share price, but gives up any gains above the call strike price.",
            "**Protective put:** Holding the underlying shares while buying a put option. The put acts like insurance by setting a floor on how much the combined position can lose, at the cost of the put premium paid.",
          ],
        },
        {
          type: "paragraph",
          text: "Selling an option without holding the underlying shares or an offsetting option is called a **naked** or uncovered short position. A naked short call has uncapped loss potential if the share price surges. A naked short put has a large loss potential if the share price falls toward zero, limited only by the strike price minus the premium collected. Exchanges require sellers to post **margin** as collateral, and margin rules, lot sizes, expiry schedules, and transaction charges vary by contract and change over time—check NSE, BSE, SEBI, or your broker for current figures.",
        },
        {
          type: "formula",
          name: "Covered call net profit per unit at expiry",
          expression: "Net profit = (min(S_T, K) − S_0) + P_c",
          variables: [
            { symbol: "S_T", meaning: "Underlying price at expiry, in rupees" },
            { symbol: "K", meaning: "Strike price of the short call option, in rupees" },
            { symbol: "S_0", meaning: "Purchase price of the underlying share, in rupees" },
            { symbol: "P_c", meaning: "Call premium received per unit when selling the call, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Protective put net profit per unit at expiry",
          expression: "Net profit = (max(S_T, K) − S_0) − P_p",
          variables: [
            { symbol: "S_T", meaning: "Underlying price at expiry, in rupees" },
            { symbol: "K", meaning: "Strike price of the long put option, in rupees" },
            { symbol: "S_0", meaning: "Purchase price of the underlying share, in rupees" },
            { symbol: "P_p", meaning: "Put premium paid per unit when buying the put, in rupees" },
          ],
        },
      ],
    },
    {
      heading: "Two-leg vertical spreads: the bull call spread",
      blocks: [
        {
          type: "paragraph",
          text: "A **vertical spread** combines two options of the same type—both calls or both puts—on the same underlying and with the same expiry date, but at different strike prices. In a **bull call spread**, a trader buys a call at a lower strike price and simultaneously sells a call at a higher strike price. Selling the higher-strike call brings in premium that partly offsets the cost of the lower-strike call, reducing both the net upfront debit and the breakeven price compared to a standalone long call.",
        },
        {
          type: "paragraph",
          text: "The trade-off is that profit stops growing once the underlying rises past the higher strike price. The trader gives up unlimited upside in exchange for a cheaper entry and a lower breakeven threshold.",
        },
        {
          type: "formula",
          name: "Bull call spread net debit and payoff at expiry",
          expression: "Net debit = P_1 − P_2;  Net profit = max(0, S_T − K_1) − max(0, S_T − K_2) − Net debit",
          variables: [
            { symbol: "P_1", meaning: "Premium paid per unit for the lower-strike long call, in rupees" },
            { symbol: "P_2", meaning: "Premium received per unit for the higher-strike short call, in rupees" },
            { symbol: "K_1", meaning: "Lower strike price of the long call, in rupees" },
            { symbol: "K_2", meaning: "Higher strike price of the short call, in rupees" },
            { symbol: "S_T", meaning: "Underlying price at expiry, in rupees" },
          ],
        },
        {
          type: "table",
          caption: "Comparison of four basic options strategies (per unit before charges)",
          headers: ["Strategy", "Market view", "Maximum profit", "Maximum loss", "Breakeven at expiry"],
          rows: [
            ["Long call", "Strongly bullish", "Uncapped above strike", "Premium paid", "Strike + premium paid"],
            ["Covered call", "Neutral to mildly bullish", "(Call strike − share entry) + premium", "Share entry − premium (if share falls to ₹0)", "Share entry − premium received"],
            ["Protective put", "Bullish with downside hedge", "Uncapped above share entry", "(Share entry − put strike) + premium", "Share entry + premium paid"],
            ["Bull call spread", "Moderately bullish", "(Higher strike − lower strike) − net debit", "Net debit paid", "Lower strike + net debit"],
          ],
        },
      ],
    },
    {
      heading: "Worked example: bull call spread payoff and failure scenario",
      blocks: [
        {
          type: "example",
          title: "Evaluating a bull call spread on Meridian Logistics Ltd",
          scenario:
            "Meridian Logistics Ltd is a hypothetical company trading at ₹1,000. Assume a hypothetical lot of 100 units. A trader builds a bull call spread by buying 1 lot of the ₹1,000 strike call for ₹45 per unit and selling 1 lot of the ₹1,080 strike call for ₹15 per unit. Both options expire on the same date. Ignore brokerage, taxes, and exchange fees for this calculation.",
          steps: [
            {
              label: "Calculate net debit per unit and per lot",
              detail:
                "Net debit per unit = ₹45 − ₹15 = ₹30. For a hypothetical lot of 100 units, total net debit = ₹30 × 100 = ₹3,000. This ₹3,000 is the maximum possible loss.",
            },
            {
              label: "Calculate maximum profit and breakeven price",
              detail:
                "Strike width = ₹1,080 − ₹1,000 = ₹80 per unit. Maximum profit per unit = ₹80 − ₹30 = ₹50, or ₹50 × 100 = ₹5,000 per lot. Breakeven at expiry = ₹1,000 + ₹30 = ₹1,030.",
            },
            {
              label: "Scenario A: Underlying rises to ₹1,050 at expiry",
              detail:
                "The ₹1,000 call is worth ₹1,050 − ₹1,000 = ₹50, and the ₹1,080 call expires at ₹0. Gross payoff = ₹50 − ₹0 = ₹50 per unit. Net profit = ₹50 − ₹30 = ₹20 per unit, or ₹20 × 100 = ₹2,000 per lot.",
            },
            {
              label: "Scenario B: Underlying surges to ₹1,150 at expiry",
              detail:
                "The ₹1,000 call is worth ₹150 and the short ₹1,080 call has an intrinsic obligation of ₹70. Gross payoff = ₹150 − ₹70 = ₹80 per unit. Net profit = ₹80 − ₹30 = ₹50 per unit, or ₹5,000 per lot. Even though the share rose ₹150, profit is capped at ₹50 per unit.",
            },
            {
              label: "Scenario C (Loss scenario): Underlying falls to ₹960 at expiry",
              detail:
                "Both the ₹1,000 call and the ₹1,080 call expire worthless at ₹0. Gross payoff = ₹0. Net loss = −₹30 per unit, or −₹30 × 100 = −₹3,000 per lot, which is a 100% loss of the capital committed to the spread.",
            },
          ],
          interpretation:
            "The spread lowered the breakeven from ₹1,045 (for a standalone ₹1,000 call at ₹45) to ₹1,030 and reduced upfront risk from ₹4,500 to ₹3,000. However, in Scenario B the trader gave up ₹70 per unit of extra gains above ₹1,080, and in Scenario C a modest 4% drop in the share wiped out the entire ₹3,000 outlay.",
        },
        {
          type: "callout",
          tone: "info",
          title: "How basic strategies fail in practice",
          text: "A bull call spread loses its entire debit whenever the underlying closes at or below the lower strike at expiry, even if the share rallies sharply after expiry. A covered call fails to protect against a steep market crash because the small premium received offsets only a fraction of the drop in share value, while still capping recovery gains if the share rebounds quickly.",
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Leg",
      definition:
        "An individual option contract or underlying position that forms part of a larger strategy.",
    },
    {
      term: "Premium",
      definition:
        "The price paid by an option buyer to an option seller for the rights granted by the contract.",
    },
    {
      term: "Covered call",
      definition:
        "A strategy in which a trader holds the underlying shares and sells a call option against those shares.",
    },
    {
      term: "Protective put",
      definition:
        "A strategy in which a trader holds the underlying shares and buys a put option to limit downside loss.",
    },
    {
      term: "Vertical spread",
      definition:
        "Buying and selling two options of the same type and expiry date at different strike prices.",
    },
    {
      term: "Bull call spread",
      definition:
        "A vertical spread created by buying a lower-strike call and selling a higher-strike call for the same expiry.",
    },
    {
      term: "Net debit",
      definition:
        "The net cash outflow required to enter a multi-leg strategy when the premiums paid exceed the premiums received.",
    },
  ],
  commonMistakes: [
    "Assuming a covered call is safe in a falling market. The call premium cushions only a small decline while the underlying shares remain exposed to a steep drop.",
    "Confusing maximum loss on a long option with maximum loss on a short option. Buyers can lose only the premium paid, whereas uncovered sellers can lose many times the premium collected.",
    "Ignoring the profit cap on vertical spreads and expecting gains to keep growing when the underlying rallies past the short strike.",
    "Forgetting to multiply per-unit payoffs by the contract lot size when measuring real rupee risk.",
  ],
  keyTakeaways: [
    "Basic options strategies combine calls, puts, and underlying shares to trade off upside potential, downside protection, and upfront cost.",
    "Option buyers have losses capped at the premium or net debit paid, while uncovered option sellers face losses much larger than the premium collected.",
    "A covered call generates upfront premium and lowers breakeven slightly, but caps upside at the short strike and leaves major downside risk open.",
    "A protective put floors downside loss on held shares at the cost of the put premium paid.",
    "A bull call spread lowers entry cost and breakeven compared to a standalone long call, but caps maximum profit at the width between strikes minus net debit.",
  ],
  quiz: [
    {
      question:
        "Which participant faces potentially uncapped loss in a basic options position?",
      options: [
        "The buyer of a long call option",
        "The seller of an uncovered call option",
        "The buyer of a bull call spread",
        "The holder of shares with a protective put",
      ],
      correctIndex: 1,
      explanation:
        "An uncovered call seller must deliver shares at the strike price no matter how high the market price rises, creating uncapped loss risk.",
    },
    {
      question:
        "A trader buys shares of a hypothetical company at ₹500 and sells a ₹530 call for ₹18 per unit. Assume a hypothetical lot of 100 units. What is the maximum profit per lot at expiry?",
      options: ["₹1,800", "₹3,000", "₹4,800", "₹5,000"],
      correctIndex: 2,
      explanation:
        "Maximum profit per unit is (₹530 − ₹500) + ₹18 = ₹48. Multiplied by 100 units, that is ₹4,800. ₹3,000 ignores the premium, and ₹1,800 counts only the premium.",
    },
    {
      question:
        "In the same covered call (share bought at ₹500, ₹530 call sold for ₹18), what is the breakeven share price at expiry?",
      options: ["₹482", "₹518", "₹512", "₹548"],
      correctIndex: 0,
      explanation:
        "Breakeven is share purchase price minus premium received: ₹500 − ₹18 = ₹482. Adding ₹18 gives ₹518, which is the breakeven for a protective put, not a covered call.",
    },
    {
      question:
        "A trader enters a bull call spread by buying a ₹2,000 call for ₹70 and selling a ₹2,100 call for ₹25. What is the maximum loss per unit?",
      options: ["₹25", "₹45", "₹55", "₹70"],
      correctIndex: 1,
      explanation:
        "Maximum loss on a bull call spread equals the net debit paid: ₹70 − ₹25 = ₹45 per unit. ₹70 ignores the ₹25 collected from the short leg.",
    },
    {
      question:
        "Using the same bull call spread (long ₹2,000 call at ₹70, short ₹2,100 call at ₹25), what is the net profit per unit if the underlying closes at ₹2,140 at expiry?",
      options: ["₹45", "₹55", "₹95", "₹140"],
      correctIndex: 1,
      explanation:
        "Strike width is ₹2,100 − ₹2,000 = ₹100. Subtracting the ₹45 net debit gives a maximum profit of ₹55 per unit. ₹95 forgets the short strike cap.",
    },
    {
      question:
        "What is the primary purpose of adding a protective put to an existing share holding?",
      options: [
        "To generate regular premium income in a flat market",
        "To eliminate all possibility of a loss on the shares",
        "To place a floor on downside losses below the put strike price",
        "To reduce the margin required to short the shares",
      ],
      correctIndex: 2,
      explanation:
        "A protective put limits downside loss below the put strike price, though the investor still bears any loss between the share purchase price and the put strike plus the put premium paid.",
    },
  ],
  faqs: [
    {
      question: "Why would a trader use a bull call spread instead of buying a single call?",
      answer:
        "Selling the higher-strike call brings in premium that reduces the net cash paid upfront and lowers the breakeven price. In exchange, the trader accepts a cap on maximum profit if the underlying rallies past the higher strike.",
    },
    {
      question: "Can a covered call lose money even if the share price does not drop?",
      answer:
        "If the share price stays flat or rises, a covered call opened below the short strike finishes with a net profit before charges. However, if the share price surges far above the short strike, the strategy underperforms holding the shares alone because gains are capped at the strike price plus premium.",
    },
  ],
  related: [],
};