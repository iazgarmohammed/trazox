import { siteConfig } from "@/lib/site";
import type { LegalDocument } from "../legal-types";

const { email } = siteConfig.contact;

export const cookiePolicy: LegalDocument = {
  slug: "cookie-policy",
  title: "Cookie Policy",
  description:
    "TRAZOX does not currently set cookies or use analytics or advertising trackers. This page explains what that means and what would change it.",
  intro:
    "Cookies are small files that a website stores in your browser. This page explains whether and how TRAZOX uses them.",
  updatedAt: "2026-12-11",
  internallyReviewedBy: "TRAZOX",
  sections: [
    {
      heading: "What cookies are",
      blocks: [
        {
          type: "paragraph",
          text: "A cookie is a small file that a website saves in your browser. Websites use cookies to remember your choices, to keep you signed in or to measure how a site is used. Similar technologies, such as local storage, do the same kinds of jobs.",
        },
      ],
    },
    {
      heading: "What we use today",
      blocks: [
        {
          type: "callout",
          tone: "info",
          title: "At the time of writing",
          text: "The TRAZOX website does not set cookies and does not use local storage, analytics tools or advertising trackers. There are no user accounts to sign in to.",
        },
        {
          type: "table",
          caption: "Types of cookies and whether TRAZOX uses them",
          headers: ["Type", "What it does", "Used on TRAZOX today"],
          rows: [
            ["Strictly necessary", "Keeps essential features working, such as a sign-in", "No"],
            ["Preferences", "Remembers choices such as language or display settings", "No"],
            ["Analytics", "Measures how visitors use the website", "No"],
            ["Advertising", "Shows or measures advertising", "No"],
          ],
        },
      ],
    },
    {
      heading: "Our hosting and delivery providers",
      blocks: [
        {
          type: "paragraph",
          text: "Our hosting provider records technical data, such as IP addresses, when pages are requested, as the [Privacy Policy](/privacy-policy) explains. That is not done through cookies set on your browser by this website.",
        },
      ],
    },
    {
      heading: "If this changes",
      blocks: [
        {
          type: "paragraph",
          text: "If we add anything that uses cookies or similar technologies, such as analytics, we will update this page first and, where the law requires, ask for your consent before setting anything that is not strictly necessary.",
        },
      ],
    },
    {
      heading: "Controlling cookies",
      blocks: [
        {
          type: "paragraph",
          text: "You can see, block and delete cookies in your browser's settings. Blocking cookies does not affect your ability to read this website, because it does not depend on them.",
        },
      ],
    },
    {
      heading: "Questions",
      blocks: [
        {
          type: "paragraph",
          text: `If you have a question about this policy, write to ${email}.`,
        },
      ],
    },
  ],
};