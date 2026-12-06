import type { Lesson } from "@/content/types";

export const futuresTradingIntroduction: Lesson = {
  slug: "futures-trading-introduction",
  title: "Futures Trading Introduction",
  description:
    "Learn how standardized futures contracts work, how margin and daily mark-to-market settlement operate, calculate P&L per unit and lot, and see leverage risks.",
  intro:
    "A futures contract is a standardized, exchange-traded agreement obligating the buyer to purchase—and the seller to sell—a specified quantity of an underlying asset at a predetermined price on a fixed expiry date (or settle the price difference in cash). Trading futures provides leveraged directional and hedging exposure rather than guaranteeing profit or capping downside risk. This lesson covers futures contract mechanics, worked P&L calculations, leverage risks, and losing scenarios.",
  level: "specialisations",
  module: "futures-trading",
  order: 1,
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07",
  objectives: [
    "Explain the core specifications of an exchange-traded futures contract: underlying asset, lot size, expiry date, and settlement mechanism.",
    "Distinguish between initial margin, exposure margin, and daily mark-to-market (MTM) settlement.",
    "Calculate notional contract value, margin utilization, and long or short futures P&L per unit and per hypothetical lot on hypothetical data.",
    "Identify clearly who can lose more than initial margin in leveraged derivative positions.",
  ],
  sections: [
    {
      heading: "How standardized futures contracts work",
      blocks: [
        {
          type: "paragraph",
          text: "Unlike buying cash shares outright, entering a **futures contract** creates a binding bilateral obligation settled through an exchange clearing corporation:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Long versus short futures:** A long futures buyer profits if the futures price rises above entry and loses if it falls; a short futures seller profits if the futures price falls below entry and loses if it rises.",
            "**Standardized contract multiplier (lot size):** Every exchange-traded futures contract specifies a fixed lot size so one contract represents a standardized notional value.",
            "**Initial margin and daily mark-to-market (MTM):** Rather than paying 100% of the notional value upfront, both buyer and seller post initial and exposure **margin** collateral, and profits or losses are settled daily in cash against the daily settlement price.",
            "**Expiry and roll:** Contracts expire on scheduled dates; positions not closed prior to expiry are settled via cash settlement or physical delivery depending on exchange contract rules.",
          ],
        },
        {
          type: "paragraph",
          text: "All figures in this lesson are simplified hypothetical illustrations for learning, not live market quotes or trading signals.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Lot sizes, margin norms, and settlement rules vary",
          text: "Contract lot sizes, SPAN and exposure margin percentages, peak margin rules, expiry days, physical versus cash settlement rules, and statutory charges vary across segments and contracts and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Leverage, sellers, and who can lose more",
      blocks: [
        {
          type: "paragraph",
          text: "Because **margin** represents only a fraction of total notional contract exposure, futures contracts carry substantial financial leverage. A modest percentage move in the underlying asset produces a much larger percentage gain or loss relative to the margin posted.",
        },
        {
          type: "paragraph",
          text: "Who can lose more than the premium or initial margin? A standalone long option buyer can lose at most the **premium** paid upfront. By contrast, futures traders (both long and short) and uncovered option sellers hold leveraged obligations where sharp adverse price moves—or overnight gaps—can produce losses larger than initial margin or the premium collected, and potentially larger than deposited account funds if margin calls go unmet. A short futures seller (like an uncovered call seller) faces theoretically unlimited loss if the underlying price rises without a ceiling, while a long futures buyer (like an uncovered put seller) faces heavy losses if the price drops sharply toward zero.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and no trading recommendation",
          text: "Using futures for directional trading or hedging does not guarantee profit or protect against adverse gaps and margin calls. Nothing in this lesson is a recommendation to buy, sell, or trade any security or derivative.",
        },
      ],
    },
    {
      heading: "Futures notional value, MTM, and worked P&L example",
      blocks: [
        {
          type: "paragraph",
          text: "Notional contract value equals futures price per unit multiplied by lot size. Ignoring brokerage, taxes, and exchange fees, per-unit profit or loss on a long futures position is exit price minus entry price, and per-unit profit or loss on a short futures position is entry price minus exit price.",
        },
        {
          type: "formula",
          name: "Notional value, long futures P&L per unit, and short futures P&L per unit",
          expression: "Notional = F × Lot;  Long P&L = S_exit − F_entry;  Short P&L = F_entry − S_exit",
          variables: [
            { symbol: "F, Lot", meaning: "Futures price per unit (in rupees) and contract lot size (in units)" },
            { symbol: "F_entry, S_exit", meaning: "Futures entry and exit (or settlement) prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Margin leverage and losing long and short futures scenarios on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose hypothetical Cauvery Power Ltd futures trade at ₹320 per unit with a hypothetical lot size of 100 units (notional value = ₹320 × 100 = ₹32,000) and an assumed illustrative initial margin of ₹6,400 per lot (20% of notional value). Ignore brokerage, taxes, and daily interest.",
          steps: [
            {
              label: "Losing long futures scenario if price drops from ₹320 to ₹298",
              detail:
                "Suppose a trader goes long 1 lot (100 units) at ₹320 and exits after a drop to ₹298. Long P&L = (₹298 − ₹320) × 100 = −₹2,200 per lot (₹22 loss per unit). While the underlying fell −6.88%, the loss equals −34.38% of the ₹6,400 initial margin.",
            },
            {
              label: "Severe adverse move exceeding initial margin if price gaps to ₹248",
              detail:
                "If an adverse shock instead drove the price down ₹72 per unit from ₹320 to ₹248, long futures loss would be (₹248 − ₹320) × 100 = −₹7,200 per lot—exceeding the entire ₹6,400 initial margin posted by ₹800.",
            },
            {
              label: "Losing short futures scenario if a seller shorts 1 lot at ₹320 and price rallies to ₹345",
              detail:
                "If a trader instead goes short 1 lot at ₹320 and price rallies to ₹345, short futures P&L = (₹320 − ₹345) × 100 = −₹2,500 per lot (₹25 loss per unit).",
            },
            {
              label: "Losing long call comparison if a trader buys 1 lot of a ₹325 call for ₹8 and price closes at ₹298",
              detail:
                "Payoff = max(0, ₹298 − ₹325) = ₹0; net loss = −₹8 × 100 = −₹800 per lot (100% of premium paid, capped at the upfront outlay).",
            },
          ],
          interpretation:
            "In this hypothetical example, controlling a ₹32,000 contract with ₹6,400 of initial margin amplified a −₹22 per-unit drop into a −₹2,200 loss (−34.38% of margin), while a −₹72 gap to ₹248 produced a −₹7,200 loss exceeding the initial margin—illustrating why futures traders can lose more than their initial margin deposit.",
        },
        {
          type: "table",
          caption: "Comparing cash equity, long futures, short futures, and long options",
          headers: ["Instrument / Side", "Upfront requirement", "Maximum potential loss"],
          rows: [
            ["Cash equity (own funds)", "100% of share purchase value", "Limited to 100% of capital invested if price falls to zero"],
            ["Long futures", "Initial + exposure margin (fraction of notional)", "Can exceed initial margin; heavy loss if price drops sharply toward zero"],
            ["Short futures", "Initial + exposure margin (fraction of notional)", "Can exceed initial margin; theoretically unlimited if price rises without bound"],
            ["Standalone long option", "100% of option premium paid upfront", "Strictly capped at the upfront premium paid"],
          ],
        },
      ],
    },
    {
      heading: "Common beginner traps in futures trading",
      blocks: [
        {
          type: "paragraph",
          text: "Understanding contract mechanics prevents costly misunderstandings when transitioning from cash equities to futures:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**Judging exposure by margin instead of notional value:** Posting ₹6,400 margin does not mean your risk is capped at ₹6,400; your market sensitivity is governed by the full ₹32,000 notional contract size.",
            "**Ignoring daily mark-to-market (MTM) cash outflows:** Even if you plan to hold until expiry, daily MTM losses are debited from your ledger every day and must be funded to avoid forced square-off.",
            "**Holding expiring physical-delivery stock futures without checking tender rules:** Indian single-stock futures settle physically at expiry, requiring full delivery value or higher near-expiry margins if not closed beforehand.",
          ],
        },
      ],
    },
  ],
  terminology: [
    {
      term: "Futures contract",
      definition:
        "A standardized, exchange-traded derivative contract obligating the buyer to buy and the seller to sell an underlying asset at a set price on a specified expiry date.",
    },
    {
      term: "Initial margin",
      definition:
        "The upfront collateral deposit required by an exchange and broker to open a futures position and cover potential near-term price fluctuations.",
    },
    {
      term: "Mark-to-market (MTM)",
      definition:
        "The daily accounting and cash settlement process that credits gains and debits losses on open futures positions based on each day's official settlement price.",
    },
    {
      term: "Notional value",
      definition:
        "The total underlying contract value controlled by a derivative position, equal to the contract price per unit multiplied by the lot size.",
    },
  ],
  commonMistakes: [
    "Confusing the initial margin deposit with the maximum amount that can be lost on a futures trade.",
    "Ignoring daily mark-to-market cash debits and physical delivery margin hikes near contract expiry.",
    "Forgetting that both long and short futures traders—as well as uncovered option sellers—can lose more than initial margin or collected premium on sharp adverse moves.",
    "Forgetting to multiply per-unit price moves or premiums by the lot size.",
  ],
  keyTakeaways: [
    "A futures contract is a standardized exchange-traded obligation to buy or sell an underlying asset at a predetermined price on expiry, settled daily via mark-to-market.",
    "Futures use margin leverage, amplifying both gains and losses relative to deposited capital and offering no guarantee of profit.",
    "Long option buyers risk up to the premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Verify current lot sizes, margin rules, expiry dates, and physical versus cash settlement specifications with NSE, BSE, SEBI, or your broker.",
  ],
  quiz: [
    {
      question:
        "What does entering a long futures contract obligate the buyer to do if the contract is held to expiry?",
      options: [
        "Buy the underlying asset at the contracted futures price (or settle the price difference under exchange settlement rules)",
        "Walk away with zero obligation if the market price falls below entry",
        "Receive guaranteed daily interest from the exchange",
        "Convert the futures contract automatically into a free call option",
      ],
      correctIndex: 0,
      explanation:
        "Unlike an option buyer who holds a right without obligation, a futures buyer enters a binding contract settled daily via MTM and at expiry.",
    },
    {
      question:
        "A futures contract trades at ₹450 per unit with a hypothetical lot size of 100 units. What is the notional contract value?",
      options: ["₹45,000", "₹4,500", "₹4,50,000", "₹450"],
      correctIndex: 0,
      explanation:
        "Notional value = ₹450 × 100 units = ₹45,000.",
    },
    {
      question:
        "A trader goes long 1 hypothetical lot of 100 units of futures at ₹340 and exits at ₹326. What is the P&L per lot before charges?",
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
        "What is the purpose of daily mark-to-market (MTM) settlement in futures trading?",
      options: [
        "To settle each day's price gains and losses in cash against the daily settlement price so counterparty losses do not accumulate unchecked",
        "To refund losing trades at the end of every week",
        "To eliminate margin requirements after the first trading day",
        "To lock the futures price so it cannot move overnight",
      ],
      correctIndex: 0,
      explanation:
        "Daily MTM credits profits and debits losses every trading day, maintaining clearing-house integrity.",
    },
  ],
  faqs: [
    {
      question: "Do I have to hold a futures contract until its expiry date?",
      answer:
        "No. You can close an open futures position at any time during market hours before expiry by placing an offsetting trade (selling to close a long position, or buying to close a short position).",
    },
    {
      question: "Why can a futures trader lose more than the initial margin deposited?",
      answer:
        "Because initial margin is only a percentage of total notional exposure; a large adverse price move or overnight gap can generate a rupee loss greater than the margin collateral posted.",
    },
  ],
  related: [],
};