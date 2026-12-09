import type { Guide } from "@/content/guide-types";

export const optionsTradingFundamentalsGuide: Guide = {
  slug: "options-trading-fundamentals",
  title: "Options Trading Fundamentals",
  description:
    "An ordered learning path through options basics: calls and puts, buyer versus seller risk, pricing models, implied volatility, Greeks, and option chains.",
  intro:
    "Options trading can look deceptively simple when you focus only on small upfront premiums or quick percentage swings. This guide gives you an ordered path through the core mechanics of options, why buyer and seller risks differ sharply, and how pricing models and option chains fit together. Options carry substantial risk of loss, and nothing in this guide is investment advice or a promise of profit.",
  audience:
    "Adult Indian learners who understand basic market concepts and want a structured path into options mechanics before studying strategies.",
  sections: [
    {
      heading: "How to use this guide",
      blocks: [
        {
          type: "paragraph",
          text: "This guide maps out an order for reading TRAZOX lessons on options so you build mechanics before reading contract data or model sensitivities. Read the sections and the reading path in sequence rather than jumping straight into complex multi-leg ideas.",
        },
        {
          type: "paragraph",
          text: "Take time with the definitions of rights, obligations, and payoff formulas, because small confusions around strike price, expiry, or buyer versus seller duties cause costly mistakes. When a term is unfamiliar, check the [glossary](/resources/glossary) or return to the relevant lesson.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Derivatives risk warning",
          text: "Options are leveraged derivative contracts. Standalone option buyers can lose 100% of the premium paid upfront, while uncovered option sellers and futures traders can lose far more than the premium collected or initial margin put up. Nothing here is a recommendation to buy or sell.",
        },
      ],
    },
    {
      heading: "Step 1: Start with rights, obligations, calls, and puts",
      blocks: [
        {
          type: "paragraph",
          text: "At the core of an **option contract** is a right without an obligation for the buyer and a conditional obligation for the seller. A **call option** gives the buyer the right to buy at a fixed **strike price**, whereas a **put option** gives the buyer the right to sell at a fixed strike price, up to or on an **expiry date**.",
        },
        {
          type: "paragraph",
          text: "Before looking at charts or numbers, make sure you can separate what an option contract is from owning shares in the [equity market](/markets/equity-market). A share represents ongoing company ownership with no expiry date, whereas an option is a time-bound contract whose value depends on the underlying asset and remaining time.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "What right does a call option buyer hold, and what right does a put option buyer hold?",
            "Why does the option buyer have a choice while the option seller takes on an obligation?",
            "How does an option differ from a contract in the [futures market](/markets/futures-market)?",
          ],
        },
      ],
    },
    {
      heading: "Step 2: Separate buyer risk from seller risk",
      blocks: [
        {
          type: "paragraph",
          text: "A central rule in options is that the **option buyer** and the **option seller** (writer) do not face symmetric risk. The buyer pays an upfront **option premium** and has a maximum loss limited to that premium on a standalone long option, even if the underlying moves sharply against the position.",
        },
        {
          type: "paragraph",
          text: "An uncovered option seller collects the premium upfront, which sets the maximum gain on that standalone short leg, while an adverse move in the underlying can create losses far larger than the premium received or initial margin deposited. Contract specifications, lot sizes, margin rules, and settlement conventions vary across contracts and exchanges and change over time—check NSE, BSE, SEBI, or your broker for current rules.",
        },
        {
          type: "formula",
          name: "Standalone option buyer expiry payoff and net P&L",
          expression: "Net P&L per unit = Payoff per unit − Premium paid per unit",
          variables: [
            { symbol: "Payoff per unit", meaning: "For a call, max(0, Spot at expiry − Strike); for a put, max(0, Strike − Spot at expiry), in rupees" },
            { symbol: "Premium paid per unit", meaning: "Upfront option price paid per unit when buying the contract, in rupees" },
          ],
        },
        {
          type: "example",
          title: "Maximum-loss case for a call buyer versus a seller's larger loss",
          scenario:
            "Suppose a hypothetical share trades at ₹200 and a trader uses a hypothetical lot of 100 units. A ₹200 call option costs ₹8 per unit upfront. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Upfront outlay for 1 hypothetical lot of 100 units",
              detail: "8 × 100 = ₹800 paid by the call buyer and collected by the call seller.",
            },
            {
              label: "Buyer maximum loss if the hypothetical share closes at ₹180 at expiry",
              detail:
                "Call payoff per unit = max(0, 180 − 200) = ₹0. Buyer net P&L = (0 − 8) × 100 = −₹800 (−100% of premium paid). Even if the share fell to ₹140, the buyer's loss on the standalone call would remain capped at −₹800.",
            },
            {
              label: "Uncovered seller loss if the hypothetical share surges to ₹235 at expiry",
              detail:
                "Call payoff per unit = max(0, 235 − 200) = ₹35. Seller net P&L = (8 − 35) × 100 = −27 × 100 = −₹2,700—more than three times the ₹800 premium collected.",
            },
          ],
          interpretation:
            "A standalone option buyer's loss is capped at the ₹800 premium paid, whereas an uncovered seller can lose far more than the collected premium when price moves sharply against the short call.",
        },
      ],
    },
    {
      heading: "Step 3: Understand intrinsic value, time value, and moneyness",
      blocks: [
        {
          type: "paragraph",
          text: "Once you see how payoffs work at expiry, examine how an option is priced before expiry. An option's premium reflects **intrinsic value** (the value from favourable positioning relative to the strike) and **time value** (the remaining value tied to time left until expiry and expected price swings).",
        },
        {
          type: "paragraph",
          text: "Traders also classify strikes by **moneyness**—whether a contract is in-the-money, at-the-money, or out-of-the-money relative to the current underlying price. Knowing these labels makes option chains and Greeks easier to read without assuming that a favourable strike position will produce a positive return.",
        },
        {
          type: "table",
          caption: "Connecting core pricing ideas to what to check",
          headers: ["Idea", "What it describes", "Limitation to keep in mind"],
          rows: [
            ["Strike and expiry", "The agreed exercise level and the contract's end date", "A right with no value by expiry expires worthless"],
            ["Intrinsic vs. time value", "Immediate exercise value versus remaining time value", "Time value erodes as expiry approaches, with no guarantee of price movement"],
            ["Moneyness", "Position of the strike relative to the current underlying price", "A favourable moneyness label does not mean a trade is profitable after premium paid"],
          ],
        },
      ],
    },
    {
      heading: "Step 4: Read option pricing models, implied volatility, and Greeks",
      blocks: [
        {
          type: "paragraph",
          text: "Next, learn how **option pricing models** link underlying price, strike price, time to expiry, interest rates, and volatility to an option's theoretical price. **Implied volatility** is a forward-looking figure derived from observed option prices through a pricing model—and all model figures and numerical illustrations are simplified approximations rather than forecasts or guarantees.",
        },
        {
          type: "paragraph",
          text: "**Option Greeks** summarize how a model's option value responds to small changes in specific inputs, such as underlying price movement, time passing, or implied volatility shifting. Treat Greeks as model-based sensitivities under simplified assumptions, not as exact real-world guarantees when liquidity is thin or prices jump.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Models simplify a complex market",
          text: "Option pricing models, implied volatility readings, and Greeks rely on model assumptions and market inputs. Actual market prices also reflect bid-ask spreads, order-book depth, and sudden news gaps.",
        },
      ],
    },
    {
      heading: "Step 5: Connect option chains, open interest, and PCR",
      blocks: [
        {
          type: "paragraph",
          text: "With contract mechanics and pricing sensitivities clear, move to the **option chain**, which displays call and put strikes along with market data such as **open interest** and trading volume. Open interest tracks active unsettled contracts, while metrics such as the **Put-Call Ratio (PCR)** compare put activity against call activity using definitions that can vary across platforms.",
        },
        {
          type: "paragraph",
          text: "Use option chain data, open interest, and PCR to observe where activity and open positions sit across strikes, not as standalone buy or sell signals. A high or low ratio or a large open interest figure cannot establish a reliable price target or remove the possibility of losses.",
        },
      ],
    },
    {
      heading: "Step 6: Where to go after the fundamentals",
      blocks: [
        {
          type: "paragraph",
          text: "Once you can explain calls, puts, buyer versus seller risk, pricing sensitivities, and option chain terms without guessing, you are ready to study broader market structure and risk discipline. Explore the [Options Market](/markets/options-market) overview and continue studying risk management before considering any practical application.",
        },
        {
          type: "paragraph",
          text: "Keep any early exploration modest and treat learning exercises as a way to test your understanding of mechanics and risk. Never treat a short sequence of outcomes as proof of a method.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "Call options give the right to buy at a strike price and put options give the right to sell at a strike price, up to or on an expiry date.",
    "A standalone option buyer can lose at most the upfront premium paid, whereas an uncovered option seller can lose far more than the premium collected or initial margin deposited.",
    "Option prices combine intrinsic value and time value and shift with underlying price, time to expiry, and volatility.",
    "Implied volatility and option Greeks come from option pricing models using simplified assumptions and are not forecasts or guarantees.",
    "Option chains, open interest, and PCR help explain market positioning, but none of these measures can establish whether a trade will be profitable.",
    "Verify current contract rules and lot sizes with NSE, BSE, SEBI, or your broker, and consult a SEBI-registered investment adviser for personal guidance.",
  ],
  readingPath: [
    {
      lesson: "specialisations/options-trading/options-trading-introduction",
      why: "Begin with an overview of how options work and how they differ from owning shares or trading futures.",
    },
    {
      lesson: "advanced/call-options/call-options-explained",
      why: "Learn how call option rights, strikes, and expiry payoffs work for buyers and sellers.",
    },
    {
      lesson: "advanced/put-options/put-options-explained",
      why: "Learn how put option rights, strikes, and expiry payoffs work for buyers and sellers.",
    },
    {
      lesson: "advanced/futures-vs-options/futures-vs-options-explained",
      why: "Compare binding futures obligations against option rights and asymmetric buyer-seller payoffs.",
    },
    {
      lesson: "advanced/implied-volatility/implied-volatility-explained",
      why: "Understand how implied volatility is derived from option prices and differs from past price swings.",
    },
    {
      lesson: "advanced/option-chain/option-chain-explained",
      why: "Learn how to read strikes, premiums, volume, and open interest across an option chain.",
    },
    {
      lesson: "advanced/put-call-ratio/put-call-ratio-explained",
      why: "Understand how put-call ratios compare put and call activity and why they have limits.",
    },
  ],
  faqs: [
    {
      question: "Who can lose more than the premium paid in options trading?",
      answer:
        "A standalone option buyer can lose at most 100% of the upfront premium paid, whereas an uncovered option seller or futures trader can lose far more than the premium collected or initial margin deposited.",
    },
    {
      question: "Do implied volatility and option Greeks predict exact future prices?",
      answer:
        "No. Implied volatility and option Greeks come from option pricing models using simplified assumptions and market inputs; they describe model relationships rather than guaranteed future prices or outcomes.",
    },
    {
      question: "Does this guide recommend specific option trades or strategies?",
      answer:
        "No. It presents no strategy as suitable or recommended and is strictly educational; consult a SEBI-registered investment adviser for advice tailored to your situation.",
    },
  ],
  related: ["stock-market-beginner-guide"],
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};