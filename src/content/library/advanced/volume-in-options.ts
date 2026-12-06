import type { Lesson } from "@/content/types";

export const volumeInOptionsExplained: Lesson = {
  slug: "volume-in-options-explained",
  title: "Volume in Options Explained",
  description:
    "Learn how option volume tracks traded contracts, calculate volume and payoffs per unit and per lot, and see leverage and loss risks.",
  intro:
    "Volume in options measures the total number of option contracts traded over a given period for a specific underlying asset, strike price, and expiry date. Tracking option volume helps show where trading activity is concentrated, though high volume does not guarantee future price direction or trading profit. This lesson explains option volume mechanics, worked calculations, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "volume-in-options",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Define option volume and explain how it differs from open interest and underlying equity volume.",
    "Calculate total option volume, traded unit volume, and option payoffs per unit and per hypothetical lot.",
    "Identify clearly who can lose more than the premium or initial margin in leveraged derivative positions.",
    "Evaluate scenarios where an option position loses money despite high or low traded volume.",
  ],
  sections: [
    {
      heading: "What option volume measures",
      blocks: [
        {
          type: "paragraph",
          text: "**Option volume** is the total count of option contracts traded over a chosen window—such as a trading session—for a specific **underlying asset**, **strike price**, and **expiry date**. Each matched trade between a buyer and a seller adds one contract to volume, whether that trade opens a new position or closes an existing one.",
        },
        {
          type: "paragraph",
          text: "Volume differs from **open interest**, which counts active, unsettled contracts standing open at a point in time. A contract can record high volume in a day while existing holders close out positions, leaving open interest flat or lower.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract terms and market rules vary",
          text: "Lot sizes, strike intervals, margin requirements, expiry schedules, settlement procedures, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Options are leveraged instruments because a relatively small **premium** or **margin** deposit controls exposure to a larger notional contract value. High trading volume does not remove leverage risk or prevent sharp percentage losses when price moves adversely.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, an uncovered option seller collects the premium upfront and posts margin, yet can lose far more than the premium received—and potentially more than initial margin if the underlying moves sharply against the position and margin calls go unmet. An uncovered call seller faces theoretically unlimited loss because a share price has no upper ceiling, while an uncovered put seller or futures trader faces heavy adverse losses when prices move sharply against them.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Heavy option volume does not guarantee price continuation, a reversal, or a profitable trade. Nothing in this lesson is a recommendation to buy, sell, or trade any option or strategy.",
        },
      ],
    },
    {
      heading: "Volume and payoff formulas with worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Multiplying traded option contracts by a hypothetical lot size converts contract volume into underlying unit volume. At expiry, ignoring brokerage, taxes, and exchange fees, a long call's net profit or loss per unit is max(0, S_T − K) minus call premium paid.",
        },
        {
          type: "formula",
          name: "Traded underlying units from option volume",
          expression: "Traded units = Option volume (contracts) × Lot size",
          variables: [
            { symbol: "Traded units", meaning: "Total underlying units represented by traded option contracts" },
            { symbol: "Option volume", meaning: "Number of option contracts traded over the period" },
            { symbol: "Lot size", meaning: "Number of underlying units in one contract" },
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
          title: "Option volume and payoff illustration on hypothetical Sarayu Alloys Ltd",
          scenario:
            "Hypothetical Sarayu Alloys Ltd trades at ₹500. Assume a hypothetical lot of 100 units. During a session, 350 contracts of the ₹520 call option trade at ₹9 per unit and 250 contracts of the ₹480 put option trade at ₹8 per unit. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Total option volume and traded unit equivalents",
              detail:
                "Total option volume across both contracts = 350 + 250 = 600 contracts. At 100 hypothetical units per lot, that equals 600 × 100 = 60,000 underlying units (35,000 units in the ₹520 call and 25,000 units in the ₹480 put).",
            },
            {
              label: "Buying 1 lot of the ₹520 call at ₹9 per unit",
              detail:
                "Upfront cost = ₹9 × 100 = ₹900 (maximum loss on the standalone call). Breakeven at expiry = ₹520 + ₹9 = ₹529.",
            },
            {
              label: "Favourable expiry scenario (S_T = ₹536)",
              detail:
                "Call payoff = max(0, ₹536 − ₹520) = ₹16 per unit. Net profit = (₹16 − ₹9) × 100 = +₹700 per lot.",
            },
            {
              label: "Losing expiry scenario (S_T = ₹512)",
              detail:
                "At ₹512, the ₹520 call has payoff max(0, ₹512 − ₹520) = ₹0 and expires worthless, losing −₹9 × 100 = −₹900 per lot (100% of premium paid).",
            },
          ],
          interpretation:
            "In this hypothetical session, 600 option contracts traded across the two strikes, representing 60,000 underlying units. Even on a contract with active session volume, buying the ₹520 call at ₹9 lost 100% of its ₹900 outlay when the share closed at ₹512 at expiry—and an uncovered seller of that call at ₹9 would lose (₹560 − ₹520) × 100 − ₹900 = −₹3,100 per lot if the share surged to ₹560.",
        },
      ],
    },
    {
      heading: "Limits of option volume and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Option volume shows trading activity, not whether a trade will succeed or how positions are hedged.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**High volume does not equal price certainty:** Heavy trading can occur on both sides of a move or during unwinds and hedges.",
            "**Volume is not open interest:** Closing trades add to volume without adding to open interest.",
            "**Low volume can mean wider spreads:** Less active strikes may have wider bid-ask gaps and higher execution slippage.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Option volume",
      definition:
        "The total number of option contracts traded over a specified time period for a given contract series.",
    },
    {
      term: "Open interest",
      definition:
        "The total number of active, unsettled derivative contracts open at a given point in time.",
    },
    {
      term: "Premium",
      definition:
        "The market price per unit of an option contract paid by the buyer and received by the seller.",
    },
    {
      term: "Margin",
      definition:
        "Collateral posted with a broker or clearing house to cover potential losses on derivative positions.",
    },
  ],
  commonMistakes: [
    "Confusing daily option volume with open interest or with the underlying stock's cash-market share volume.",
    "Treating high option volume as proof that a price move will continue or produce a profit.",
    "Forgetting that uncovered option sellers and futures traders can lose more than collected premium or initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit premiums and payoffs by the lot size.",
  ],
  keyTakeaways: [
    "Option volume counts total option contracts traded over a period, whereas open interest counts active, unsettled contracts at a point in time.",
    "High option volume reflects market activity, not a guaranteed future price direction or trading profit.",
    "Long option buyers risk up to the premium paid, whereas uncovered option sellers and futures traders can lose more than collected premium or initial margin.",
    "Verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does option volume measure?",
      options: [
        "The total number of option contracts traded over a specified period for a given contract series",
        "The trading profit earned by option buyers during a session",
        "The total cash dividends paid by the underlying company",
        "The fixed margin percentage set for all derivatives",
      ],
      correctIndex: 0,
      explanation:
        "Option volume counts all option contracts traded during a given time window.",
    },
    {
      question:
        "During a session, 220 call contracts and 180 put contracts trade on a hypothetical lot of 100 units. How many total underlying units do these traded contracts represent?",
      options: ["400 units", "4,000 units", "40,000 units", "22,000 units"],
      correctIndex: 2,
      explanation:
        "Total option volume is 220 + 180 = 400 contracts. Multiplied by 100 units per lot, that equals 40,000 underlying units.",
    },
    {
      question:
        "How does option volume differ from open interest?",
      options: [
        "Option volume counts all contracts traded over a period, while open interest counts active, unsettled contracts open at a point in time",
        "Open interest counts only closing trades, while volume counts only new positions",
        "Option volume cannot change during a trading session",
        "Open interest measures the underlying company's market capitalization",
      ],
      correctIndex: 0,
      explanation:
        "Volume sums trades over a period (including closing trades), whereas open interest tracks unsettled contracts standing open at a given moment.",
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
        "A trader buys 1 hypothetical lot of 100 units of a call option for ₹11 per unit on an actively traded strike. If the call expires with zero intrinsic value, what is the net loss per lot before charges?",
      options: ["₹0", "−₹11", "−₹1,100", "−₹110"],
      correctIndex: 2,
      explanation:
        "With zero intrinsic value at expiry, the buyer loses the full upfront premium: −₹11 × 100 = −₹1,100 per lot.",
    },
    {
      question:
        "A long call is bought at a strike of ₹750 for ₹15 per unit. What is the breakeven price at expiry before charges?",
      options: ["₹735", "₹765", "₹750", "₹780"],
      correctIndex: 1,
      explanation:
        "Long call breakeven at expiry is strike plus call premium paid: ₹750 + ₹15 = ₹765.",
    },
  ],
  faqs: [
    {
      question: "Can option volume go up while open interest goes down on the same day?",
      answer:
        "Yes. If existing buyers and sellers close out open contracts during the session, those closing trades add to volume while reducing the number of unsettled contracts remaining open.",
    },
    {
      question: "Does high volume on a strike mean a long option on that strike cannot expire worthless?",
      answer:
        "No. High volume shows active trading interest, not where the underlying asset will finish at expiry; an option without enough intrinsic value at expiry can still lose 100% of its premium.",
    },
  ],
  related: [],
};