import type { Lesson } from "@/content/types";

export const hedgingFundamentalsExplained: Lesson = {
  slug: "hedging-fundamentals-explained",
  title: "Hedging Fundamentals Explained",
  description:
    "Learn how hedging uses offsetting derivative or cash positions to reduce adverse price exposure, calculate hedged P&L per unit and lot, and see risks.",
  intro:
    "Hedging is a risk-management approach that pairs an existing or planned asset exposure with an offsetting position—such as buying a protective put or taking an opposing futures hedge—so losses on one leg are partially offset by gains on the other. Hedging reduces or reshapes downside exposure at a cost rather than eliminating all risk or guaranteeing profit. This lesson covers hedging mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "expert",
  module: "hedging-fundamentals",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain how hedging offsets price risk using protective options or opposing futures contracts and why hedging involves a cost or upside trade-off.",
    "Calculate net hedged profit or loss across underlying and hedge legs per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a hedged position still loses money or gives up upside gains.",
  ],
  sections: [
    {
      heading: "How hedging reduces specific price exposure",
      blocks: [
        {
          type: "paragraph",
          text: "**Hedging** pairs a primary position (such as holding shares or a long futures contract) with an offsetting instrument designed to gain value if the primary position falls:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Protective put hedge:** Holding shares (or long futures) while buying a put option establishes a floor below the strike price, costing the upfront option premium.",
            "**Short futures hedge:** Selling a futures contract against a matching quantity of shares offsets both downward drops and upward gains while the hedge is active.",
            "**Basis and ratio mismatch:** Differences between spot and futures prices (basis) or imperfect quantity matching can leave residual risk even when hedged.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Margin offsets and contract rules vary",
          text: "Cross-margin benefits, lot sizes, expiry dates, physical versus cash settlement rules, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "When hedging with derivatives—such as futures or options—leverage applies because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. Understanding which leg is long or short is critical so a hedge does not accidentally create unhedged leverage.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer (such as a protective put buyer) can lose at most the **premium** paid upfront. By contrast, futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can produce losses larger than initial margin or the premium collected—and potentially larger than deposited funds if margin calls go unmet. An uncovered call seller and a short futures seller face theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer or uncovered put seller faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Hedging does not guarantee a profit or remove all market, basis, or execution risk. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Hedged P&L formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "For a combined position, net P&L equals the P&L on the primary leg plus the P&L on the hedge leg (ignoring brokerage, taxes, and exchange fees). For a protective put at expiry, put net P&L per unit is max(0, K − S_T) minus the premium paid.",
        },
        {
          type: "formula",
          name: "Combined hedged P&L and protective put payoff at expiry",
          expression: "Net P&L = P&L_primary + P&L_hedge;  Put net P&L = max(0, K − S_T) − Premium",
          variables: [
            { symbol: "P&L_primary", meaning: "Profit or loss on the underlying or primary leg, in rupees" },
            { symbol: "P&L_hedge", meaning: "Profit or loss on the offsetting hedge leg, in rupees" },
            { symbol: "K", meaning: "Strike price of the protective put option, in rupees" },
            { symbol: "S_T", meaning: "Underlying settlement price at expiry, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Protective put hedge and losing scenarios on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose a holder owns 100 shares of hypothetical Cauvery Power Ltd valued at ₹300 per share (₹30,000 total) and buys 1 hypothetical lot of 100 units of a ₹295 put option for ₹6 per unit (₹600 upfront premium) to hedge against a sharp drop. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Losing hedged scenario if price drops to ₹270 at expiry",
              detail:
                "Share leg P&L = (₹270 − ₹300) × 100 = −₹3,000. Put payoff = max(0, ₹295 − ₹270) = ₹25 per unit; put net P&L = (₹25 − ₹6) × 100 = +₹1,900. Combined net P&L = −₹3,000 + ₹1,900 = −₹1,100 (capped instead of losing −₹3,000, yet still a −₹1,100 loss).",
            },
            {
              label: "Losing sideways scenario if price stays at ₹300 at expiry",
              detail:
                "Share leg P&L = (₹300 − ₹300) × 100 = ₹0. Put payoff = max(0, ₹295 − ₹300) = ₹0; put net P&L = −₹6 × 100 = −₹600 (100% of premium paid). Combined net P&L = ₹0 − ₹600 = −₹600.",
            },
            {
              label: "Rising price comparison if price climbs to ₹320 at expiry",
              detail:
                "Share leg P&L = (₹320 − ₹300) × 100 = +₹2,000. Put expires at ₹0 for a −₹600 net premium cost. Combined net P&L = +₹2,000 − ₹600 = +₹1,400.",
            },
            {
              label: "Unhedged long futures loss comparison if price drops from ₹300 to ₹286",
              detail:
                "An unhedged long futures position of 100 units entered at ₹300 and exited at ₹286 loses (₹286 − ₹300) × 100 = −₹1,400 per lot.",
            },
          ],
          interpretation:
            "In this hypothetical example, buying the ₹295 put for ₹6 per unit reduced a −₹3,000 share decline at ₹270 to a −₹1,100 combined loss, while costing −₹600 when shares stayed flat at ₹300 and reducing upside gains at ₹320 from +₹2,000 to +₹1,400.",
        },
      ],
    },
    {
      heading: "Limits of hedging and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Hedging is a core risk-transfer tool, yet misunderstanding its trade-offs causes common errors.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Assuming a hedge eliminates all risk:** Option premiums, strike deductibles, basis shifts, and expiry mismatches mean losses can still occur.",
            "**Selling uncovered options and calling it a hedge:** Writing an uncovered put or call collects limited premium while leaving large directional exposure.",
            "**Over-hedging or mismatched lot sizes:** Shorting more futures units than the underlying holding turns a hedge into a net directional short position.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Hedging",
      definition:
        "Taking an offsetting position in a related instrument—such as a put option or futures contract—to reduce potential losses from adverse price moves in a primary position.",
    },
    {
      term: "Protective put",
      definition:
        "A hedge combining a long underlying position with a long put option to limit downside below the put's strike price in exchange for the option premium.",
    },
    {
      term: "Basis risk",
      definition:
        "The risk that the price difference between the spot asset being hedged and the derivative hedge contract changes unexpectedly.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on leveraged derivative positions.",
    },
  ],
  commonMistakes: [
    "Expecting a hedged position to eliminate all losses or guarantee a profit regardless of where price settles.",
    "Ignoring the ongoing cost of option premiums or the upside cap created by a short futures hedge.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "Hedging pairs a primary exposure with an offsetting position—such as a protective put or short futures—to reduce specific downside risk.",
    "Hedging involves a cost or upside trade-off and does not guarantee profit or eliminate all loss.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What is the primary goal of hedging an existing asset position?",
      options: [
        "To reduce exposure to adverse price moves using an offsetting position, accepting a cost or upside trade-off",
        "To guarantee a profit in every market direction",
        "To eliminate all transaction fees and taxes",
        "To double the leverage on the existing position",
      ],
      correctIndex: 0,
      explanation:
        "Hedging uses an offsetting derivative or asset leg to dampen adverse price swings rather than guaranteeing profits.",
    },
    {
      question:
        "An investor holds 100 shares bought at ₹400 and buys 1 lot (100 units) of a ₹390 put for ₹7 per unit. If the stock closes at ₹370 at expiry, what is the combined net P&L before charges?",
      options: ["−₹1,700", "−₹3,000", "+₹1,300", "−₹700"],
      correctIndex: 0,
      explanation:
        "Share P&L = (₹370 − ₹400) × 100 = −₹3,000. Put net P&L = ((₹390 − ₹370) − ₹7) × 100 = +₹1,300. Combined net P&L = −₹3,000 + ₹1,300 = −₹1,700.",
    },
    {
      question:
        "A trader holds 1 hypothetical lot of 100 units of unhedged long futures entered at ₹280, and price drops to ₹266. What is the P&L per lot before charges?",
      options: ["+₹1,400", "−₹1,400", "−₹14", "+₹26,600"],
      correctIndex: 1,
      explanation:
        "Long futures P&L per unit is ₹266 − ₹280 = −₹14. Multiplied by 100 units, that is −₹1,400 per lot.",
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
        "A trader buys 1 hypothetical lot of 100 units of a protective put option for ₹8 per unit. If the put expires with zero intrinsic value, what is the net loss on the put leg per lot before charges?",
      options: ["₹0", "−₹8", "−₹800", "−₹80"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the put buyer loses the full upfront premium: −₹8 × 100 = −₹800 per lot.",
    },
    {
      question:
        "What happens if you hedge 100 shares by selling 100 units of a matching futures contract and the share price rises sharply?",
      options: [
        "Gains on the shares are offset by losses on the short futures hedge, capping net upside while the hedge is open",
        "Both the shares and the short futures gain money simultaneously",
        "The short futures contract automatically cancels without any settlement",
        "The hedge guarantees extra profit above the share gain",
      ],
      correctIndex: 0,
      explanation:
        "A short futures hedge offsets upward share gains with short futures losses, locking in a hedged value rather than capturing unlimited upside.",
    },
  ],
  faqs: [
    {
      question: "Why can a hedged stock position still lose money?",
      answer:
        "Because protective options cost upfront premium, strikes often sit below current market price (creating a deductible before protection starts), and hedges expire on fixed dates.",
    },
    {
      question: "What is the main difference between hedging with a long put and hedging with short futures?",
      answer:
        "A long put requires an upfront premium and limits downside below the strike while preserving upside above the premium cost, whereas short futures require margin and offset both downside drops and upside gains.",
    },
  ],
  related: [],
};