import type { Lesson } from "@/content/types";

export const optionsTradingIntroduction: Lesson = {
  slug: "options-trading-introduction",
  title: "Options Trading Introduction",
  description:
    "Learn how call and put options work, compare option buyers and sellers, calculate expiry payoffs and net P&L per unit and lot, and see leverage risks.",
  intro:
    "An option is a standardized derivative contract giving the buyer the right—without the obligation—to buy (a call) or sell (a put) an underlying asset at a fixed strike price on or before a specified expiry date in exchange for an upfront premium. Options enable asymmetric payoff profiles and hedging rather than guaranteeing profits or eliminating downside risk. This lesson covers call and put mechanics, worked expiry calculations, leverage risks, and losing scenarios.",
  level: "specialisations",
  module: "options-trading",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Distinguish between call options and put options, and between option buyers (holders) and option sellers (writers).",
    "Explain key option terms: strike price, expiry date, option premium, intrinsic value, and time value.",
    "Calculate call and put intrinsic payoffs at expiry and net profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
  ],
  sections: [
    {
      heading: "How call and put options work",
      blocks: [
        {
          type: "paragraph",
          text: "Every **option contract** involves two sides—a buyer who pays an upfront **premium** for a right, and a seller (writer) who collects that premium in exchange for accepting a conditional obligation:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Call option:** Gives the buyer the right to buy the underlying at the **strike price** K (benefiting when the underlying finishes above K + premium paid), while obligating the call seller to deliver or settle if exercised.",
            "**Put option:** Gives the buyer the right to sell the underlying at the **strike price** K (benefiting when the underlying finishes below K − premium paid), while obligating the put seller to buy or settle if exercised.",
            "**Intrinsic value versus time value:** Total option **premium** equals intrinsic value (immediate exercise value, never below zero) plus time value (extrinsic value reflecting remaining time to expiry and implied volatility, which decays to zero at expiry).",
            "**European versus American exercise:** Indian index and stock options on NSE and BSE follow European-style exercise (exercised only at expiry), though positions can be closed in the market anytime before expiry.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Lot sizes, margins, and settlement rules vary",
          text: "Contract lot sizes, strike intervals, SPAN and exposure margins for option writers, physical versus cash settlement rules at expiry, Securities Transaction Tax (STT) on exercised options, and expiry calendars vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options embed substantial leverage because a relatively small **premium** or **margin** deposit provides exposure to a larger notional contract value. However, risk profiles differ sharply between option buyers and option sellers.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer (long call or long put) can lose at most 100% of the **premium** paid upfront. By contrast, uncovered option sellers (short call or short put writers) and futures traders hold leveraged obligations where sharp adverse underlying price moves can produce losses far larger than the premium collected or initial margin posted—and potentially larger than deposited account funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while an uncovered put seller and a long futures buyer face heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Buying options does not prevent losing 100% of the premium paid, and selling options does not guarantee collecting safe income. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Option expiry payoffs and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "At expiry (ignoring brokerage, taxes, and exercise fees), a call option's per-unit payoff is max(0, S_T − K) and a put option's per-unit payoff is max(0, K − S_T). Net P&L per unit equals expiry payoff minus premium paid for a buyer, or premium collected minus expiry payoff for a seller.",
        },
        {
          type: "formula",
          name: "Call and put expiry payoffs and net P&L per unit",
          expression: "Call Payoff = max(0, S_T − K);  Put Payoff = max(0, K − S_T);  Buyer P&L = Payoff − Premium",
          variables: [
            { symbol: "S_T", meaning: "Underlying settlement price at expiry per unit, in rupees" },
            { symbol: "K", meaning: "Option contract strike price per unit, in rupees" },
            { symbol: "Premium", meaning: "Upfront option price paid by buyer (or received by seller) per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Long call, short call, and long futures outcomes on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose hypothetical Cauvery Power Ltd trades at ₹310 with a hypothetical lot size of 100 units. A ₹315 strike call trades at a premium of ₹8 per unit (₹800 per lot). Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Losing long call scenario if underlying closes at ₹298 at expiry",
              detail:
                "Call Payoff = max(0, ₹298 − ₹315) = ₹0. Long call buyer net P&L = (₹0 − ₹8) × 100 = −₹800 per lot (100% of premium paid lost).",
            },
            {
              label: "Severe losing uncovered short call scenario if underlying rallies sharply to ₹348 at expiry",
              detail:
                "Call Payoff = max(0, ₹348 − ₹315) = ₹33 per unit. An uncovered seller who collected ₹8 per unit faces net P&L = (₹8 − ₹33) × 100 = −₹2,500 per lot (₹25 net loss per unit—more than three times the ₹800 premium collected).",
            },
            {
              label: "Losing long futures comparison if a trader goes long 1 lot at ₹310 and price drops to ₹296",
              detail:
                "Long futures P&L = (₹296 − ₹310) × 100 = −₹1,400 per lot (₹14 loss per unit).",
            },
            {
              label: "Favourable long call comparison if underlying closes at ₹332 at expiry",
              detail:
                "Call Payoff = max(0, ₹332 − ₹315) = ₹17 per unit. Long call buyer net P&L = (₹17 − ₹8) × 100 = +₹900 per lot.",
            },
          ],
          interpretation:
            "In this hypothetical example, buying 1 lot of the ₹315 call for ₹8 capped maximum loss at −₹800 (100% of premium) when price closed at ₹298, whereas an uncovered seller of that same call lost −₹2,500 (over three times the ₹800 collected premium) when price rallied to ₹348.",
        },
        {
          type: "table",
          caption: "Payoff and risk comparison across basic option positions",
          headers: ["Position", "Market view", "Maximum gain", "Maximum loss"],
          rows: [
            ["Long Call", "Bullish (above K + premium)", "Substantial as underlying rises", "Capped at 100% of premium paid upfront"],
            ["Short Call (uncovered)", "Neutral to bearish (at or below K)", "Capped at 100% of premium collected", "Theoretically unlimited if underlying rises without bound"],
            ["Long Put", "Bearish (below K − premium)", "Substantial as underlying drops toward zero", "Capped at 100% of premium paid upfront"],
            ["Short Put (uncovered)", "Neutral to bullish (at or above K)", "Capped at 100% of premium collected", "Heavy loss up to (K − premium) × lot size if price drops to zero"],
          ],
        },
      ],
    },
    {
      heading: "Common beginner traps in options trading",
      blocks: [
        {
          type: "paragraph",
          text: "Options attract beginners because premiums look small in rupee terms, yet several structural traps catch new participants off guard:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Buying far out-of-the-money options because premiums look cheap:** If the underlying rises moderately but still finishes below the strike price at expiry, a long call still expires worth ₹0 and loses 100% of the premium paid.",
            "**Ignoring time decay (theta):** Option time value erodes every calendar day and accelerates near expiry, so an option buyer can lose money even when the underlying price stays flat.",
            "**Selling uncovered options for small premiums without tail protection:** Collecting ₹800 per lot works until a single sharp price gap causes a −₹2,500 or larger loss that exceeds initial margin.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Call option",
      definition:
        "An option contract giving the buyer the right, without obligation, to buy an underlying asset at a specified strike price on or before expiry.",
    },
    {
      term: "Put option",
      definition:
        "An option contract giving the buyer the right, without obligation, to sell an underlying asset at a specified strike price on or before expiry.",
    },
    {
      term: "Strike price",
      definition:
        "The fixed price per unit at which the underlying asset can be bought (for a call) or sold (for a put) under the option contract.",
    },
    {
      term: "Option premium",
      definition:
        "The upfront price paid by the option buyer to the option seller for the rights granted by the contract.",
    },
  ],
  commonMistakes: [
    "Confusing direction alone with profitability—an option buyer can predict direction partially right and still lose money if the move is smaller than the strike distance plus premium paid.",
    "Holding in-the-money physical-settlement stock options into expiry without checking margin hikes or delivery obligations.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Call options grant the right to buy at the strike price and put options grant the right to sell at the strike price in exchange for an upfront premium.",
    "Option prices reflect intrinsic value plus time value, and options carry no guarantee of profit—long buyers can lose 100% of their premium.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, expiry dates, and physical versus cash settlement rules with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What right does a buyer of a call option receive in exchange for paying the option premium?",
      options: [
        "The right, without obligation, to buy the underlying asset at the strike price on or before expiry",
        "The binding obligation to sell the underlying asset at any market price",
        "Guaranteed interest payments until the expiry date",
        "Ownership of company shares with voting rights immediately",
      ],
      correctIndex: 0,
      explanation:
        "A call buyer pays the upfront premium for the right (not obligation) to buy at the strike price.",
    },
    {
      question:
        "A put option has a strike price of ₹400 and is bought for ₹10 per unit on 1 hypothetical lot of 100 units. If the underlying settles at ₹382 at expiry, what is the buyer's net P&L per lot before charges?",
      options: ["+₹800", "+₹1,800", "−₹1,000", "−₹800"],
      correctIndex: 0,
      explanation:
        "Put payoff = max(0, ₹400 − ₹382) = ₹18 per unit. Net P&L = (₹18 − ₹10) × 100 = +₹800 per lot.",
    },
    {
      question:
        "A trader enters 1 hypothetical lot of 100 units of long futures at ₹340 and exits at ₹326. What is the P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹32,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹326 − ₹340 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
    },
    {
      question:
        "Which participant can lose more than the premium collected or initial margin if the underlying moves sharply against the position?",
      options: [
        "A standalone long call buyer",
        "A standalone long put buyer",
        "Futures traders and uncovered option sellers",
        "An investor holding cash only",
      ],
      correctIndex: 2,
      explanation:
        "Futures traders and uncovered option sellers hold leveraged obligations where sharp underlying price moves can exceed initial margin or collected premium.",
    },
    {
      question:
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹8 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "What happens to an option's time value by the time the contract reaches expiry?",
      options: [
        "Time value decays to ₹0, leaving only intrinsic value (if any)",
        "Time value doubles automatically on expiry afternoon",
        "Time value converts into dividend cash",
        "Time value remains unchanged regardless of time remaining",
      ],
      correctIndex: 0,
      explanation:
        "Extrinsic time value erodes as time to expiry runs out, reaching zero at expiration.",
    },
  ],
  faqs: [
    {
      question: "Do I have to hold an option contract until expiry if I want to close my trade?",
      answer:
        "No. You can close an open option position anytime during market hours before expiry by placing an offsetting order in the market (selling to close a bought option, or buying to close a sold option).",
    },
    {
      question: "Why can an option buyer lose money even when the underlying stock moves slightly upward?",
      answer:
        "If the underlying rises but still finishes below the call's strike price—or rises by less than the premium paid—the call's expiry payoff is smaller than the upfront premium, resulting in a net loss.",
    },
  ],
  related: [],
};