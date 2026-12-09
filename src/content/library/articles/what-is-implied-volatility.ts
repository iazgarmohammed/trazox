import type { Article } from "@/content/article-types";

export const whatIsImpliedVolatilityArticle: Article = {
  slug: "what-is-implied-volatility",
  title: "What Is Implied Volatility?",
  description:
    "Learn what implied volatility (IV) means in options, how it differs from historical volatility, see a worked example, and understand option risks.",
  category: "derivatives",
  tags: ["implied volatility", "iv", "volatility", "options", "vega"],
  featured: false,
  intro:
    "Implied volatility (IV) is a forward-looking volatility measure derived from an option's observed market price using an option pricing model alongside contract inputs. It reflects what level of future price fluctuation the market is pricing into the option rather than a guaranteed forecast, and option trading carries loss risk.",
  sections: [
    {
      heading: "How implied volatility is derived from option prices",
      blocks: [
        {
          type: "paragraph",
          text: "**Implied volatility** (often written as **IV**) is backed out from an option's trading price using an option pricing model together with observable inputs such as strike price, time to expiry, underlying price, and interest-rate assumptions. Instead of predicting a single price target, it expresses expected future price fluctuation in annualized percentage terms as priced by market participants.",
        },
        {
          type: "paragraph",
          text: "When option premiums are relatively high compared with other inputs, the model-derived IV is higher; when premiums are relatively low, IV is lower. Because IV comes from a pricing model and live market quotes, numerical figures in examples are simplified illustrations rather than forecasts or guarantees.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Pricing models and contract specifications vary",
          text: "Pricing conventions, strike intervals, lot sizes, margin rules, expiry calendars, and transaction charges vary across contracts, brokers, and exchanges and change over time. Check NSE, BSE, SEBI, or your broker for current contract rules.",
        },
      ],
    },
    {
      heading: "Implied volatility versus historical volatility",
      blocks: [
        {
          type: "paragraph",
          text: "Traders compare **implied volatility** with **historical volatility** (realized volatility) to put current option pricing in context. Historical volatility measures how much an underlying asset's price actually fluctuated over a past window, whereas implied volatility reflects future price fluctuation implied by current option prices.",
        },
        {
          type: "table",
          caption: "Comparing historical volatility and implied volatility",
          headers: ["Dimension", "Historical (realized) volatility", "Implied volatility (IV)"],
          rows: [
            ["Time orientation", "Backward-looking over a past price window", "Forward-looking as priced into current option markets"],
            ["Source of figure", "Computed from past underlying price changes", "Derived from option prices via a pricing model"],
            ["What it tells you", "How wide past price swings actually were", "How much future price movement is currently priced in"],
            ["Guarantee of outcome", "Does not guarantee future swings will match the past", "Does not guarantee future swings will match market pricing"],
          ],
        },
        {
          type: "paragraph",
          text: "For related concepts on option pricing and Greeks, read [What Is Implied Volatility?](/learn/advanced/implied-volatility/implied-volatility-explained), [How Option Greeks Work](/resources/articles/how-option-greeks-work), and [Options Trading Introduction](/learn/specialisations/options-trading/options-trading-introduction).",
        },
      ],
    },
    {
      heading: "Worked example: IV shifts and option payoff or loss",
      blocks: [
        {
          type: "example",
          title: "Simplified IV change and expiry outcomes on hypothetical Cauvery Power Ltd",
          scenario:
            "In a simplified educational illustration for hypothetical Cauvery Power Ltd (assume a hypothetical lot of 100 units), a call option trades at ₹14 per unit (14 × 100 = ₹1,400 upfront cost) when model-derived IV is 22%. Ignore brokerage, taxes, and margin rules.",
          steps: [
            {
              label: "Illustrative premium lift if IV rises from 22% to 30% with other inputs held constant",
              detail:
                "Suppose in a simplified model illustration the option's price rises from ₹14 to ₹19 per unit; the per-unit difference is 19 − 14 = +₹5, or +5 × 100 = +₹500 for a hypothetical lot of 100 units.",
            },
            {
              label: "Losing case if IV falls and underlying closes at ₹295 at expiry",
              detail:
                "At expiry, time value and IV effects vanish and intrinsic value is max(0, 295 − 305) = ₹0 for a ₹305 call bought at ₹14; net P&L = (0 − 14) × 100 = −₹1,400, losing 100% of the ₹1,400 premium paid.",
            },
            {
              label: "Favourable expiry case if underlying closes at ₹326 at expiry on the ₹305 call",
              detail:
                "Expiry payoff = max(0, 326 − 305) = ₹21 per unit. Net P&L = (21 − 14) × 100 = 7 × 100 = +₹700.",
            },
            {
              label: "Uncovered short option risk if an adverse move surges past the strike",
              detail:
                "While a standalone long option buyer loses at most the upfront premium paid (₹1,400 here), an uncovered option seller or futures trader can lose more than the premium collected or initial margin put up.",
            },
          ],
          interpretation:
            "IV changes can move option premiums before expiry, but actual expiry P&L depends on where the underlying settles relative to the strike and premium paid—and long buyers can lose 100% of their premium while uncovered sellers face larger leveraged risk.",
        },
      ],
    },
    {
      heading: "Common misunderstandings about implied volatility",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**High IV means the underlying stock is guaranteed to rally.** Volatility measures magnitude of price fluctuation, not a bullish or bearish direction; a high-IV stock can fall sharply or move sideways.",
            "**Implied volatility is a guaranteed forecast.** IV reflects market-priced expectations from an option model, and actual future swings can turn out much smaller or much larger.",
            "**Rising IV always makes every option strategy profitable.** Higher IV generally increases option values for net long-volatility positions, but can hurt net short-volatility positions or be offset by time decay and price direction.",
            "**Option buyers face unlimited loss beyond premium.** A standalone long option buyer can lose at most the upfront premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
          ],
        },
      ],
    },
    {
      heading: "Limits of using implied volatility",
      blocks: [
        {
          type: "paragraph",
          text: "Implied volatility depends on pricing-model assumptions, liquidity across strikes, and bid-ask spreads; illiquid contracts can display noisy or skewed IV readings. After scheduled events or announcements, IV can drop abruptly even if the underlying price does not move in the expected direction.",
        },
        {
          type: "paragraph",
          text: "For related concepts, explore [Vega Explained](/learn/advanced/vega/vega-explained), [How to Read an Option Chain](/resources/articles/how-to-read-an-option-chain), and [What Are Call and Put Options?](/resources/articles/what-are-call-and-put-options).",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Educational information only",
          text: "Implied volatility does not predict price direction, eliminate market risk, or guarantee profitable trades. Nothing here is a recommendation to buy or sell; consult a SEBI-registered investment adviser for personal guidance.",
        },
      ],
    },
  ],
  keyTakeaways: [
    "Implied volatility (IV) is a forward-looking figure derived from option prices via a pricing model, not a guaranteed forecast of price swings or direction.",
    "Historical volatility measures past realized price variation, whereas IV reflects future fluctuation implied by current option prices.",
    "Changes in IV can move option premiums, but actual outcomes still depend on price direction, time decay, liquidity, and costs.",
    "Standalone long option buyers risk up to the upfront premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium.",
  ],
  faqs: [
    {
      question: "Does higher implied volatility mean a stock is bullish or bearish?",
      answer:
        "Neither. Implied volatility reflects expected magnitude of price movement rather than direction; a sharp drop in price can coincide with rising volatility just as easily as a sharp rally.",
    },
    {
      question: "Why can an option's price fall even when the underlying moves slightly in my favour?",
      answer:
        "If implied volatility drops or time decay outweighs the small favourable price move, the option's market price can decline despite a modest move in the right direction.",
    },
    {
      question: "Who can lose more than the premium or initial margin in options and derivatives?",
      answer:
        "A standalone long option buyer can lose at most the upfront premium paid, whereas futures traders and uncovered option sellers can lose more than initial margin or collected premium on sharp adverse moves.",
    },
  ],
  related: [
    "what-are-call-and-put-options",
    "how-option-greeks-work",
    "how-to-read-an-option-chain",
  ],
  lessons: [
    "advanced/implied-volatility/implied-volatility-explained",
    "advanced/vega/vega-explained",
    "specialisations/options-trading/options-trading-introduction",
  ],
  // Development only until reviewed. After you have checked every number and
  // statement, set this to true and add reviewedBy.
  published: process.env.NODE_ENV !== "production",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
};