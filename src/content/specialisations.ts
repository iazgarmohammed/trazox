export type Specialisation = {
  slug: string;
  title: string;
  description: string;
};
export const specialisations: Specialisation[] = [
  {
    slug: "intraday-trading",
    title: "Intraday Trading",
    description:
      "How trades opened and closed within a single trading day work, including the costs, margin and discipline they demand.",
  },
  {
    slug: "swing-trading",
    title: "Swing Trading",
    description:
      "Holding positions for several days to a few weeks, and how traders think about trend, timing and overnight risk.",
  },
  {
    slug: "options-trading",
    title: "Options Trading",
    description:
      "Applying options knowledge to structured approaches, with risk assessed before reward.",
  },
  {
    slug: "futures-trading",
    title: "Futures Trading",
    description:
      "How futures are traded in practice, including margin, rollover and the risks of leverage.",
  },
  {
    slug: "price-action-trading",
    title: "Price Action Trading",
    description:
      "Reading price behaviour directly from charts, with minimal reliance on indicators.",
  },
  {
    slug: "algorithmic-trading-fundamentals",
    title: "Algorithmic Trading Fundamentals",
    description:
      "The basics of rule-based trading: defining a strategy precisely, testing it on historical data and understanding why automated systems fail.",
  },
  {
    slug: "institutional-market-concepts",
    title: "Institutional Market Concepts",
    description:
      "How large participants such as mutual funds and institutional investors operate, and what their activity can and cannot tell you.",
  },
  {
    slug: "advanced-market-structure",
    title: "Advanced Market Structure",
    description:
      "A deeper study of trends, ranges and the transitions between them, building on the Intermediate market structure modules.",
  },
];