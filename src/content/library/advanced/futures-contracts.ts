import type { Lesson } from "@/content/types";

export const futuresContractsExplained: Lesson = {
  slug: "futures-contracts-explained",
  title: "Futures Contracts Explained",
  description:
    "Learn how futures contracts work, calculate long and short payoffs per unit and per lot, and see how leverage creates large or uncapped loss risk.",
  intro:
    "A futures contract is a standardized agreement to buy or sell an underlying asset at a set price on a future date, traded through an exchange and backed by margin. Because a modest deposit controls a larger notional value, futures magnify both gains and losses. This lesson explains futures mechanics, payoff maths, leverage risks, and losing scenarios.",
  level: "advanced",
  module: "futures-contracts",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-06",
  objectives: [
    "Explain what a futures contract is and how long and short futures positions behave as prices move.",
    "Calculate futures profit or loss per unit and per hypothetical lot across rising and falling prices.",
    "Identify who can lose more than initial margin in leveraged derivative positions.",
    "Evaluate scenarios where a futures position loses money or triggers additional margin demands.",
  ],
  sections: [
    {
      heading: "How a futures contract works",
      blocks: [
        {
          type: "paragraph",
          text: "A **futures contract** is a standardized agreement to buy or sell a specified quantity of an **underlying asset**—such as a share, index, commodity, or currency—at an agreed **futures price** on a future **expiry date**. Unlike custom over-the-counter forwards, futures trade on an exchange with standardized contract terms and clearing house settlement.",
        },
        {
          type: "paragraph",
          text: "Taking a **long futures** position means agreeing to buy at the futures price and gaining when the price rises above that level. Taking a **short futures** position means agreeing to sell at the futures price and gaining when the price falls below that level. Both sides hold binding obligations rather than optional rights.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract specifications and rules change",
          text: "Lot sizes, margin percentages, mark-to-market procedures, expiry schedules, circuit limits, and transaction charges vary across contracts and change over time. Check NSE, BSE, SEBI, or your broker for current rules.",
        },
      ],
    },
    {
      heading: "Leverage, margin, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Futures are leveraged instruments because traders post **margin**—collateral representing a fraction of the total contract value—to open and maintain a position. Leverage magnifies both percentage gains and percentage losses relative to the margin deposited.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A long option buyer can lose at most the **premium** paid upfront. By contrast, both long and short futures traders—as well as uncovered option sellers—can lose far more than their initial margin if the market moves sharply against them and they cannot meet additional margin calls. A short futures seller faces theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer faces heavy losses if the price falls sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Futures trading involves high leverage and rapid loss potential. Nothing in this lesson is a recommendation to buy, sell, or trade any futures contract or strategy.",
        },
      ],
    },
    {
      heading: "Futures payoff formulas and worked example",
      blocks: [
        {
          type: "paragraph",
          text: "Ignoring transaction charges, taxes, and financing effects, a long futures position's profit or loss per unit equals the exit or settlement price minus the entry futures price. A short futures position's profit or loss per unit equals the entry futures price minus the exit or settlement price. Multiplying by the lot size gives the total rupee impact per contract.",
        },
        {
          type: "formula",
          name: "Long futures profit or loss per unit",
          expression: "Long P&L = S_exit − F_entry",
          variables: [
            { symbol: "S_exit", meaning: "Exit or final settlement price of the futures contract, in rupees" },
            { symbol: "F_entry", meaning: "Entry price at which the futures contract was opened, in rupees" },
          ],
        },
        {
          type: "formula",
          name: "Short futures profit or loss per unit",
          expression: "Short P&L = F_entry − S_exit",
          variables: [
            { symbol: "F_entry", meaning: "Entry price at which the futures contract was opened, in rupees" },
            { symbol: "S_exit", meaning: "Exit or final settlement price of the futures contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Futures P&L on hypothetical Cauvery Textiles Ltd",
          scenario:
            "Hypothetical Cauvery Textiles Ltd futures trade at ₹400 per unit. Assume a hypothetical lot of 100 units. A trader goes long 1 lot at ₹400, while another trader goes short 1 lot at ₹400. Ignore brokerage, taxes, and exchange charges.",
          steps: [
            {
              label: "Notional contract value at entry",
              detail: "₹400 × 100 units = ₹40,000 notional value per lot.",
            },
            {
              label: "Scenario A (Price rises to ₹425)",
              detail: "Long futures P&L per unit = ₹425 − ₹400 = +₹25, or +₹25 × 100 = +₹2,500 per lot. Short futures P&L per unit = ₹400 − ₹425 = −₹25, or −₹25 × 100 = −₹2,500 per lot.",
            },
            {
              label: "Scenario B (Loss scenario for long futures: price falls to ₹365)",
              detail: "Long futures P&L per unit = ₹365 − ₹400 = −₹35, or −₹35 × 100 = −₹3,500 per lot. Short futures P&L per unit = ₹400 − ₹365 = +₹35, or +₹35 × 100 = +₹3,500 per lot.",
            },
            {
              label: "Severe price drop comparison (price falls to ₹280)",
              detail: "Long futures P&L per unit = ₹280 − ₹400 = −₹120, or −₹120 × 100 = −₹12,000 per lot—a 30% drop on the ₹40,000 notional value.",
            },
          ],
          interpretation:
            "In Scenario B, the long futures position loses ₹3,500 per lot on a ₹35 drop per unit, and in a steep fall to ₹280 it loses ₹12,000 per lot. If initial margin was smaller than ₹12,000, adverse price swings would trigger margin calls, and losses can exceed initial margin during sharp market moves.",
        },
      ],
    },
    {
      heading: "Managing futures risk and common traps",
      blocks: [
        {
          type: "paragraph",
          text: "Because futures positions are marked to market and carry two-sided price obligations, disciplined position sizing and risk limits matter far more than expecting smooth price trends.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Margin calls and forced liquidation:** Adverse moves reduce account equity and can require extra funds or result in positions being closed out.",
            "**Gap risk across sessions:** Overnight news or market openings can jump prices past stop levels.",
            "**Two-sided exposure:** Unlike a long option, a futures contract has no premium cap on adverse price movement.",
          ],
        },
        {
          type: "table",
          caption: "Long versus short futures summary (before charges)",
          headers: ["Feature", "Long futures", "Short futures"],
          rows: [
            ["Position obligation", "Agrees to buy at futures price", "Agrees to sell at futures price"],
            ["Profit or loss per unit", "S_exit − F_entry", "F_entry − S_exit"],
            ["Adverse price direction", "Falling prices", "Rising prices (theoretically uncapped)"],
            ["Margin and loss risk", "Can lose more than initial margin", "Can lose more than initial margin"],
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Futures contract",
      definition:
        "A standardized exchange-traded agreement to buy or sell an underlying asset at a set futures price on a future expiry date.",
    },
    {
      term: "Futures price",
      definition:
        "The agreed price per unit for a futures contract at a given time.",
    },
    {
      term: "Long futures",
      definition:
        "A futures position that gains when the futures price rises above the entry price and loses when it falls below.",
    },
    {
      term: "Short futures",
      definition:
        "A futures position that gains when the futures price falls below the entry price and loses when it rises above.",
    },
    {
      term: "Margin",
      definition:
        "Collateral deposited with a broker or clearing house to cover potential losses on futures positions.",
    },
  ],
  commonMistakes: [
    "Treating a futures contract like a long option where maximum loss is capped at a small upfront payment.",
    "Judging risk by the small margin required rather than the full notional contract value and lot size.",
    "Ignoring that both long and short futures positions can suffer losses larger than initial margin on sharp adverse moves.",
    "Forgetting to multiply per-unit price changes by the lot size when calculating rupee profit or loss.",
  ],
  keyTakeaways: [
    "A futures contract is a standardized binding agreement tied to an underlying asset and expiry date.",
    "Long futures P&L per unit is exit price minus entry price; short futures P&L per unit is entry price minus exit price.",
    "Futures use margin and leverage, so adverse price moves can cause losses larger than initial margin, with uncapped upside loss risk for short sellers.",
    "Always verify current lot sizes, margin rules, and exchange specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does taking a long futures position mean?",
      options: [
        "Agreeing to buy at the futures price and gaining when the price rises above entry",
        "Buying an option that gives the right to walk away with zero loss",
        "Receiving a fixed dividend with no price exposure",
        "Selling the asset today for immediate cash delivery with no expiry date",
      ],
      correctIndex: 0,
      explanation:
        "A long futures position is a binding commitment that gains when the price moves above the entry price and loses when it falls below.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of a futures contract at ₹300 and exits at ₹318. What is the profit per lot before charges?",
      options: ["+₹18", "+₹1,800", "−₹1,800", "+₹3,180"],
      correctIndex: 1,
      explanation:
        "Per-unit gain is ₹318 − ₹300 = ₹18. Multiplied by 100 units, profit is ₹18 × 100 = +₹1,800.",
    },
    {
      question:
        "A trader goes short 1 hypothetical lot of 100 units of a futures contract at ₹750 and the price rises to ₹770. What is the short futures P&L per lot before charges?",
      options: ["+₹2,000", "−₹2,000", "−₹20", "+₹20"],
      correctIndex: 1,
      explanation:
        "Short futures P&L per unit is ₹750 − ₹770 = −₹20. Multiplied by 100 units, that is −₹2,000 per lot.",
    },
    {
      question:
        "Who can lose more than initial margin in leveraged derivative trading if the market moves sharply against the position?",
      options: [
        "Only a buyer who paid full upfront option premium on a standalone long call",
        "Futures traders and uncovered option sellers",
        "An investor holding no derivative positions",
        "Nobody, because exchanges cap all losses at initial margin",
      ],
      correctIndex: 1,
      explanation:
        "Futures traders and uncovered option sellers hold leveraged obligations where sharp adverse price moves can create losses exceeding initial margin.",
    },
    {
      question:
        "A long futures position is opened at ₹1,200 on a hypothetical lot of 100 units. If the price falls to ₹1,155, what is the P&L per lot before charges?",
      options: ["+₹4,500", "−₹4,500", "−₹45", "+₹1,155"],
      correctIndex: 1,
      explanation:
        "Long P&L per unit is ₹1,155 − ₹1,200 = −₹45. Multiplied by 100 units, that is −₹4,500 per lot.",
    },
    {
      question:
        "Why does a short futures position carry severe risk if the underlying asset's price surges?",
      options: [
        "Because an asset's price has no upper ceiling, losses can grow large or theoretically uncapped as prices rise",
        "Because short futures automatically double in size when prices rise",
        "Because short futures cannot be closed before expiry",
        "Because margin is refunded when prices rise against a short position",
      ],
      correctIndex: 0,
      explanation:
        "A short position loses when prices rise, and because there is no ceiling on how high an asset price can go, potential losses on a rising market are theoretically uncapped.",
    },
  ],
  faqs: [
    {
      question: "How does a futures contract differ from holding shares in the cash market?",
      answer:
        "A futures contract is a leveraged derivative with a fixed expiry date and margin requirements, whereas buying shares in the cash market typically involves paying the full share price (subject to applicable rules) with no fixed contract expiry.",
    },
    {
      question: "Can a futures trader lose more than the margin money deposited?",
      answer:
        "Yes. Adverse price movements can cause losses larger than initial margin, leading to margin calls or forced close-outs, and potential losses can exceed deposited funds if the market moves sharply.",
    },
  ],
  related: [],
};