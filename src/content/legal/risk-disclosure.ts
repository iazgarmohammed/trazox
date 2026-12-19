import type { LegalDocument } from "../legal-types";

export const riskDisclosure: LegalDocument = {
  slug: "risk-disclosure",
  title: "Risk Disclosure",
  description:
    "The main risks of trading and investing in financial markets, including leverage and derivatives, and why you can lose more than you put in.",
  intro:
    "Trading and investing involve risk. This page describes the main risks so that you can judge them before you act. It is not a complete list.",
  updatedAt: "2026-12-11",
  internallyReviewedBy: "TRAZOX",
  sections: [
    {
      heading: "You can lose money",
      blocks: [
        {
          type: "callout",
          tone: "warning",
          title: "Read this first",
          text: "The value of shares and other financial instruments can fall as well as rise. You can lose some or all of the money you put in. There is no guarantee of profit, and nothing on this website suggests otherwise.",
        },
      ],
    },
    {
      heading: "Derivatives: futures and options",
      blocks: [
        {
          type: "paragraph",
          text: "Derivatives trading involves substantial financial risk. Futures and options are leveraged, which means a small move in the underlying price can cause a large gain or a large loss.",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "**You can lose more than you put up.** With futures, and with selling options, losses can exceed the money you deposited.",
            "**Option buyers can lose the whole premium.** Options can expire worthless.",
            "**Contracts expire.** Time is working against some positions, and the value of an option can fall even when the underlying price does not move.",
            "**Rules and requirements change.** Contract details, margin requirements and other conditions are set by the exchanges and the regulator and can change.",
          ],
        },
      ],
    },
    {
      heading: "Market and liquidity risk",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Volatility:** prices can change quickly and by large amounts.",
            "**Gaps:** a price can jump past your intended exit level, so a stop-loss does not guarantee that you exit at the price you planned.",
            "**Liquidity:** you may be unable to sell quickly at a price close to the last traded price, and in some situations trading in an instrument can be restricted or halted.",
            "**Concentration:** holding too much in one instrument or idea increases the damage from one bad outcome.",
          ],
        },
      ],
    },
    {
      heading: "Costs, taxes and execution",
      blocks: [
        {
          type: "paragraph",
          text: "Brokerage, taxes, statutory charges and the gap between buying and selling prices all reduce your result, and they repeat with every trade. Orders may trade at worse prices than you expect, trade only in part or not at all, and technology or connectivity problems can delay or prevent an order. Tax treatment depends on your circumstances and changes over time, so take advice from a qualified tax professional.",
        },
      ],
    },
    {
      heading: "Your own behaviour",
      blocks: [
        {
          type: "paragraph",
          text: "Fear, greed, overconfidence and the wish to win back a loss lead many people to break their own plans. Using borrowed money makes these mistakes more expensive.",
        },
      ],
    },
    {
      heading: "Practice and simulated results",
      blocks: [
        {
          type: "paragraph",
          text: "Results from practice accounts, simulators or hypothetical examples do not predict real results. They usually ignore costs, price slippage and the pressure of risking real money.",
        },
      ],
    },
    {
      heading: "Tips, groups and unregistered advisers",
      blocks: [
        {
          type: "paragraph",
          text: "Be careful with unsolicited tips, messaging groups and anyone who promises returns, offers to manage your money or asks for passwords or one-time passwords. Check that anyone who gives advice is registered with SEBI, using SEBI's own list.",
        },
      ],
    },
    {
      heading: "Where to learn more",
      blocks: [
        {
          type: "paragraph",
          text: "Your broker will usually give you its own risk disclosure documents when you open an account. Read them, and read the investor-education material published by SEBI and the exchanges. This page is part of our [Educational Disclaimer](/educational-disclaimer) and does not replace advice about your own situation.",
        },
      ],
    },
  ],
};