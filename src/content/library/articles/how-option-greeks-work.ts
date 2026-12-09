import type { Article } from "@/content/article-types";

export const howOptionGreeksWorkArticle: Article = {
  slug: "how-option-greeks-work",
  title: "How Option Greeks Work",
  description:
    "Learn how option Greeks—delta, gamma, theta, vega, and rho—measure option price sensitivities, see worked examples, and understand their limits.",
  category: "derivatives",
  tags: ["option greeks", "delta", "gamma", "theta", "vega", "options"],
  featured: false,
  intro:
    "Option Greeks are sensitivity measures derived from an option pricing model that estimate how an option's theoretical price responds when factors such as underlying price, time to expiry, implied volatility, or interest rates shift. They help traders analyze exposure and trade-offs, but they come from model assumptions and simplified illustrations rather than predicting market direction or guaranteeing profits.",
  sections: [
    {
      heading: "What option Greeks measure in plain terms",
      blocks: [
        {
          type: "paragraph",
          text: "An option's market price moves for several reasons at once—the underlying asset changes price, calendar days pass toward expiry, implied volatility shifts, and interest-rate assumptions adjust. **Option Greeks**—commonly **delta**, **gamma**, **theta**, **vega**, and **rho**—break those sensitivities into separate estimates from an option pricing model.",
        },
        {
          type: "paragraph",
          text: "No model formula is needed to grasp the core idea: each Greek estimates how much a contract's theoretical price changes for a given shift in one input while holding other inputs constant in a simplified illustration. In practice, all inputs move together in live markets, and exact signs and values depend on position direction (long or short), contract structure, and pricing model conventions.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Contract rules and model conventions vary",
          text: "Pricing models, contract specifications, lot sizes, margin rules, expiry rules, and transaction charges vary across products, brokers, and exchanges and change over time. Check NSE, BSE, SEBI, or your broker for current rules.",
        },
      ],
    },
    {
      heading: "Delta, gamma, theta, vega, and rho compared",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Delta:** Measures estimated sensitivity of an option's theoretical price to a one-unit move in the underlying. In standard conventions, long calls typically have positive delta (toward +1.00) and long puts typically have negative delta (toward −1.00), while short options reverse the sign.",
            "**Gamma:** Measures how much **delta** itself changes when the underlying price moves. Long calls and long puts typically have positive gamma in standard model conventions, meaning delta shifts faster when prices swing.",
            "**Theta:** Measures estimated sensitivity of an option's theoretical price to the passage of time (often discussed alongside **time decay**). Standalone long calls and long puts typically show negative theta as time passes, while short options typically show positive theta, though actual price action depends on all changing inputs.",
            "**Vega:** Measures estimated sensitivity of an option's theoretical price to changes in **implied volatility**. Long calls and long puts typically have positive vega in standard conventions, meaning higher implied volatility raises option value and lower implied volatility reduces it.",
            "**Rho:** Measures estimated sensitivity of an option's theoretical price to changes in the pricing model's interest-rate input. Long calls generally have positive rho and long puts generally have negative rho in standard conventions, though rho is often smaller in day-to-day effect than delta, theta, or vega depending on maturity and assumptions.",
          ],
        },
        {
          type: "table",
          caption: "Standard model sign conventions for long calls and long puts (illustrative only)",
          headers: ["Greek", "What it estimates", "Typical long call sign", "Typical long put sign"],
          rows: [
            ["Delta", "Price change per unit move in underlying", "Positive", "Negative"],
            ["Gamma", "Change in delta per unit move in underlying", "Positive", "Positive"],
            ["Theta", "Price change as time passes toward expiry", "Negative", "Negative"],
            ["Vega", "Price change per implied volatility shift", "Positive", "Positive"],
            ["Rho", "Price change per model interest-rate shift", "Positive", "Negative"],
          ],
        },
        {
          type: "paragraph",
          text: "To understand the foundations behind option Greeks, start with [Options Trading Introduction](/learn/specialisations/options-trading/options-trading-introduction).",
        },
      ],
    },
    {
      heading: "Worked example: simplified Greek sensitivity on a hypothetical option",
      blocks: [
        {
          type: "example",
          title: "Simplified model sensitivity on a hypothetical call option",
          scenario:
            "In a simplified illustration (assume a hypothetical lot of 100 units) for hypothetical Cauvery Power Ltd, a long call has model-derived Greeks of delta = +0.50, gamma = +0.04 per rupee move, theta = −₹1.50 per day, and vega = ₹2.20 per 1 percentage point shift in implied volatility. These numbers are educational illustrations, not market predictions or recommendations.",
          steps: [
            {
              label: "Estimated per-unit move from a ₹10 underlying rise (delta step)",
              detail: "0.50 × 10 = +₹5.00 per unit, which equals 5.00 × 100 = +₹500 for a hypothetical lot of 100 units.",
            },
            {
              label: "Updated delta after a ₹5 underlying rise (gamma step)",
              detail: "0.04 × 5 = +0.20 delta shift, moving estimated delta from 0.50 to 0.50 + 0.20 = 0.70.",
            },
            {
              label: "Estimated 3-day time effect (theta step)",
              detail: "−1.50 × 3 = −₹4.50 per unit, which equals −4.50 × 100 = −₹450 for a hypothetical lot of 100 units.",
            },
            {
              label: "Estimated 2-percentage-point volatility rise (vega step)",
              detail: "2.20 × 2 = +₹4.40 per unit, which equals 4.40 × 100 = +₹440 for a hypothetical lot of 100 units.",
            },
            {
              label: "Total-loss case if underlying drops and option expires worthless",
              detail: "If a trader paid ₹12 per unit (12 × 100 = ₹1,200 for a hypothetical lot of 100 units) and the option finishes with zero value at expiry, the buyer loses 12 × 100 = ₹1,200 (100% of premium paid), while an uncovered seller can lose more than the premium collected.",
            },
          ],
          interpretation:
            "Each step isolates one Greek in a simplified illustration. In live trading, underlying moves, time decay, volatility changes, bid-ask spreads, and charges happen together, and options can lose 100% of a buyer's premium or exceed margin/premium for uncovered sellers.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about option Greeks",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Greeks predict where the market is going.** Greeks measure sensitivity to changing inputs; a positive call delta does not force the underlying price to rise.",
            "**Theta means every day loses the exact same rupees.** Time sensitivity shifts as expiration approaches, underlying price moves, and implied volatility changes.",
            "**Rho is always as prominent as delta or vega.** Interest-rate sensitivity depends on contract tenure and model rate assumptions and often has a smaller day-to-day effect on short-dated equity options.",
            "**Buying options has unlimited risk.** A standalone long call or long put buyer can lose at most the upfront premium paid, whereas futures traders and uncovered option sellers can lose more than the initial margin or premium collected.",
          ],
        },
      ],
    },
    {
      heading: "Limits of option Greeks in practice",
      blocks: [
        {
          type: "paragraph",
          text: "Option Greeks are useful diagnostic tools, but they rely on pricing-model assumptions that break down during sudden gaps, liquidity dry-ups, or extreme volatility spikes. Small Greek estimates assume small changes, whereas sharp jumps in price or implied volatility can produce larger-than-expected shifts.",
        },
        {
          type: "paragraph",
          text: "You can explore deeper Greek behaviour in [Delta Explained](/learn/advanced/delta/delta-explained), [Gamma Explained](/learn/advanced/gamma/gamma-explained), [Theta Explained](/learn/advanced/theta/theta-explained), and [Vega Explained](/learn/advanced/vega/vega-explained).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "No guarantee and educational use only",
          text: "Option Greeks do not forecast prices, eliminate market risk, or guarantee profitable trades. For personal financial decisions, consult a SEBI-registered investment adviser.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "Option Greeks—delta, gamma, theta, vega, and rho—estimate model-derived price sensitivities to underlying price, time, volatility, and interest rates.",
    "Signs and sensitivities depend on whether you are long or short, the option type, and model conventions, and they change continuously.",
    "Standalone long option buyers can lose up to the premium paid, while futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
    "Greeks are analytical aids, not market forecasts or guarantees of profit.",
  ],
  faqs: [
    {
      question: "Do option Greeks stay fixed after I enter a trade?",
      answer:
        "No. Greeks update continuously as the underlying price moves, time passes toward expiry, and implied volatility or interest-rate assumptions change.",
    },
    {
      question: "Why is theta often discussed carefully when holding options?",
      answer:
        "Time value erodes as expiration nears, so an option buyer can lose value even if the underlying price does not move favourably, while actual P&L still depends on price, volatility, and execution costs.",
    },
    {
      question: "Who can lose more than the premium or initial margin in options and derivatives?",
      answer:
        "A standalone long option buyer can lose at most the premium paid upfront, whereas futures traders and uncovered option sellers face leveraged obligations where adverse moves can cause losses larger than initial margin or premium collected.",
    },
  ],
  related: [],
  lessons: [
    "advanced/delta/delta-explained",
    "advanced/gamma/gamma-explained",
    "advanced/theta/theta-explained",
    "specialisations/options-trading/options-trading-introduction",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};