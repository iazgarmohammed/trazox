import type { LegalDocument } from "../legal-types";

export const educationalDisclaimer: LegalDocument = {
  slug: "educational-disclaimer",
  title: "Educational Disclaimer",
  description:
    "TRAZOX content is for learning only. It is not investment advice, a trading recommendation or an offer to buy or sell. Read this before using the website.",
  intro:
    "Please read this before you use any lesson, article, guide or market page on TRAZOX.",
  updatedAt: "2026-12-11",
  internallyReviewedBy: "TRAZOX",
  sections: [
    {
      heading: "The disclaimer",
      blocks: [
        {
          type: "paragraph",
          text: "TRAZOX provides financial-market educational content for informational and learning purposes. The content available on this website does not constitute investment advice, trading recommendations, research recommendations or an offer to buy or sell financial instruments. Financial markets involve risk, and users should independently evaluate their decisions.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Derivatives trading involves substantial financial risk",
          text: "Futures and options are leveraged instruments. You can lose more than the money you put up. Read the [Risk Disclosure](/risk-disclosure) before you consider trading them.",
        },
      ],
    },
    {
      heading: "What this means for you",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "Nothing on this website tells you to buy, sell or hold anything.",
            "A concept, indicator, pattern or strategy that we explain is not a recommendation to use it, and none of them works every time.",
            "We do not know your finances, goals or ability to bear losses, so nothing here is personal to you.",
            "You alone are responsible for your decisions and for any losses that follow from them.",
          ],
        },
      ],
    },
    {
      heading: "Examples are hypothetical",
      blocks: [
        {
          type: "paragraph",
          text: "The companies, prices, index levels and results in our examples are invented to explain a concept. Any resemblance to a real company or real market data is a coincidence. Practice results and simulated results, including any from a simulator, do not predict real results, and past performance does not indicate future results.",
        },
      ],
    },
    {
      heading: "No regulatory status",
      blocks: [
        {
          type: "paragraph",
          text: "TRAZOX does not claim SEBI registration, exchange approval or any regulatory authorisation, and it does not provide investment advice, research or broking services.",
        },
      ],
    },
    {
      heading: "Content can be out of date",
      blocks: [
        {
          type: "paragraph",
          text: "Rules, timings, charges, margins, taxes and products in financial markets change. Content here may be incomplete or out of date. Check anything that matters against the official source, such as SEBI, the exchanges, RBI or your broker, before you act.",
        },
      ],
    },
    {
      heading: "Getting advice",
      blocks: [
        {
          type: "paragraph",
          text: "If you want advice about your own situation, consult a SEBI-registered investment adviser, and check their registration on SEBI's website. Be careful with anyone who promises returns, offers tips or asks you to move money.",
        },
      ],
    },
  ],
};