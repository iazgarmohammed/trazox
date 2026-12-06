import type { Lesson } from "@/content/types";

export const putCallRatioExplained: Lesson = {
  slug: "put-call-ratio-explained",
  title: "Put-Call Ratio Explained",
  description:
    "Learn how the put-call ratio (PCR) is calculated from open interest or volume, work through examples per unit and per lot, and see its limits.",
  intro:
    "The put-call ratio (PCR) compares put option activity against call option activity for a given underlying asset and expiry scope, using either open interest or trading volume. While market participants watch PCR as a gauge of option positioning, it is a descriptive ratio rather than a standalone signal of future direction. This lesson covers PCR formulas, worked examples, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "put-call-ratio",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define the put-call ratio (PCR) and distinguish open-interest PCR from volume-based PCR.",
    "Calculate PCR from hypothetical option figures and compute option payoffs per unit and per hypothetical lot.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where trading based on PCR readings loses money.",
  ],
  sections: [
    {
      heading: "What the put-call ratio measures",
      blocks: [
        {
          type: "paragraph",
          text: "The **put-call ratio** (**PCR**) is a market-activity indicator calculated by dividing total **put option** contracts by total **call option** contracts for a chosen underlying asset, expiry, or set of expiries. Depending on the data source, PCR is computed either from **open interest** (active, unsettled contracts) or from **traded volume** (contracts traded during a session).",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**PCR above 1.00:** More put contracts than call contracts are open (or traded) in the measured scope.",
            "**PCR equal to 1.00:** Put contracts and call contracts are equal in number.",
            "**PCR below 1.00:** More call contracts than put contracts are open (or traded) in the measured scope.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Calculation scope and contract rules vary",
          text: "Different data providers calculate PCR across a single expiry, all expiries combined, or selected strikes, and lot sizes, margin rules, expiry schedules, and transaction charges vary and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options and futures are leveraged instruments because a relatively small premium or **margin** deposit controls exposure to a larger notional contract value. Leverage magnifies percentage gains and losses regardless of what an indicator like PCR shows.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying moves sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller or futures trader faces heavy adverse losses when prices move sharply against them.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "A high or low put-call ratio does not guarantee a market reversal, continuation, or profit. Nothing in this lesson is a recommendation to buy, sell, or trade any option or strategy.",
        },
      ],
    },
    {
      heading: "PCR formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Below are the formulas for open-interest PCR and volume PCR, rounded to two decimal places where needed.",
        },
        {
          type: "formula",
          name: "Open-interest put-call ratio",
          expression: "PCR (OI) = Total put open interest ÷ Total call open interest",
          variables: [
            { symbol: "Total put open interest", meaning: "Sum of open put contracts across the chosen strikes and expiries" },
            { symbol: "Total call open interest", meaning: "Sum of open call contracts across the chosen strikes and expiries" },
          ],
        },
        {
          type: "formula",
          name: "Volume put-call ratio",
          expression: "PCR (Volume) = Total put volume ÷ Total call volume",
          variables: [
            { symbol: "Total put volume", meaning: "Total put contracts traded during the session" },
            { symbol: "Total call volume", meaning: "Total call contracts traded during the session" },
          ],
        },
        {
          type: "example",
          title: "Computing PCR and evaluating a trade on hypothetical Kaveri Infra Ltd",
          scenario:
            "Hypothetical Kaveri Infra Ltd trades at ₹400. Assume a hypothetical lot of 100 units. Across the active option chain for the current expiry, total put open interest is 1,350 contracts and total call open interest is 900 contracts. During the session, 600 put contracts and 750 call contracts trade. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Calculate open-interest PCR",
              detail: "PCR (OI) = 1,350 ÷ 900 = 1.50.",
            },
            {
              label: "Calculate volume PCR",
              detail: "PCR (Volume) = 600 ÷ 750 = 0.80.",
            },
            {
              label: "Losing long call scenario after seeing a high OI PCR",
              detail:
                "Suppose a trader interprets the 1.50 OI PCR as a sign of a bounce and buys 1 hypothetical lot of 100 units of a ₹410 call option at ₹11 per unit (₹1,100 outlay). Instead of rallying, Kaveri Infra drops to ₹385 at expiry. The ₹410 call has intrinsic value max(0, ₹385 − ₹410) = ₹0 and expires worthless, producing a net loss of −₹11 × 100 = −₹1,100 per lot (100% of premium paid).",
            },
            {
              label: "Losing uncovered short put scenario in the same drop",
              detail:
                "If instead a trader wrote 1 lot of an uncovered ₹400 put for ₹12 per unit (₹1,200 collected) expecting support, at ₹385 expiry the put obligation is ₹400 − ₹385 = ₹15 per unit, resulting in a net loss of (₹12 − ₹15) × 100 = −₹300 per lot—and far larger losses if the share dropped deeper.",
            },
          ],
          interpretation:
            "In this hypothetical example, open-interest PCR was 1.50 while volume PCR was 0.80, showing how two valid PCR measures can differ on the same day. Even with a 1.50 OI PCR, the underlying dropped to ₹385, wiping out 100% of the long call buyer's ₹1,100 premium and creating a loss for the uncovered put writer.",
        },
      ],
    },
    {
      heading: "Limits of the put-call ratio and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Because options are used for hedging, spreads, and short-volatility strategies as well as directional bets, PCR readings can be misread easily.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Hedging inflates put activity:** Institutional or portfolio holders often buy puts to protect shares, raising PCR without signalling an imminent upward bounce.",
            "**Cannot separate buyers from writers:** A high put open interest count reflects both put buyers and put writers, not which side holds more conviction.",
            "**Context and scope matter:** Comparing an all-expiry PCR against a single-expiry PCR produces different numbers and misleading comparisons.",
          ],
        },
        {
          type: "table",
          caption: "Comparing open-interest PCR and volume PCR",
          headers: ["Measure", "Numerator and denominator", "What it reflects", "Key limitation"],
          rows: [
            ["PCR (OI)", "Put open interest ÷ Call open interest", "Cumulative unsettled put versus call contracts", "Includes hedges and multi-leg positions; shifts near expiry rolls"],
            ["PCR (Volume)", "Put traded volume ÷ Call traded volume", "Intraday or session trading activity in puts versus calls", "Can swing sharply on single-day flows without showing net open risk"],
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Put-call ratio (PCR)",
      definition:
        "The ratio of put option open interest or traded volume divided by call option open interest or traded volume for a chosen underlying and scope.",
    },
    {
      term: "Open interest",
      definition:
        "The total number of active, unsettled derivative contracts open at a given point in time.",
    },
    {
      term: "Volume",
      definition:
        "The total number of contracts traded during a specified session or period.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on derivative positions.",
    },
  ],
  commonMistakes: [
    "Treating a PCR above 1.00 or below 1.00 as a mechanical buy or sell trigger without accounting for hedging flows and price risk.",
    "Mixing up open-interest PCR and volume-based PCR when comparing numbers across dates or websites.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit premiums and payoffs by the lot size.",
  ],
  keyTakeaways: [
    "Put-call ratio (PCR) divides put open interest or volume by call open interest or volume for a chosen underlying and expiry scope.",
    "PCR summarizes option activity and hedging flows, not a guaranteed future price direction or profit.",
    "Long option buyers risk up to the premium paid, whereas uncovered option sellers and futures traders can lose more than collected premium or initial margin.",
    "Verify current contract specifications, lot sizes, and market rules with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "How is the open-interest put-call ratio (PCR) calculated?",
      options: [
        "Total call open interest ÷ Total put open interest",
        "Total put open interest ÷ Total call open interest",
        "Total put open interest − Total call open interest",
        "Underlying share price ÷ Total option open interest",
      ],
      correctIndex: 1,
      explanation:
        "Open-interest PCR divides total put open interest by total call open interest for the selected scope.",
    },
    {
      question:
        "In a hypothetical expiry series, total put open interest is 2,400 contracts and total call open interest is 1,600 contracts. What is the open-interest PCR?",
      options: ["0.67", "1.50", "800", "2.40"],
      correctIndex: 1,
      explanation:
        "2,400 ÷ 1,600 = 1.50. Dividing 1,600 by 2,400 gives 0.67, which inverts the ratio.",
    },
    {
      question:
        "During a session, 540 put contracts and 900 call contracts are traded. What is the volume-based PCR?",
      options: ["0.60", "1.67", "0.36", "1.44"],
      correctIndex: 0,
      explanation:
        "540 ÷ 900 = 0.60. Dividing 900 by 540 gives 1.67, which inverts the ratio.",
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
        "A trader buys 1 hypothetical lot of 100 units of a ₹500 call at ₹13 per unit after checking PCR. If the share closes at ₹492 at expiry, what is the net loss per lot before charges?",
      options: ["₹0", "−₹800", "−₹1,300", "−₹13"],
      correctIndex: 2,
      explanation:
        "At ₹492, the ₹500 call expires out of the money with zero intrinsic value, losing the full ₹13 × 100 = −₹1,300 per lot.",
    },
    {
      question:
        "Why can a high put-call ratio fail to signal an upward market rally?",
      options: [
        "High put activity can reflect portfolio hedging or ongoing downward pressure rather than an imminent reversal",
        "Put-call ratios are fixed once a year by the exchange",
        "A high put-call ratio means call options have expired early",
        "Put options cannot be traded when PCR exceeds 1.00",
      ],
      correctIndex: 0,
      explanation:
        "Put volume and open interest include protective hedging and active downside positioning, so a high PCR does not ensure a rally.",
    },
  ],
  faqs: [
    {
      question: "Why do different websites sometimes report different PCR numbers for the same underlying?",
      answer:
        "One source may report open-interest PCR while another reports volume PCR, or one may include only the nearest expiry while another sums across all listed expiries.",
    },
    {
      question: "Can PCR alone tell you whether traders are buying puts or writing puts?",
      answer:
        "No. Every open option contract has both a buyer and a seller, so aggregate PCR figures do not separate whether positions were initiated by buyers seeking protection or writers collecting premium.",
    },
  ],
  related: [],
};