import type { GlossaryEntry } from "./glossary-types";

export const glossaryEntries: GlossaryEntry[] = [
  {
    slug: "spread",
    term: "Spread",
    aliases: ["Bid-ask spread"],
    shortDefinition:
      "The gap between the best price a buyer will pay (the bid) and the lowest price a seller will accept (the ask).",
    explanation: [
      "The **spread** is the difference between the best ask and the best bid for a security at a given moment: Spread = Ask − Bid. It is quoted in rupees, and sometimes as a percentage of the mid-price so that shares with different prices can be compared. It is a real cost for anyone who buys and sells immediately, because a buyer starts at the ask and a seller at the bid.",
      "Spreads tend to be narrower in actively traded shares and wider in thinly traded ones, and they can widen when prices move quickly. The lesson [What Are Bid, Ask and Spread?](/learn/beginner/bid-ask-and-spread/what-are-bid-ask-and-spread) explains how the spread arises and how to calculate its cost.",
    ],
    example:
      "Hypothetical example: if the best bid for a share is ₹249.90 and the best ask is ₹250.10, the spread is 250.10 − 249.90 = ₹0.20. Buying 100 shares at the ask and selling them straight back at the bid would lose 100 × 0.20 = ₹20, before brokerage and other charges.",
    related: ["liquidity"],
    lessons: ["beginner/bid-ask-and-spread/what-are-bid-ask-and-spread"],
    // Development only until reviewed. After you have checked the entry, set
    // this to true and add reviewedBy.
    published: true,
  reviewedBy: "TRAZOX",
    updatedAt: "2026-12-07",
  },
  {
    slug: "liquidity",
    term: "Liquidity",
    aliases: ["Liquid", "Illiquid"],
    shortDefinition:
      "How easily an asset can be bought or sold quickly at a price close to its last traded price.",
    explanation: [
      "**Liquidity** describes how easily you can trade an asset without moving its price much. A liquid share typically has a narrow spread, many orders waiting near the best prices and regular trading activity. An illiquid share may have a wide spread and few waiting orders, so a large order can trade at prices well away from the last traded price.",
      "Liquidity is not fixed. It can fall around major news or in a falling market, when participants hold back their orders, so a share that is easy to trade on one day can be hard to trade on another. The lesson [What Are Volume and Liquidity?](/learn/beginner/volume-and-liquidity/what-are-volume-and-liquidity) shows how to measure it using impact cost.",
    ],
    example:
      "Hypothetical example: Share A has a spread of ₹0.05 and thousands of shares waiting near the best price, so a 1,000-share order trades almost at the quoted price. Share B has a spread of ₹1.00 and only a few hundred shares waiting, so the same order must walk up the order book and costs noticeably more.",
    related: ["spread"],
    lessons: ["beginner/volume-and-liquidity/what-are-volume-and-liquidity"],
    published: true,
  reviewedBy: "TRAZOX",
    updatedAt: "2026-12-07",
  },
  {
    slug: "drawdown",
    term: "Drawdown",
    aliases: ["Maximum drawdown"],
    shortDefinition:
      "The fall from a peak value to a later low, usually shown as a percentage of the peak.",
    explanation: [
      "A **drawdown** measures how far a price, a portfolio or an account value has fallen from its highest earlier point: Drawdown % = ((Peak − Current) ÷ Peak) × 100. The **maximum drawdown** is the largest such fall seen over a chosen period.",
      "Drawdowns matter because recovery is harder than the fall. A 50% drawdown needs a 100% gain just to return to the peak, because the gain is calculated on a smaller amount. The lesson [What Are Bull and Bear Markets?](/learn/beginner/bull-and-bear-markets/what-are-bull-and-bear-markets) shows this arithmetic.",
    ],
    example:
      "Hypothetical example: an account grows to a peak of ₹1,25,000 and then falls to ₹1,00,000. Drawdown = ((1,25,000 − 1,00,000) ÷ 1,25,000) × 100 = 20%. To get back to ₹1,25,000 it needs a gain of (25,000 ÷ 1,00,000) × 100 = 25%.",
    related: [],
    lessons: ["beginner/bull-and-bear-markets/what-are-bull-and-bear-markets"],
    published: true,
  reviewedBy: "TRAZOX",
    updatedAt: "2026-12-07",
  },
  {
  slug: "at-the-money",
  term: "At-the-Money (ATM)",
  aliases: ["ATM", "At the money option"],
  shortDefinition: "An option contract whose strike price sits at or closest to the current underlying market price.",
  explanation: [
    "An **at-the-money** option has a strike price equal to, or nearest to, the prevailing spot or futures price of the underlying asset. Both call and put options near that strike typically hold notable extrinsic time value before expiry because uncertainty over direction remains active.",
    "Its main limitation is rapid time decay as expiration approaches, while price swings around the strike can quickly shift the contract into or out of the money. Option positions carry market risk and can result in losses, including losing the full premium paid by a buyer or larger losses for leveraged sellers."
  ],
  example: "Hypothetical example: Suppose hypothetical Cauvery Power Ltd trades at ₹300 and a ₹300 call option costs ₹12 per unit with a hypothetical lot of 100 units, giving an outlay of ₹12 × 100 = ₹1,200; if the underlying closes at ₹294 at expiry, payoff is max(0, ₹294 − ₹300) = ₹0 and net P&L is (₹0 − ₹12) × 100 = −₹1,200 (recomputed: 0 − 12 = −12, −12 × 100 = −₹1,200; and again: ₹1,200 loss on ₹1,200 paid).",
  related: ["in-the-money", "out-of-the-money", "spread"],
  lessons: [
    "advanced/itm-atm-and-otm/itm-atm-and-otm-explained",
    "specialisations/options-trading/options-trading-introduction"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07"
},
{
  slug: "in-the-money",
  term: "In-the-Money (ITM)",
  aliases: ["ITM", "In the money option"],
  shortDefinition: "An option with positive intrinsic value because the underlying price favors exercising the contract.",
  explanation: [
    "An **in-the-money** option holds positive intrinsic value: for a call option, the underlying price is above the strike price, and for a put option, the underlying price is below the strike price. Because it already has intrinsic value, its premium is generally higher than an out-of-the-money option with the same expiry.",
    "Its main limitation is higher upfront cost per contract and lower percentage movement relative to premium paid compared with deeper out-of-the-money contracts. Adverse underlying moves can still reduce value or cause losses, including full premium loss for buyers or larger leveraged losses for sellers."
  ],
  example: "Hypothetical example: Suppose hypothetical Cauvery Power Ltd is at ₹340 and a ₹320 call costs ₹25 per unit with a hypothetical lot of 100 units; intrinsic value per unit is ₹340 − ₹320 = ₹20, and if the underlying falls to ₹315 at expiry, payoff is ₹0 and net P&L is (₹0 − ₹25) × 100 = −₹2,500 (recomputed: 340 − 320 = 20, −25 × 100 = −₹2,500; and again: ₹25 × 100 = ₹2,500 loss).",
  related: ["at-the-money", "out-of-the-money"],
  lessons: [
    "advanced/itm-atm-and-otm/itm-atm-and-otm-explained",
    "advanced/intrinsic-value/intrinsic-value-explained"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07"
},
{
  slug: "out-of-the-money",
  term: "Out-of-the-Money (OTM)",
  aliases: ["OTM", "Out of the money option"],
  shortDefinition: "An option with zero intrinsic value because the underlying price has not crossed the strike favorably.",
  explanation: [
    "An **out-of-the-money** option has no intrinsic value at the current underlying price: for a call option, the underlying price is below the strike price, and for a put option, the underlying price is above the strike price. Its entire premium consists of time value and volatility expectations.",
    "Its main limitation is a lower probability of finishing with intrinsic value before expiry, meaning buyers frequently face total premium loss if price moves too slowly or in the opposite direction. Sellers face sharp risk if a sudden move pushes the contract deep in the money."
  ],
  example: "Hypothetical example: Suppose hypothetical Cauvery Power Ltd is at ₹300 and a ₹330 call costs ₹6 per unit with a hypothetical lot of 100 units, costing ₹6 × 100 = ₹600; if the underlying closes at ₹320 at expiry, intrinsic value is max(0, ₹320 − ₹330) = ₹0 and net P&L is (₹0 − ₹6) × 100 = −₹600 (recomputed: 320 − 330 = −10, max is 0, −6 × 100 = −₹600; and again: 6 × 100 = ₹600).",
  related: ["at-the-money", "in-the-money"],
  lessons: [
    "advanced/itm-atm-and-otm/itm-atm-and-otm-explained",
    "advanced/time-value/time-value-explained"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07"
},
{
  slug: "margin",
  term: "Margin",
  aliases: ["Initial margin", "Exposure margin", "Collateral margin"],
  shortDefinition: "Collateral funds deposited to open and maintain leveraged or derivative trading positions.",
  explanation: [
    "**Margin** is the collateral placed in a trading account to open and support positions such as futures contracts or short option positions. Margin requirements and rules vary across segments, brokers, and exchanges and can change over time; check the exchange, SEBI, or your broker for current requirements.",
    "Its main limitation is that margin ties up cash or approved collateral and does not cap potential losses on leveraged obligations. Adverse price swings can trigger additional margin demands or losses that exceed the initial capital put up."
  ],
  example: "Hypothetical example: Suppose a trader posts ₹10,000 as collateral on a hypothetical lot of 100 units of long futures entered at ₹300; if price drops to ₹285, P&L is (₹285 − ₹300) × 100 = −₹1,500, and if price dropped to ₹190, P&L would be (₹190 − ₹300) × 100 = −₹11,000, exceeding the ₹10,000 collateral (recomputed: −15 × 100 = −₹1,500 and −110 × 100 = −₹11,000; and again: 15 × 100 = 1,500 and 110 × 100 = 11,000).",
  related: ["leverage", "drawdown"],
  lessons: [
    "specialisations/futures-trading/futures-trading-introduction",
    "expert/position-sizing/position-sizing-explained"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07"
},
{
  slug: "leverage",
  term: "Leverage",
  aliases: ["Financial leverage", "Trading leverage"],
  shortDefinition: "Using borrowed funds or margin collateral to control a larger market position than cash alone.",
  explanation: [
    "**Leverage** allows a participant to control exposure to a larger notional position relative to the capital put up upfront. Margin rules and leverage availability vary across products, brokers, and exchanges and change over time; check the exchange, SEBI, or your broker for current rules.",
    "Its main limitation and risk is symmetry in amplification: small unfavorable price movements magnify losses just as sharply as favorable moves magnify gains, and losses can exceed the capital put up."
  ],
  example: "Hypothetical example: Suppose a trader puts up ₹8,000 on a hypothetical lot of 100 units of long futures entered at ₹250; if price falls to ₹238, P&L is (₹238 − ₹250) × 100 = −₹1,200, and if price fell to ₹165, P&L would be (₹165 − ₹250) × 100 = −₹8,500, exceeding the ₹8,000 put up (recomputed: −12 × 100 = −₹1,200 and −85 × 100 = −₹8,500; and again: 12 × 100 = 1,200 and 85 × 100 = 8,500).",
  related: ["margin", "drawdown"],
  lessons: [
    "specialisations/futures-trading/futures-trading-introduction",
    "expert/risk-management-frameworks/risk-management-frameworks-explained"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-07"
},
{
  slug: "put-call-ratio",
  term: "Put-Call Ratio (PCR)",
  aliases: ["PCR"],
  shortDefinition: "A ratio comparing put activity to call activity in options markets using open interest or volume.",
  explanation: [
    "The **Put-Call Ratio (PCR)** compares derivative activity in put contracts against call contracts over a chosen market or contract set. Traders and analysts use it to gauge positioning balance and sentiment context across equity or index options.",
    "PCR can be calculated using open interest (Put open interest ÷ Call open interest) or trading volume (Put volume ÷ Call volume), and different data providers may compute or display it differently depending on which strikes, expiries, or contracts they include.",
    "A PCR value alone does not establish market direction or predict future prices. High or low readings can occur during hedging, directional positioning, or short-term adjustments, and option trading carries market and leverage risk."
  ],
  example: "Hypothetical example: Suppose in a hypothetical index option chain on a given session, total put open interest is 1,80,000 contracts and total call open interest is 1,50,000 contracts, while put trading volume is 90,000 contracts and call trading volume is 1,20,000 contracts; the open interest PCR is 1,80,000 ÷ 1,50,000 = 1.20, and the volume PCR is 90,000 ÷ 1,20,000 = 0.75 (verification: 180,000 ÷ 150,000 = 1.20 and 90,000 ÷ 120,000 = 0.75; 1.20 × 150,000 = 180,000 and 0.75 × 120,000 = 90,000).",
  related: ["open-interest", "volume", "volatility"],
  lessons: [
    "advanced/put-call-ratio/put-call-ratio-explained",
    "advanced/open-interest/open-interest-explained",
    "advanced/option-chain/option-chain-explained"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "open-interest",
  term: "Open Interest (OI)",
  aliases: ["OI"],
  shortDefinition: "The total number of active, unsettled derivative contracts open at a given point in time.",
  explanation: [
    "**Open Interest (OI)** measures how many derivative contracts—such as futures or options—have been opened and not yet closed out, offset, exercised, or settled. Each active contract corresponds to one buyer and one seller holding open exposure.",
    "Unlike trading volume, which counts every executed trade during a period, open interest changes only when new positions are created or existing positions are closed. Opening a new contract between a fresh buyer and fresh seller increases OI by 1, closing an existing position on both sides reduces OI by 1, and transferring an existing position between traders leaves OI unchanged.",
    "OI alone does not establish whether market sentiment is bullish or bearish because rising or falling OI can reflect long entries, short entries, hedging, or position unwinding. Contract rules and market data vary, so verify specifications with NSE, BSE, SEBI, or your broker."
  ],
  example: "Hypothetical example: Suppose at the start of a session on hypothetical Cauvery Power Ltd futures, open interest is 400 contracts (assume a hypothetical lot of 100 units); if 150 new contracts are opened and 60 existing contracts are closed during the session, ending open interest is 400 + 150 − 60 = 490 contracts, representing 490 × 100 = 49,000 hypothetical units of open contract exposure (verification: 400 + 150 = 550, 550 − 60 = 490, and 490 × 100 = 49,000).",
  related: ["volume", "put-call-ratio", "margin"],
  lessons: [
    "advanced/open-interest/open-interest-explained",
    "advanced/volume-in-options/volume-in-options-explained",
    "specialisations/futures-trading/futures-trading-introduction"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "implied-volatility",
  term: "Implied Volatility (IV)",
  aliases: ["IV"],
  shortDefinition: "The market's expected future price fluctuation implied by an option's current market price.",
  explanation: [
    "**Implied Volatility (IV)** is a forward-looking volatility figure backed out from an option's observed market price using an option pricing model alongside inputs such as strike price, time to expiry, underlying price, and interest rates. Rather than measuring past price swings directly, it reflects what level of future volatility is priced into the option.",
    "Changes in IV can move option premiums even if the underlying asset's price stays unchanged: higher IV generally increases option premiums because wider price swings make finishing in the money more plausible, while lower IV generally reduces premiums. IV is model-derived and represents market pricing rather than a guaranteed forecast, and option positions carry loss risk."
  ],
  example: "Hypothetical example: Suppose a hypothetical option on Cauvery Power Ltd has a model-derived IV of 24% when its premium is ₹15 per unit (assume a hypothetical lot of 100 units, or ₹15 × 100 = ₹1,500), and if IV later rises to 32% with other inputs held constant in a simplified illustration, the premium rises to ₹20 per unit (₹20 × 100 = ₹2,000), a change of ₹20 − ₹15 = +₹5 per unit or +₹500 per hypothetical lot (verification: 20 − 15 = 5, 5 × 100 = 500; 15 × 100 = 1,500 and 20 × 100 = 2,000).",
  related: ["volatility", "vega", "theta"],
  lessons: [
    "advanced/implied-volatility/implied-volatility-explained",
    "advanced/vega/vega-explained",
    "advanced/option-premium/option-premium-explained"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "delta",
  term: "Delta",
  aliases: [],
  shortDefinition: "An option Greek measuring estimated price sensitivity of an option to a one-unit move in the underlying.",
  explanation: [
    "**Delta** is an options Greek that estimates how much an option's theoretical price changes for a small move in the underlying asset's price, holding other variables constant. Traders often use it to gauge directional price sensitivity and approximate equivalent underlying exposure.",
    "In standard conventions, long call options typically have a positive delta (ranging from 0 toward +1.00), while long put options typically have a negative delta (ranging from 0 toward −1.00). Exact signs and magnitudes depend on the position side (long or short), instrument type, and pricing model conventions, and delta changes continuously as price, time, and volatility shift.",
    "Delta is model-derived and does not predict market direction or guarantee price movement. Simplified numerical examples are illustrations only, not predictions or trading advice."
  ],
  example: "Hypothetical example: In a simplified illustration for hypothetical Cauvery Power Ltd, suppose a long call has a model-derived delta of +0.60 and the underlying rises by ₹10 per unit (assume a hypothetical lot of 100 units); the estimated option price change per unit is +0.60 × ₹10 = +₹6.00, or +₹600 per hypothetical lot before other effects (verification: 0.60 × 10 = 6.00, and 6.00 × 100 = 600).",
  related: ["gamma", "in-the-money", "out-of-the-money"],
  lessons: [
    "advanced/delta/delta-explained",
    "advanced/gamma/gamma-explained",
    "specialisations/options-trading/options-trading-introduction"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "gamma",
  term: "Gamma",
  aliases: [],
  shortDefinition: "An option Greek measuring how much an option's delta changes when the underlying price moves.",
  explanation: [
    "**Gamma** measures the rate of change of an option's delta in response to a change in the underlying asset's price. It helps show how quickly directional sensitivity accelerates or decelerates as the market moves.",
    "For both long calls and long puts, gamma is typically positive in standard pricing conventions, meaning a rise in the underlying increases delta (making a call more positive and a put less negative) while a fall moves delta in the opposite direction. Exact values and signs depend on position direction, contract structure, and model conventions, and gamma shifts with underlying price, time to expiry, and volatility.",
    "Gamma is derived from a pricing model and does not predict market direction or guarantee outcomes. Numerical figures are simplified illustrations rather than forecasts."
  ],
  example: "Hypothetical example: In a simplified illustration for hypothetical Cauvery Power Ltd, suppose a long option starts with a delta of +0.50 and a gamma of +0.04 per rupee move in the underlying; if the underlying rises by ₹5 per unit, the estimated new delta is +0.50 + (+0.04 × 5) = +0.70 (verification: 0.04 × 5 = 0.20, and 0.50 + 0.20 = 0.70).",
  related: ["delta", "theta", "vega"],
  lessons: [
    "advanced/gamma/gamma-explained",
    "advanced/delta/delta-explained",
    "specialisations/options-trading/options-trading-introduction"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "theta",
  term: "Theta",
  aliases: ["Time decay"],
  shortDefinition: "An option Greek estimating how an option's theoretical value changes as time passes toward expiry.",
  explanation: [
    "**Theta** measures the estimated rate of change in an option's theoretical value with respect to the passage of time, holding other pricing factors constant. It is often referred to alongside **time decay**, though actual price movement in live markets reflects all changing inputs at once.",
    "For standalone long calls and long puts, theta is typically negative because remaining time value erodes as expiration nears, whereas short option positions typically show positive theta in standard model conventions. Signs and sensitivity depend on position side, option moneyness, time to expiry, and model conventions, and theta is not constant over time.",
    "Theta is a sensitivity estimate, not a prediction of the option's final outcome. Other factors, including changes in the underlying price and implied volatility, can affect the premium."
  ],
  example: "Hypothetical example: In a simplified illustration for hypothetical Cauvery Power Ltd, suppose a long call has a model-derived theta of −₹1.50 per day and a hypothetical lot of 100 units; over 4 days with other factors held constant, the estimated time-value change is −₹1.50 × 4 = −₹6.00 per unit, or −₹600 per hypothetical lot (verification: −1.50 × 4 = −6.00, and −6.00 × 100 = −600).",
  related: ["vega", "at-the-money", "out-of-the-money"],
  lessons: [
    "advanced/theta/theta-explained",
    "advanced/time-value/time-value-explained",
    "specialisations/options-trading/options-trading-introduction"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "vega",
  term: "Vega",
  aliases: [],
  shortDefinition: "An option Greek measuring estimated sensitivity of an option's theoretical price to changes in volatility.",
  explanation: [
    "**Vega** measures how much an option's theoretical price is estimated to change for a given change—commonly a one-percentage-point shift—in implied volatility, holding other inputs constant. It helps traders evaluate how volatility repricing can affect an option position.",
    "For both long calls and long puts, vega is typically positive in standard pricing conventions because higher implied volatility generally raises option values, while lower implied volatility generally lowers them. Actual vega depends on position side, strike, maturity, and model conventions, and changes dynamically with market conditions.",
    "Vega is model-derived and does not predict market direction or guarantee results. Numerical illustrations are simplified examples rather than forecasts."
  ],
  example: "Hypothetical example: In a simplified illustration for hypothetical Cauvery Power Ltd, suppose a long call has a vega of ₹2.20 per 1 percentage point change in implied volatility and a hypothetical lot of 100 units; if implied volatility rises by 3 percentage points, the estimated price change is ₹2.20 × 3 = +₹6.60 per unit, or +₹660 per hypothetical lot (verification: 2.20 × 3 = 6.60, and 6.60 × 100 = 660).",
  related: ["implied-volatility", "volatility", "theta"],
  lessons: [
    "advanced/vega/vega-explained",
    "advanced/implied-volatility/implied-volatility-explained",
    "specialisations/options-trading/options-trading-introduction"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "rho",
  term: "Rho",
  aliases: [],
  shortDefinition: "An option Greek measuring estimated sensitivity of an option's theoretical price to interest-rate changes.",
  explanation: [
    "**Rho** estimates how an option's theoretical price responds to a change—typically a one-percentage-point shift—in the benchmark interest rate used by an option pricing model, holding other variables constant. In many short-dated equity options, rho is often smaller in day-to-day impact than delta, theta, or vega, and it depends on contract tenure and model rate assumptions.",
    "In standard pricing conventions, a long call generally has positive rho and a long put generally has negative rho, though signs and magnitudes depend on position side, time to expiration, settlement structure, and pricing model conventions. Rho shifts as rates, maturities, and market conditions change.",
    "Rho is model-derived and does not predict market direction or guarantee trading outcomes. Simplified numerical examples are illustrations only."
  ],
  example: "Hypothetical example: In a simplified illustration for a hypothetical derivative on Cauvery Power Ltd, suppose a long call has a rho of +₹0.80 per 1 percentage point interest-rate move and a hypothetical lot of 100 units; if the model rate rises by 0.50 percentage points, the estimated price change is +₹0.80 × 0.50 = +₹0.40 per unit, or +₹40 per hypothetical lot (verification: 0.80 × 0.50 = 0.40, and 0.40 × 100 = 40).",
  related: ["delta", "theta", "vega"],
  lessons: [
    "advanced/rho/rho-explained",
    "specialisations/options-trading/options-trading-introduction"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "bid",
  term: "Bid",
  aliases: ["Bid price"],
  shortDefinition: "The highest price a buyer is currently willing to pay for a security or contract.",
  explanation: [
    "The **bid** (or bid price) is the highest price that a prospective buyer is willing to pay at a given moment to buy a specified quantity of a security or derivative contract. On an exchange order book, resting buy limit orders queue at various bid prices, with the highest bid representing current buying demand.",
    "A seller looking to exit immediately at the market typically sells into the available bid, while the gap between the best bid and best ask forms the spread. Displaying a bid price does not guarantee order execution or fill size because quotes can update or be cancelled in fractions of a second; verify market rules with NSE, BSE, SEBI, or your broker."
  ],
  example: "Hypothetical example: Suppose on the order book for hypothetical Cauvery Power Ltd, the best bid is ₹240.50 for 200 units and the best ask is ₹241.00 for 300 units; if a trader sells 100 units immediately at the ₹240.50 bid, gross proceeds are 100 × ₹240.50 = ₹24,050 before any charges (verification: 100 × 240.50 = 24,050).",
  related: ["ask", "spread", "liquidity"],
  lessons: [
    "beginner/bid-ask-and-spread/what-are-bid-ask-and-spread",
    "beginner/how-stock-exchanges-work/how-a-stock-exchange-matches-orders"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "ask",
  term: "Ask (Offer)",
  aliases: ["Offer", "Ask price"],
  shortDefinition: "The lowest price a seller is currently willing to accept for a security or contract.",
  explanation: [
    "The **ask** (or offer price) is the lowest price that a seller is currently willing to accept to sell a specified quantity of a security or contract. Resting sell orders sit on the order book at ask levels, with the lowest ask showing the cheapest immediate price at which sellers are offering supply.",
    "A buyer wanting immediate execution typically buys at the ask, creating a spread above the best bid that reflects liquidity and execution friction. A quoted ask does not guarantee execution because prices and available quantities change continuously; verify exchange and broker details with NSE, BSE, SEBI, or your broker."
  ],
  example: "Hypothetical example: Suppose hypothetical Cauvery Power Ltd has a best bid of ₹240.50 and a best ask of ₹241.00; the spread is ₹241.00 − ₹240.50 = ₹0.50 per unit, and buying 150 units at the ₹241.00 ask requires 150 × ₹241.00 = ₹36,150 before charges (verification: 241.00 − 240.50 = 0.50, and 150 × 241.00 = 36,150).",
  related: ["bid", "spread", "liquidity"],
  lessons: [
    "beginner/bid-ask-and-spread/what-are-bid-ask-and-spread",
    "beginner/limit-orders-and-market-orders/limit-orders-vs-market-orders"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "volume",
  term: "Volume",
  aliases: ["Trading volume"],
  shortDefinition: "The total number of shares or contracts traded during a specified time period.",
  explanation: [
    "**Volume** (or trading volume) is the total quantity of shares or contracts that changed hands between buyers and sellers over a given period, such as a minute, session, or day. It indicates how much trading activity occurred during that window.",
    "Volume differs from open interest: volume counts every completed transaction during the period and resets or accumulates per period, whereas open interest tracks unsettled derivative contracts remaining open. Volume must be read in context—such as price direction, liquidity, and news catalysts—rather than treated as a standalone signal of future prices."
  ],
  example: "Hypothetical example: Suppose in a hypothetical trading hour on Cauvery Power Ltd, three trades occur for 250, 400, and 350 shares; total trading volume for the hour is 250 + 400 + 350 = 1,000 shares (verification: 250 + 400 = 650, and 650 + 350 = 1,000).",
  related: ["open-interest", "liquidity", "put-call-ratio"],
  lessons: [
    "beginner/volume-and-liquidity/what-are-volume-and-liquidity",
    "intermediate/volume-analysis/volume-analysis-explained",
    "advanced/volume-in-options/volume-in-options-explained"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "volatility",
  term: "Volatility",
  aliases: [],
  shortDefinition: "The degree to which an asset's price fluctuates up and down over a given period.",
  explanation: [
    "**Volatility** measures how widely and frequently an asset's price varies over time, regardless of whether the overall trend is rising or falling. High volatility means larger or faster price swings, while low volatility means smaller or steadier price changes.",
    "Historical volatility measures past realized price variation from actual historical price series, whereas implied volatility is derived from option prices and reflects expected future fluctuation priced by the market. Volatility is neither inherently bullish nor bearish—sharp moves can hurt or help positions depending on direction, leverage, and risk controls."
  ],
  example: "Hypothetical example: Suppose over four hypothetical sessions, a stock moves by +₹6, −₹8, +₹10, and −₹6 per share; the sum of absolute daily changes is 6 + 8 + 10 + 6 = ₹30, and the average absolute daily move is ₹30 ÷ 4 = ₹7.50 per share (verification: 6 + 8 + 10 + 6 = 30, and 30 ÷ 4 = 7.50).",
  related: ["implied-volatility", "drawdown", "leverage"],
  lessons: [
    "intermediate/volatility/volatility-explained",
    "advanced/historical-volatility/historical-volatility-explained",
    "advanced/implied-volatility/implied-volatility-explained"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "scalping",
  term: "Scalping",
  aliases: [],
  shortDefinition: "A short-term trading approach aiming for small price changes over brief holding periods.",
  explanation: [
    "**Scalping** is a short-duration trading style in which positions are opened and closed over seconds or minutes to capture small price movements. Participants focus heavily on order execution speed, liquidity, bid-ask spreads, and strict risk limits.",
    "Because target price moves per trade are small, transaction fees, taxes, spreads, and slippage can quickly consume gross gains. Scalping is not an easy or reliable way to make money and carries substantial market, execution, and leverage risk; verify current market and broker rules with NSE, BSE, SEBI, or your broker."
  ],
  example: "Hypothetical example: Suppose a trader scalps 200 hypothetical units of a stock, buying at ₹150.00 and selling at ₹150.60 for a gross gain of (₹150.60 − ₹150.00) × 200 = ₹120; if total round-trip charges and slippage equal ₹95, net P&L is ₹120 − ₹95 = ₹25 (verification: 150.60 − 150.00 = 0.60, 0.60 × 200 = 120, and 120 − 95 = 25).",
  related: ["spread", "liquidity", "drawdown"],
  lessons: [
    "specialisations/intraday-trading/intraday-trading-introduction",
    "beginner/bid-ask-and-spread/what-are-bid-ask-and-spread"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "hedging",
  term: "Hedging",
  aliases: ["Hedge"],
  shortDefinition: "Taking an offsetting position to reduce potential losses from an existing or planned exposure.",
  explanation: [
    "**Hedging** involves holding or entering a related position designed to offset part of the price or risk exposure of another position, such as using derivatives to cushion downside risk on an equity holding. It acts like risk management or insurance rather than a way to eliminate all risk.",
    "Hedges are often imperfect because price movements of the hedge and underlying may not match exactly, and they carry explicit costs such as option premiums, spreads, or financing charges. Hedging can also introduce basis, liquidity, or margin risks and does not guarantee protection or profit; check current rules with NSE, BSE, SEBI, or your broker."
  ],
  example: "Hypothetical example: Suppose a trader holds 200 hypothetical shares of Cauvery Power Ltd bought at ₹400 (₹80,000 position) and buys a put option covering 200 units for ₹5 per unit (₹1,000 cost); if the shares fall to ₹370, the share loss is (₹370 − ₹400) × 200 = −₹6,000, while a ₹385 put yields (₹385 − ₹370) × 200 − ₹1,000 = +₹2,000 net on the put, leaving −₹6,000 + ₹2,000 = −₹4,000 combined before other fees (verification: −30 × 200 = −6,000; 15 × 200 − 1,000 = 2,000; −6,000 + 2,000 = −4,000).",
  related: ["margin", "leverage", "drawdown"],
  lessons: [
    "expert/hedging-fundamentals/hedging-fundamentals-explained",
    "specialisations/options-trading/options-trading-introduction",
    "specialisations/futures-trading/futures-trading-introduction"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "arbitrage",
  term: "Arbitrage",
  aliases: [],
  shortDefinition: "Attempting to capture price differences for the same or related assets across markets or instruments.",
  explanation: [
    "**Arbitrage** refers to entering simultaneous or near-simultaneous trades across related markets, venues, or instruments to take advantage of a price discrepancy between them. In well-functioning markets, arbitrage activity helps align prices across related instruments.",
    "Arbitrage involves execution risk, transaction costs, timing differences, liquidity constraints and the possibility that quoted price differences disappear before both sides of a trade are completed."
  ],
  example: "Hypothetical example: Suppose a hypothetical contract trades at ₹502 on Venue A and ₹500 on Venue B for 100 hypothetical units, showing a gross spread of (₹502 − ₹500) × 100 = ₹200; if transaction costs, borrowing charges, and slippage total ₹230, the net result is ₹200 − ₹230 = −₹30 (verification: 502 − 500 = 2, 2 × 100 = 200, and 200 − 230 = −30).",
  related: ["liquidity", "spread", "leverage"],
  lessons: [
    "specialisations/algorithmic-trading-fundamentals/algorithmic-trading-fundamentals-introduction",
    "specialisations/futures-trading/futures-trading-introduction"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "breakout",
  term: "Breakout",
  aliases: [],
  shortDefinition: "A price move above a defined resistance level or trading range boundary.",
  explanation: [
    "A **breakout** occurs when an asset's price moves above a previously established resistance level, ceiling, or consolidation range. Technical traders often watch breakouts alongside volume, trend context, and subsequent price behaviour to assess whether momentum continues.",
    "Breakouts carry the risk of false breakouts—where price briefly pushes above resistance and falls back inside the prior range—as well as sudden reversals. Confirmation criteria differ across traders and timeframes, and a breakout never guarantees further gains or profitable trades."
  ],
  example: "Hypothetical example: Suppose a hypothetical stock trades below a resistance level of ₹220 and moves up to ₹226; the distance above resistance is ₹226 − ₹220 = ₹6 per share, and on 150 hypothetical shares a move from ₹226 to ₹221 would be (₹221 − ₹226) × 150 = −₹750 before charges (verification: 226 − 220 = 6, 221 − 226 = −5, and −5 × 150 = −750).",
  related: ["breakdown", "volume", "volatility"],
  lessons: [
    "intermediate/breakouts-and-breakdowns/breakouts-and-breakdowns-explained",
    "intermediate/support-and-resistance/support-and-resistance-explained",
    "specialisations/price-action-trading/price-action-trading-introduction"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
},
{
  slug: "breakdown",
  term: "Breakdown",
  aliases: [],
  shortDefinition: "A price move below a defined support level or trading range floor.",
  explanation: [
    "A **breakdown** occurs when an asset's price moves below a previously established support level, floor, or consolidation zone. Traders often examine breakdowns with attention to volume, broader trend direction, and follow-through rather than treating any dip below support as final.",
    "Breakdowns can turn into false breakdowns if price quickly rebounds back above the former support level, and sharp reversals can catch poorly protected positions off guard. No breakdown pattern guarantees continued downward movement or trading profit."
  ],
  example: "Hypothetical example: Suppose a hypothetical stock has support at ₹180 and drops to ₹173, moving ₹173 − ₹180 = −₹7 per share below support; if a trader entered short 100 hypothetical shares at ₹173 and price rebounded to ₹179, the P&L on the short leg would be (₹173 − ₹179) × 100 = −₹600 before charges (verification: 173 − 180 = −7, 173 − 179 = −6, and −6 × 100 = −600).",
  related: ["breakout", "volume", "drawdown"],
  lessons: [
    "intermediate/breakouts-and-breakdowns/breakouts-and-breakdowns-explained",
    "intermediate/support-and-resistance/support-and-resistance-explained",
    "specialisations/price-action-trading/price-action-trading-introduction"
  ],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09"
}
];