import type { Lesson } from "@/content/types";

export const openInterestExplained: Lesson = {
  slug: "open-interest-explained",
  title: "Open Interest Explained",
  description:
    "Learn how open interest tracks active derivative contracts, calculate open interest and payoff per unit and per lot, and see leverage risks.",
  intro:
    "Open interest measures the total number of outstanding derivative contracts that have not been closed, expired, or settled. Watching open interest alongside price and volume helps describe market participation, though it does not guarantee future price direction or trading profit. This lesson explains open interest mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "open-interest",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define open interest and distinguish it from trading volume and underlying share count.",
    "Calculate net open interest changes and contract payoffs per unit and per hypothetical lot.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where derivative positions lose money even when open interest rises or falls.",
  ],
  sections: [
    {
      heading: "What open interest measures",
      blocks: [
        {
          type: "paragraph",
          text: "**Open interest** (OI) is the total number of active, unsettled futures or options contracts for a specific instrument, strike, and expiry at a given point in time. Each open contract has one buyer and one seller, so opening a new contract with a new buyer and a new seller increases open interest by one contract (or by one contract lot).",
        },
        {
          type: "paragraph",
          text: "Open interest differs from **volume**, which counts every contract traded during a session—including trades that close existing positions without changing net open contracts. When an existing holder closes a position against a new entrant, open interest stays unchanged; when both sides close existing positions, open interest falls.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract rules and data conventions vary",
          text: "Lot sizes, margin rules, expiry schedules, settlement procedures, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract specifications.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Derivatives are leveraged instruments because a relatively small premium or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses relative to the capital put up.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Changes in open interest do not guarantee future price direction, liquidity, or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any derivative contract or strategy.",
        },
      ],
    },
    {
      heading: "Open interest change and payoff worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Below are the simple formulas for tracking net open interest change in contracts and computing long futures profit or loss per unit, ignoring brokerage, taxes, and exchange fees.",
        },
        {
          type: "formula",
          name: "Net open interest change",
          expression: "ΔOI = New open positions − Closed open positions",
          variables: [
            { symbol: "ΔOI", meaning: "Net change in open interest, in contracts" },
            { symbol: "New open positions", meaning: "Contracts newly opened where an existing position is not offset" },
            { symbol: "Closed open positions", meaning: "Existing open contracts closed out without a matching new open position" },
          ],
        },
        {
          type: "formula",
          name: "Long futures profit or loss per unit",
          expression: "Long futures P&L = S_exit − F_entry",
          variables: [
            { symbol: "S_exit", meaning: "Exit or settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Open interest and futures P&L on hypothetical Malwa Mills Ltd",
          scenario:
            "Hypothetical Malwa Mills Ltd futures start a session with 120 open contracts at ₹600 per unit. Assume a hypothetical lot of 100 units per contract. During the session, 40 new contracts are opened (new buyer and new seller) and 15 existing contracts are closed out by offsetting trades. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate net open interest change and ending open interest",
              detail:
                "ΔOI = 40 − 15 = +25 contracts. Ending open interest = 120 + 25 = 145 contracts, representing 145 × 100 = 14,500 hypothetical underlying units.",
            },
            {
              label: "Upward move scenario (futures price rises to ₹620)",
              detail:
                "For 1 long futures contract of 100 units entered at ₹600: P&L = (₹620 − ₹600) × 100 = +₹2,000 per contract.",
            },
            {
              label: "Downward move scenario (loss scenario: futures price falls to ₹575)",
              detail:
                "For 1 long futures contract of 100 units entered at ₹600: P&L = (₹575 − ₹600) × 100 = −₹2,500 per contract (₹25 loss per unit).",
            },
            {
              label: "Long call comparison in the same drop (bought at ₹12 per unit, 100-unit lot)",
              detail:
                "If a trader instead bought 1 lot of a ₹600 call for ₹12 per unit (₹1,200 outlay) and the price fell to ₹575 at expiry, the call expires with ₹0 intrinsic value and loses −₹12 × 100 = −₹1,200 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "Open interest rose by 25 contracts to 145 contracts in this hypothetical session, showing net new positions added. Yet rising open interest does not prevent a loss when price moves against a position—as seen in the −₹2,500 futures loss at ₹575 or the −₹1,200 full premium loss on the ₹600 call.",
        },
      ],
    },
    {
      heading: "Limits of open interest and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Open interest is a descriptive measure of active contracts, so treating it as a standalone signal often leads to misreading market conditions.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Open interest does not reveal who is right:** A rise in open interest means new positions were opened, not whether buyers or sellers will end up ahead.",
            "**Position purpose is not directly visible:** A single open interest number does not tell you whether participants opened positions for hedging, spreading, or directional speculation.",
            "**Expiry rolls distort totals:** Near expiry, open interest often drops in the expiring contract while building in later contracts.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Open interest",
      definition:
        "The total number of active, unsettled derivative contracts for a given contract series at a specific time.",
    },
    {
      term: "Volume",
      definition:
        "The total number of contracts traded over a period, including trades that open new positions and trades that close existing ones.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted to cover potential losses on leveraged derivative positions.",
    },
    {
      term: "Premium",
      definition:
        "The price paid by an option buyer to an option seller for the option contract.",
    },
  ],
  commonMistakes: [
    "Confusing open interest with daily trading volume or with the total shares issued by a company.",
    "Assuming rising open interest is a reliable predictor that a price trend will continue or produce a profit.",
    "Forgetting that uncovered option sellers and futures traders can lose more than initial margin or collected premium on sharp adverse moves.",
    "Forgetting to multiply per-unit price changes by the lot size when calculating rupee impact.",
  ],
  keyTakeaways: [
    "Open interest counts active, unsettled derivative contracts at a given time, whereas volume counts all contracts traded over a period.",
    "Rising open interest shows net new contracts opened, but does not guarantee future price direction or profit.",
    "Long option buyers risk up to the premium paid, while futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Always verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does open interest measure in a derivative contract?",
      options: [
        "The total number of active, unsettled contracts open at a given time",
        "The trading profit earned by option buyers in a session",
        "The total cash dividends paid by the underlying company",
        "The fixed margin percentage set for all stocks",
      ],
      correctIndex: 0,
      explanation:
        "Open interest is the count of active, unsettled contracts currently open in the market.",
    },
    {
      question:
        "A contract starts with 80 open contracts. During the day, 30 new contracts are opened and 10 existing contracts are closed out. What is the ending open interest?",
      options: ["100 contracts", "120 contracts", "60 contracts", "90 contracts"],
      correctIndex: 0,
      explanation:
        "Net OI change is 30 − 10 = +20 contracts. Ending open interest is 80 + 20 = 100 contracts.",
    },
    {
      question:
        "How does open interest differ from trading volume?",
      options: [
        "Open interest measures active unsettled contracts at a point in time, while volume counts total contracts traded over a period",
        "Volume only counts closing trades, while open interest only counts profitable trades",
        "Open interest is always larger than volume",
        "Volume measures the underlying company's share capital",
      ],
      correctIndex: 0,
      explanation:
        "Volume sums all traded contracts over a window, whereas open interest tracks how many contracts remain active and unsettled.",
    },
    {
      question:
        "Which participant can lose more than initial margin or collected premium if the underlying moves sharply against the position?",
      options: [
        "A standalone long call buyer",
        "A standalone long put buyer",
        "Futures traders and uncovered option sellers",
        "An investor holding no derivative positions",
      ],
      correctIndex: 2,
      explanation:
        "Futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can exceed initial margin or collected premium.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of a futures contract at ₹450 and the price drops to ₹432. What is the P&L per lot before charges?",
      options: ["+₹1,800", "−₹1,800", "−₹18", "+₹43,200"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹432 − ₹450 = −₹18. Multiplied by 100 units, that is −₹1,800 per lot.",
    },
    {
      question:
        "If a standalone long call bought for ₹10 per unit on a hypothetical lot of 100 units expires with zero intrinsic value, what is the buyer's net loss per lot before charges?",
      options: ["₹0", "−₹10", "−₹1,000", "−₹100"],
      correctIndex: 2,
      explanation:
        "A call expiring with zero intrinsic value loses the full premium paid: −₹10 × 100 = −₹1,000 per lot.",
    },
  ],
  faqs: [
    {
      question: "Does an increase in open interest always mean buyers are winning?",
      answer:
        "No. Every new open contract has both a buyer and a seller; higher open interest shows active participation and net new positions, not which side will profit.",
    },
    {
      question: "Why does open interest often fall near an expiry date?",
      answer:
        "Participants close out, settle, or roll positions into later expiry months as expiration approaches, reducing open contracts in the expiring series.",
    },
  ],
  related: [],
};