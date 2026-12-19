const fallbackUrl =
  process.env.NODE_ENV === "production" ? "https://trazox.in" : "http://localhost:3000";

export const siteConfig = {
  name: "TRAZOX",
  tagline: "Learn. Practice. Master the Markets.",
  description:
    "TRAZOX is a financial-market education platform dedicated to making market knowledge more accessible through structured and practical learning resources.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? fallbackUrl).replace(/\/+$/, ""),
  contact: {
    email: "support@trazox.in",
    phone: "+91 81485 22265",
    whatsapp: "918148522265",
    address: "Chennai, Tamil Nadu 600013",
    social: {
      instagram: "trazox.in",
      twitter: "",
      linkedin: "",
      youtube: "",
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;