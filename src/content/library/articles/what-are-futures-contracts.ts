import type { Article } from "@/content/article-types";

export const whatAreFuturesContractsArticle: Article = {
  slug: "what-are-futures-contracts",
  title: "What Are Futures Contracts?",
  description:
    "Learn how standardized futures contracts work, how margin and daily mark-to-market settlement operate, see a worked example, and understand leverage risks.",
  category: "derivatives",
  tags: ["futures contracts", "derivatives", "margin", "mark to market", "leverage"],
  featured: false,
  intro:
    "A futures contract is a standardized, exchange-traded agreement obligating the buyer to buy—and the seller to sell—a fixed quantity of an underlying asset at a predetermined price on a specified expiry date, or settle the price difference under exchange rules. Trading futures provides leveraged exposure for hedging or directional views rather than guaranteeing profit or capping losses.",
  sections: [
    {
      heading: "How a futures contract works",
      blocks: [
        {
          type: "paragraph",
          text: "Unlike buying shares outright in the cash market, entering a **futures contract** creates a binding obligation for both sides, cleared and guaranteed by an exchange clearing corporation. A **long futures** position benefits if the futures price rises above entry and loses if it falls, whereas a **short futures** position benefits if the futures price falls below entry and loses if it rises.",
        },
        {
          type: "paragraph",
          text: "Each contract specifies a standardized underlying asset, a fixed contract multiplier (**lot size**), an **expiry date**, and either cash settlement or physical delivery at expiry. Positions do not have to be held until expiration—traders routinely close open futures before expiry by entering an offsetting trade.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract specifications and margin rules vary",
          text: "Lot sizes, initial and exposure margin percentages, peak margin rules, expiry calendars, physical versus cash settlement rules, and statutory charges vary across segments, exchanges, and brokers and change over time. Check NSE, BSE, SEBI, or your broker for current rules.",
        },
      ],
    },
    {
      heading: "Margin leverage and daily mark-to-market settlement",
      blocks: [
        {
          type: "paragraph",
          text: "Rather than paying 100% of total notional contract value upfront, both futures buyers and futures sellers deposit **margin** collateral. Because margin is only a fraction of total contract exposure, small percentage moves in the underlying produce much larger percentage gains or losses relative to the capital put up.",
        },
        {
          type: "paragraph",
          text: "Exchanges run daily **mark-to-market (MTM)** settlement at the end of each trading session, crediting gains and debiting losses in cash against the official settlement price. If losses erode available margin below required levels, the trader must add funds immediately or face forced position closure. For deeper coverage, see [Futures Trading Introduction](/learn/specialisations/futures-trading/futures-trading-introduction) and [Futures Contracts Explained](/learn/advanced/futures-contracts/futures-contracts-explained).",
        },
        {
          type: "table",
          caption: "Comparing cash shares, long futures, short futures, and standalone long options",
          headers: ["Position", "Upfront capital requirement", "Maximum potential loss"],
          rows: [
            ["Cash equity (own funds)", "Full purchase value of shares", "Capped at 100% of capital invested if price drops to zero"],
            ["Long futures", "Initial and exposure margin deposit", "Can exceed initial margin; heavy loss if price falls sharply toward zero"],
            ["Short futures", "Initial and exposure margin deposit", "Can exceed initial margin; theoretically unlimited if price rises without bound"],
            ["Standalone long option", "Full option premium paid upfront", "Strictly capped at 100% of the premium paid upfront"],
          ],
        },
      ],
    },
    {
      heading: "Worked example: margin leverage and losing futures trades",
      blocks: [
        {
          type: "formula",
          name: "Notional contract value and futures P&L",
          expression: "Notional = F × Units;  Long P&L = (F_exit − F_entry) × Units;  Short P&L = (F_entry − F_exit) × Units",
          variables: [
            { symbol: "F", meaning: "Futures price per unit, in rupees" },
            { symbol: "Units", meaning: "Total units across lots traded" },
            { symbol: "F_entry, F_exit", meaning: "Futures entry and exit prices per unit, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Long and short futures outcomes on hypothetical Cauvery Power Ltd",
          scenario:
            "Suppose hypothetical Cauvery Power Ltd futures trade at ₹300 per unit, and assume a hypothetical lot of 100 units (notional value = 300 × 100 = ₹30,000) with an assumed illustrative margin deposit of ₹6,000 per lot. Ignore brokerage, taxes, and daily financing.",
          steps: [
            {
              label: "Losing long futures case if price falls from ₹300 to ₹282",
              detail:
                "Long P&L = (282 − 300) × 100 = −18 × 100 = −₹1,800 before charges, losing 30% of the ₹6,000 margin deposit on a 6% drop in the underlying.",
            },
            {
              label: "Severe gap-down losing case exceeding margin if price opens at ₹230",
              detail:
                "If an adverse overnight gap drops price from ₹300 to ₹230 before exit, long P&L = (230 − 300) × 100 = −70 × 100 = −₹7,000—exceeding the ₹6,000 margin put up by ₹1,000.",
            },
            {
              label: "Losing short futures case if a seller shorts 1 lot at ₹300 and price rallies to ₹325",
              detail:
                "Short P&L = (300 − 325) × 100 = −25 × 100 = −₹2,500 before charges.",
            },
            {
              label: "Favourable long futures comparison if price rises from ₹300 to ₹321",
              detail:
                "Long P&L = (321 − 300) × 100 = +21 × 100 = +₹2,100 before charges.",
            },
          ],
          interpretation:
            "Posting ₹6,000 of margin controls ₹30,000 of contract exposure, so adverse moves multiply losses rapidly—and a sharp overnight gap can cause losses larger than the entire margin put up.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about futures contracts",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Your maximum loss is limited to the margin you deposited.** Futures traders—both long and short—and uncovered option sellers can lose more than initial margin or collected premium when prices gap or swing sharply.",
            "**Futures and forward contracts are identical.** Futures trade on regulated exchanges with standardized terms and daily MTM clearing, whereas forwards are privately negotiated over-the-counter agreements.",
            "**You must hold a futures contract until expiry.** Open futures positions can be closed anytime during market hours before expiry with an offsetting order.",
            "**Stop-loss orders prevent gap losses beyond margin.** Overnight or news-driven gaps can bypass stop triggers completely.",
          ],
        },
      ],
    },
    {
      heading: "Limits and risks of trading futures",
      blocks: [
        {
          type: "paragraph",
          text: "Futures carry substantial leverage risk, daily cash MTM obligations, and expiry-week rules—including physical delivery obligations and higher margin requirements on applicable stock futures. Using futures without strict position sizing can wipe out account equity quickly.",
        },
        {
          type: "paragraph",
          text: "To compare futures with options and explore position sizing, see [What Are Call and Put Options?](/resources/articles/what-are-call-and-put-options), [Futures vs Options Explained](/learn/advanced/futures-vs-options/futures-vs-options-explained), and [Understanding Open Interest](/resources/articles/understanding-open-interest).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "High-risk leveraged derivatives",
          text: "Futures trading involves leveraged obligations where losses can exceed initial margin and deposited funds. Nothing here is a recommendation to buy or sell; consult a SEBI-registered investment adviser for personal guidance.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "A futures contract is a standardized, exchange-traded obligation to buy or sell an underlying asset at a set price on expiry.",
    "Futures use margin leverage and daily mark-to-market cash settlement, amplifying both gains and losses relative to deposited funds.",
    "Futures traders and uncovered option sellers can lose more than initial margin or collected premium, whereas standalone long option buyers risk up to the upfront premium paid.",
    "Verify current lot sizes, margin requirements, expiry schedules, and settlement rules with NSE, BSE, SEBI, or your broker.",
  ],
  faqs: [
    {
      question: "Who can lose more than the amount put up in futures and options?",
      answer:
        "Both long and short futures traders, as well as uncovered option sellers, can lose more than the initial margin or premium collected on sharp adverse price moves, whereas a standalone long option buyer's maximum loss is capped at the upfront premium paid.",
    },
    {
      question: "How does a futures contract differ from a call or put option?",
      answer:
        "A futures contract obligates both buyer and seller to fulfill or settle the contract, whereas an option gives the buyer a right without obligation in exchange for paying an upfront premium.",
    },
    {
      question: "What happens if I do not close a futures contract before expiry?",
      answer:
        "Depending on exchange rules for that contract, expiring positions settle either in cash at the final settlement price or via physical delivery of the underlying shares, often with higher margin requirements during expiry week.",
    },
  ],
  related: [
    "what-are-call-and-put-options",
    "understanding-open-interest",
    "how-does-a-stop-loss-work",
  ],
  lessons: [
    "specialisations/futures-trading/futures-trading-introduction",
    "advanced/futures-contracts/futures-contracts-explained",
    "advanced/futures-vs-options/futures-vs-options-explained",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};