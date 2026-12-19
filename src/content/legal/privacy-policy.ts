import { siteConfig } from "@/lib/site";
import type { LegalDocument } from "../legal-types";

const { email, address } = siteConfig.contact;

export const privacyPolicy: LegalDocument = {
  slug: "privacy-policy",
  title: "Privacy Policy",
  description:
    "How TRAZOX handles personal information: what we collect when you contact us, how we use it, who sees it and the choices you have.",
  intro:
    "This policy explains what personal information TRAZOX handles, why, and the choices you have. TRAZOX is an educational website with no accounts, sign-ups or payments, so we receive personal information mainly when you choose to contact us.",
  updatedAt: "2026-12-11",
  internallyReviewedBy: "TRAZOX",
  sections: [
    {
      heading: "The short version",
      blocks: [
        {
          type: "callout",
          tone: "info",
          title: "At the time of writing",
          text: "This website has no user accounts, newsletter, waitlist, payments or advertising, and it does not use analytics or advertising cookies. We receive personal information when you contact us, and our hosting provider records basic technical data when you visit.",
        },
      ],
    },
    {
      heading: "Who we are",
      blocks: [
        {
          type: "paragraph",
          text: `TRAZOX ("we", "us") runs this website. You can reach us at ${email}, or by post at ${address}.`,
        },
      ],
    },
    {
      heading: "Information we collect",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "**Messages you send us.** If you email us, message us on WhatsApp or Instagram, or use the email draft on our Contact page, we receive what you send: for example your name, your email address, phone number or Instagram handle, and the content of your message.",
            "**Technical data from visiting the website.** Our hosting provider and content delivery network record technical data when a page is requested, such as your IP address, browser and device type, the page requested and the time. This is used to deliver the website and keep it secure.",
            "**Nothing else, at present.** We do not ask for or collect financial information, PAN, bank or demat details, passwords or one-time passwords, and we ask you not to send them.",
          ],
        },
        {
          type: "paragraph",
          text: "The form on our [Contact](/contact) page does not send anything to our servers. It prepares an email in your own email app, and nothing reaches us until you send it from there.",
        },
      ],
    },
    {
      heading: "How we use your information",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "To reply to your message and keep a record of the conversation.",
            "To correct errors in our content that you point out.",
            "To keep the website secure and working.",
            "To comply with the law.",
          ],
        },
        {
          type: "paragraph",
          text: "We do not sell personal information, and we will not use your contact details for marketing unless you ask us to or agree to it.",
        },
      ],
    },
    {
      heading: "Basis for processing",
      blocks: [
        {
          type: "paragraph",
          text: "We handle personal information in order to respond to you, because you chose to contact us, and, where Indian law requires it, with your consent. Indian law on personal data, including the Digital Personal Data Protection Act, 2023 and the rules made under it, applies as in force from time to time.",
        },
      ],
    },
    {
      heading: "Who we share it with",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "Service providers that help us run the website and our email, such as hosting, content delivery and email providers.",
            "Messaging platforms you choose to contact us on, such as WhatsApp and Instagram, which handle your messages under their own policies.",
            "Authorities or courts, where the law requires us to.",
          ],
        },
        {
          type: "paragraph",
          text: "Some of these providers may store or process data outside India.",
        },
      ],
    },
    {
      heading: "How long we keep it",
      blocks: [
        {
          type: "paragraph",
          text: "We keep correspondence for as long as needed to respond to you and keep reasonable records, or as the law requires, and then we delete or anonymise it. Server logs kept by our hosting provider are kept for the period that provider sets.",
        },
      ],
    },
    {
      heading: "Keeping information safe",
      blocks: [
        {
          type: "paragraph",
          text: "We take reasonable steps to protect the information we hold. No method of sending information over the internet is completely secure, and ordinary email and messaging apps are not designed for sensitive details.",
        },
        {
          type: "callout",
          tone: "warning",
          title: "Do not send sensitive information",
          text: "Never send passwords, one-time passwords, PAN, Aadhaar, or bank or demat account details. TRAZOX will never ask for them.",
        },
      ],
    },
    {
      heading: "Your rights and choices",
      blocks: [
        {
          type: "list",
          style: "bullet",
          items: [
            "Ask what personal information we hold about you.",
            "Ask us to correct or erase it.",
            "Withdraw consent you have given us.",
            "Make a complaint to us and, where the law provides, to the relevant authority.",
          ],
        },
        {
          type: "paragraph",
          text: `Write to ${email}. We may need to confirm who you are before we act on a request, and we will reply within a reasonable time and in line with applicable law.`,
        },
      ],
    },
    {
      heading: "Children",
      blocks: [
        {
          type: "paragraph",
          text: "This website is meant for adults. We do not knowingly collect personal information from anyone under 18. If you believe a child has sent us information, tell us and we will delete it.",
        },
      ],
    },
    {
      heading: "Other platforms and cookies",
      blocks: [
        {
          type: "paragraph",
          text: "We link to our Instagram profile and WhatsApp contact. Once you open them, those platforms' own privacy policies apply. For how we use cookies and similar technologies, see our [Cookie Policy](/cookie-policy).",
        },
      ],
    },
    {
      heading: "Changes to this policy",
      blocks: [
        {
          type: "paragraph",
          text: "We may update this policy, and the date at the top shows when it last changed. If we add accounts, analytics, a waitlist or any other new way of collecting personal information, we will update this policy before we start.",
        },
      ],
    },
    {
      heading: "Contact and grievances",
      blocks: [
        {
          type: "paragraph",
          text: `For questions, requests or complaints about personal information, write to ${email} or to TRAZOX, ${address}.`,
        },
      ],
    },
  ],
};