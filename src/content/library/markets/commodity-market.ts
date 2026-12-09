import type { Market } from "@/content/market-types";

export const commodityMarket: Market = {
  slug: "commodity-market",
  description:
    "A map of the commodity market: how raw materials trade across spot and derivative markets, how hedgers and speculators interact, and key risks.",
  intro:
    "The commodity market is where standardized raw materials and primary goods—such as metals, energy resources, and agricultural produce—are bought, sold, and hedged. This page maps how the market works, the core ideas behind price discovery and derivative contracts, and where to learn each concept in depth. It describes market structure only and contains no live prices or contract specifications.",
  definition:
    "The **commodity market** is the marketplace in which raw or primary physical goods—and standardized derivative contracts based on them—are traded across spot and forward or futures venues. Unlike company shares, which represent business ownership, commodities represent uniform physical goods whose prices respond to global supply, demand, storage, and weather conditions.",
  howItWorks: [
    {
      type: "paragraph",
      text: "A **commodity** is a standardized basic good that is interchangeable with other units of the same grade and quality. Commodity trading happens in two connected layers: **spot markets**, where physical goods are bought and sold for immediate or near-term delivery, and **derivative markets**, where standardized futures and options contracts agree on prices for future dates.",
    },
    {
      type: "paragraph",
      text: "Organized commodity exchanges bring together two main groups of participants. **Hedgers**—such as farmers, miners, refiners, and manufacturers—use contracts to lock in future selling or buying prices and reduce business uncertainty. **Speculators** take on price risk without intending to produce or consume the physical good, supplying liquidity while seeking to profit from price movements.",
    },
    {
      type: "table",
      caption: "Comparing spot commodity trading and commodity derivatives",
      headers: ["Dimension", "Spot commodity market", "Commodity derivatives market"],
      rows: [
        ["What is traded", "Physical raw materials for immediate or prompt delivery", "Standardized futures or options contracts linked to a commodity"],
        ["Primary users", "Producers, processors, merchants, and physical buyers", "Commercial hedgers and market speculators"],
        ["Capital and leverage", "Full purchase value of the physical goods", "Margin-based contracts that magnify gains and losses"],
        ["Settlement", "Direct physical delivery and payment", "Cash settlement or physical delivery under exchange rules"],
      ],
    },
    {
      type: "paragraph",
      text: "Through continuous order matching between hedgers and speculators, commodity exchanges support **price discovery**—producing transparent benchmark prices that physical producers and buyers can reference. Permitted contracts, lot sizes, margin rules, settlement procedures, and trading hours vary by exchange and regulator and change over time; check SEBI and your broker for current rules.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "High volatility and derivative leverage risk",
      text: "Commodity prices can swing sharply on weather shocks, geopolitical events, and supply disruptions. In leveraged commodity futures and uncovered options, losses can exceed the initial margin or capital put up, and nothing here guarantees returns.",
    },
  ],
  concepts: [
    {
      title: "Standardisation and grading",
      text: "For commodity contracts to trade smoothly on an exchange, every contract defines a strict quality grade, unit of measurement, and delivery standard so buyers and sellers know exactly what is being priced.",
    },
    {
      title: "Hedgers versus speculators",
      text: "Hedgers hold underlying physical exposure and use derivatives to protect against adverse price swings, whereas speculators have no physical inventory to protect and accept price risk in search of trading gains.",
    },
    {
      title: "Price discovery",
      text: "When orders from producers, consumers, and traders meet on a transparent order book, the resulting market price aggregates current information about supply, inventories, and expected demand.",
    },
    {
      title: "Commodity futures",
      text: "Commodity futures obligate the buyer and seller to transact or settle a fixed quantity at an agreed price on expiry, using margin leverage that magnifies both gains and losses, as [What Are Futures Contracts?](/resources/articles/what-are-futures-contracts) explains.",
    },
    {
      title: "Storage, seasonality, and supply shocks",
      text: "Unlike financial securities, physical commodities incur storage, transport, and insurance costs, and agricultural or energy supplies can tighten abruptly due to harvests, monsoons, or geopolitical disruptions.",
    },
  ],
  terminology: [
    { term: "Commodity", definition: "A standardized raw material or primary agricultural, energy, or metal good." },
    { term: "Spot market", definition: "A market where commodities are traded for immediate or near-term physical delivery and payment." },
    { term: "Hedger", definition: "A producer, consumer, or merchant who uses derivatives to reduce exposure to future price fluctuations." },
    { term: "Speculator", definition: "A trader who takes directional positions in contracts to profit from price changes without physical business exposure." },
    { term: "Price discovery", definition: "The process by which buyers and sellers interacting on a marketplace establish transparent benchmark prices." },
    { term: "Margin", definition: "Collateral deposited with a broker or clearing house to open and maintain a leveraged derivative position." },
  ],
  faqs: [
    {
      question: "How is the commodity market different from the equity market?",
      answer:
        "The [equity market](/markets/equity-market) trades ownership shares in companies, whereas the commodity market trades raw materials and standardized derivative contracts linked to physical goods.",
    },
    {
      question: "Do all commodity derivative trades end with physical delivery?",
      answer:
        "No. Most traders close open futures or options positions before expiry through an offsetting trade, though contracts held into expiry settle by cash or physical delivery according to exchange specifications.",
    },
    {
      question: "Can losses in commodity derivatives exceed the margin deposited?",
      answer:
        "Yes. Commodity futures traders and uncovered option sellers use leverage where sharp price moves or gaps can cause losses larger than initial margin or collected premium, whereas a standalone long option buyer risks up to the upfront premium paid.",
    },
  ],
  lessons: [
    "specialisations/futures-trading/futures-trading-introduction",
    "specialisations/options-trading/options-trading-introduction",
    "beginner/introduction-to-risk/what-is-investment-risk",
    "beginner/market-participants/who-are-the-market-participants",
  ],
  related: [],
  published: process.env.NODE_ENV !== "production",
  updatedAt: "2026-12-09",
};