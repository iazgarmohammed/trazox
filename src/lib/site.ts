export const siteConfig = {
  name: "TRAZOX",
  tagline: "Learn. Practice. Master the Markets.",
  description:
    "TRAZOX is a financial-market education platform dedicated to making market knowledge more accessible through structured and practical learning resources.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contact: {
    email: "",
    phone: "",
    address: "",
    social: {
      twitter: "",
      linkedin: "",
      youtube: "",
      instagram: "",
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;