import type { Lesson } from "@/content/types";

export const capitalAllocationExplained: Lesson = {
  slug: "capital-allocation-explained",
  title: "Capital Allocation Explained",
  description:
    "Learn how capital allocation distributes funds across positions, strategies, and cash reserves, calculate allocations and P&L per unit and lot, and see risks.",
  intro:
    "Capital allocation is the process of deciding how total available funds are divided across individual trades, strategies, asset buckets, and unallocated cash reserves to manage exposure and liquidity. Disciplined allocation organizes risk exposure rather than eliminating market losses or guaranteeing profit. This lesson covers capital allocation mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "capital-allocation",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain how capital allocation splits total capital across active positions, margin buffers, and unallocated cash reserves.",
    "Calculate bucket weights, notional exposure, and position profit or loss per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where poor capital allocation or concentrated derivative exposure loses money.",
  ],
  sections: [
    {
      heading: "How capital allocation structures a portfolio",
      blocks: [
        {
          type: "paragraph",
          text: "**Capital allocation** determines what fraction of total trading or investment capital is assigned to each strategy, position, margin requirement, and liquid cash buffer.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Strategy and position weights:** Dividing total capital into percentage sleeves—such as separate caps per strategy or per open trade—prevents a single idea from consuming the entire account.",
            "**Margin and liquidity buffer:** For derivative trading, keeping unencumbered cash above initial margin helps absorb mark-to-market fluctuations without forced liquidation.",
            "**Concentration versus correlation:** Holding several positions that move together can behave like a single concentrated bet even when split across separate tickets.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Margin buffers and contract rules vary",
          text: "Initial margin, exposure margin, peak margin rules, lot sizes, expiry schedules, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When allocating capital to derivatives—such as futures or options—notional exposure can far exceed the cash posted as **premium** or **margin**. Leverage magnifies percentage gains and losses relative to allocated capital.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Spreading funds across multiple trades or strategies does not guarantee capital preservation or trading profit. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Allocation formulas and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "A sleeve's allocated rupee amount equals total capital multiplied by its weight percentage, and notional futures exposure equals futures price per unit multiplied by units traded. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures trade is exit price minus entry price.",
        },
        {
          type: "formula",
          name: "Sleeve allocation, notional exposure, and long futures P&L per unit",
          expression: "Sleeve = Capital × Weight %;  Notional = Price × Units;  Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "Capital", meaning: "Total account capital, in rupees" },
            { symbol: "Weight %", meaning: "Fraction of total capital assigned to a sleeve or position" },
            { symbol: "Price, Units", meaning: "Contract price per unit in rupees and total contract units held" },
            { symbol: "S_exit, F_entry", meaning: "Futures exit and entry prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Capital allocation and losing scenarios on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a trader manages ₹1,00,000 of hypothetical capital and allocates 20% (₹20,000) to a derivatives sleeve while keeping ₹80,000 in cash reserve. Within that sleeve, the trader enters 1 hypothetical lot of 100 units of Cauvery Power Ltd futures at ₹320 (notional exposure ₹32,000). Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Verify sleeve allocation and notional exposure",
              detail:
                "Sleeve allocation = ₹1,00,000 × 20% = ₹20,000. Notional exposure = ₹320 × 100 = ₹32,000 (1.6× the ₹20,000 sleeve allocation).",
            },
            {
              label: "Losing long futures scenario if price drops to ₹306",
              detail:
                "Suppose price drops from ₹320 to ₹306. Long futures P&L = (₹306 − ₹320) × 100 = −₹1,400 per lot (−7.0% of the ₹20,000 sleeve, or −1.4% of total ₹1,00,000 capital).",
            },
            {
              label: "Favourable move comparison if price rises from ₹320 to ₹335",
              detail:
                "If price instead rises from ₹320 to ₹335 on the 100-unit long futures position, P&L = (₹335 − ₹320) × 100 = +₹1,500 per lot.",
            },
            {
              label: "Losing long call scenario if price closes at ₹306 at expiry",
              detail:
                "Suppose instead the trader allocated ₹800 from the sleeve to buy 1 lot of a ₹325 call at ₹8 per unit, and price closed at ₹306 at expiry. Payoff = max(0, ₹306 − ₹325) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical example, capping the sleeve at ₹20,000 (20% of ₹1,00,000) kept a −₹1,400 futures loss at −1.4% of total capital, even though notional exposure was ₹32,000. On the alternative long call, the loss was capped at the ₹800 upfront premium (100% of premium paid).",
        },
      ],
    },
    {
      heading: "Limits of capital allocation and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Thoughtful capital allocation controls concentration, yet common mistakes can undermine an allocation plan.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Judging size by margin instead of notional exposure:** A small margin deposit can mask large notional contract exposure during sharp market gaps.",
            "**Holding correlated positions across separate buckets:** Multiple positions in the same sector or index can drop simultaneously during broad sell-offs.",
            "**Overlooking seller and short-futures tail risk:** Writing uncovered options or holding oversized futures without reserve liquidity can trigger margin calls and forced exits.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Capital allocation",
      definition:
        "The structured distribution of available funds across positions, strategies, margin requirements, and cash reserves.",
    },
    {
      term: "Notional exposure",
      definition:
        "The total underlying contract value controlled by a position, calculated as price per unit multiplied by total units.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
    {
      term: "Premium",
      definition:
        "The market price per unit of an option contract paid by the buyer and received by the seller.",
    },
  ],
  commonMistakes: [
    "Sizing derivative positions based solely on initial margin rather than full notional contract value and potential price swings.",
    "Allocating 100% of funds to active margin with no cash buffer for mark-to-market drawdowns.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Capital allocation divides funds across strategies, positions, margin buffers, and cash reserves to structure risk.",
    "Notional derivative exposure can exceed allocated margin, so allocation plans do not prevent losses or guarantee profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is the primary purpose of capital allocation in trading and portfolio management?",
      options: [
        "Deciding how total funds are distributed across positions, strategies, margin buffers, and cash reserves",
        "Guaranteeing that every position ends with a positive return",
        "Eliminating exchange margin requirements on futures contracts",
        "Setting fixed dividend payouts for listed companies",
      ],
      correctIndex: 0,
      explanation:
        "Capital allocation structures how available funds are divided across exposures and liquid reserves.",
    },
    {
      question:
        "An account has ₹2,00,000 in total capital and allocates 15% to a strategy sleeve. How many rupees are allocated to that sleeve?",
      options: ["₹30,000", "₹15,000", "₹20,000", "₹3,000"],
      correctIndex: 0,
      explanation:
        "₹2,00,000 × 15% = ₹30,000.",
    },
    {
      question:
        "A trader holds 1 hypothetical lot of 100 units of futures entered at ₹400, and price drops to ₹387. What is the P&L per lot before charges?",
      options: ["+₹1,300", "−₹1,300", "−₹13", "+₹38,700"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹387 − ₹400 = −₹13. Multiplied by 100 units, that is −₹1,300 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹9 per unit. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹9", "−₹900", "−₹90"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹9 × 100 = −₹900 per lot.",
    },
    {
      question:
        "Why is looking only at initial margin misleading when allocating capital to futures?",
      options: [
        "Because a relatively small margin deposit controls a much larger notional contract value, magnifying losses when price moves sharply",
        "Because initial margin equals 100% of the notional value in all contracts",
        "Because futures contracts may still experience losses more than brokerage fees",
        "Because exchanges refund all losses above initial margin",
      ],
      correctIndex: 0,
      explanation:
        "Initial margin is only a fraction of notional exposure, so price changes apply to the full contract quantity.",
    },
  ],
  faqs: [
    {
      question: "Why keep unallocated cash alongside active derivative positions?",
      answer:
        "Keeping a cash buffer above initial margin helps absorb adverse mark-to-market price swings without immediate margin shortfalls or forced position liquidations.",
    },
    {
      question: "Does dividing capital across several trades prevent an overall loss?",
      answer:
        "No. Multiple trades can lose money at the same time—especially if they respond to similar market movements—so diversification and allocation do not guarantee profit.",
    },
  ],
  related: [],
};