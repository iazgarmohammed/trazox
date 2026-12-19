import { siteConfig } from "@/lib/site";
import type { LegalDocument } from "../legal-types";

const { email, address } = siteConfig.contact;

export const terms: LegalDocument = {
  slug: "terms",
  title: "Terms and Conditions",
  description:
    "The terms for using the TRAZOX website: what it offers, what you may and may not do, who owns the content and the limits of our responsibility.",
  intro:
    "These terms set out the rules for using the TRAZOX website. Please read them together with our Educational Disclaimer, Risk Disclosure, Privacy Policy and Cookie Policy.",
  updatedAt: "2026-12-11",
  internallyReviewedBy: "TRAZOX",
  sections: [
    {
      heading: "Agreeing to these terms",
      blocks: [
        {
          type: "paragraph",
          text: "By using this website you agree to these terms and to our [Privacy Policy](/privacy-policy), [Educational Disclaimer](/educational-disclaimer), [Risk Disclosure](/risk-disclosure) and [Cookie Policy](/cookie-policy). If you do not agree, do not use the website. You must be at least 18 years old to use it.",
        },
      ],
    },
    {
      heading: "What TRAZOX offers",
      blocks: [
        {
          type: "paragraph",
          text: "TRAZOX is an educational website. It publishes lessons, articles, a glossary, market overviews and guides that can be read without registration. It has no user accounts. It is not a broker, an adviser or a trading platform. A paper-trading simulator is in development and is not available, as the [Simulator](/simulator) page explains.",
        },
      ],
    },
    {
      heading: "No advice",
      blocks: [
        {
          type: "paragraph",
          text: "Everything on this website is for education and information only. It is not investment advice, a trading recommendation, a research recommendation or an offer to buy or sell any financial instrument. Read the [Educational Disclaimer](/educational-disclaimer) and the [Risk Disclosure](/risk-disclosure) before you rely on anything here.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "You are responsible for your own decisions",
          text: "Financial markets involve risk, and derivatives can lead to losses larger than the money you put up. Make your own decisions, or take advice from a SEBI-registered investment adviser.",
        },
      ],
    },
    {
      heading: "Using the website",
      blocks: [
        {
          type: "paragraph",
          text: "You may read the website, link to its pages and use it for your own learning. You must not:",
        },
        {
          type: "list",
          style: "bullet",
          items: [
            "copy, scrape or republish substantial parts of the content without our written permission;",
            "attempt to disrupt, overload or gain unauthorised access to the website or its systems;",
            "use the website for anything unlawful, or to present our content as your own;",
            "present anything on this website as advice from, or endorsed by, TRAZOX when it is not.",
          ],
        },
      ],
    },
    {
      heading: "Ownership of content",
      blocks: [
        {
          type: "paragraph",
          text: "The text, illustrations, design and code of this website belong to TRAZOX or its licensors and are protected by law. You may quote short extracts with a clear credit and a link to the page. Any other use needs our written permission.",
        },
      ],
    },
    {
      heading: "Accuracy and changes to content",
      blocks: [
        {
          type: "paragraph",
          text: "We take care to explain concepts correctly, but content can contain mistakes and can go out of date. Rules, timings, charges, margins and taxes in financial markets change, and the website may not reflect the latest position. Check anything that matters against the official source, such as SEBI, the exchanges, RBI or your broker. We may change or remove content at any time and are not obliged to keep it up to date. If you find an error, please tell us through the [Contact](/contact) page.",
        },
      ],
    },
    {
      heading: "Links and third-party platforms",
      blocks: [
        {
          type: "paragraph",
          text: "We may link to platforms such as Instagram or WhatsApp. We do not control them and are not responsible for their content or practices. Their own terms and privacy policies apply once you leave our website.",
        },
      ],
    },
    {
      heading: "No warranties",
      blocks: [
        {
          type: "paragraph",
          text: "To the extent the law allows, the website and its content are provided as they are and as available, without any promise that they will be accurate, complete, current, uninterrupted or suitable for any purpose.",
        },
      ],
    },
    {
      heading: "Limit of our responsibility",
      blocks: [
        {
          type: "paragraph",
          text: "To the extent the law allows, TRAZOX is not responsible for any loss or damage, including trading or investment losses, that results from using or relying on the website or its content. Nothing in these terms limits any responsibility that cannot lawfully be limited.",
        },
      ],
    },
    {
      heading: "Suspending access",
      blocks: [
        {
          type: "paragraph",
          text: "We may restrict or block access to the website for anyone who breaks these terms or misuses the website.",
        },
      ],
    },
    {
      heading: "Governing law",
      blocks: [
        {
          type: "paragraph",
          text: "These terms are governed by the laws of India. The courts at Chennai, Tamil Nadu have jurisdiction over any dispute about them or about the use of this website.",
        },
      ],
    },
    {
      heading: "Changes to these terms",
      blocks: [
        {
          type: "paragraph",
          text: "We may update these terms, and the date at the top shows when they last changed. By continuing to use the website after a change, you accept the updated terms.",
        },
      ],
    },
    {
      heading: "Contact",
      blocks: [
        {
          type: "paragraph",
          text: `For questions about these terms, write to ${email} or to TRAZOX, ${address}.`,
        },
      ],
    },
  ],
};