export type NavLink = {
  label: string;
  href: string;
  description?: string;
  /** Only highlight when the path matches exactly (used for overview links). */
  exact?: boolean;
};

export type NavItem =
  | { label: string; href: string; badge?: string; children?: undefined }
  | { label: string; children: NavLink[]; href?: undefined; badge?: undefined };

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Learn",
    children: [
      {
        label: "All Learning Paths",
        href: "/learn",
        description: "Browse every level and specialisation",
        exact: true,
      },
      {
        label: "Beginner",
        href: "/learn/beginner",
        description: "Market Foundations",
      },
      {
        label: "Intermediate",
        href: "/learn/intermediate",
        description: "Technical Analysis",
      },
      {
        label: "Advanced",
        href: "/learn/advanced",
        description: "Futures and Options",
      },
      {
        label: "Expert",
        href: "/learn/expert",
        description: "Strategy and Risk Management",
      },
      {
        label: "Specialisations",
        href: "/learn/specialisations",
        description: "Advanced Trading Disciplines",
      },
    ],
  },
  { label: "Markets", href: "/markets" },
  {
    label: "Resources",
    children: [
      {
        label: "All Resources",
        href: "/resources",
        description: "Articles, glossary and guides",
        exact: true,
      },
      {
        label: "Articles",
        href: "/resources/articles",
        description: "Explainers on markets and trading",
      },
      {
        label: "Glossary",
        href: "/resources/glossary",
        description: "Searchable financial terms",
      },
      {
        label: "Trading Guides",
        href: "/resources/guides",
        description: "Structured, in-depth guides",
      },
      {
        label: "FAQs",
        href: "/faq",
        description: "Answers to common questions",
      },
    ],
  },
  { label: "Simulator", href: "/simulator", badge: "Coming Soon" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const primaryCta: NavLink = {
  label: "Start Learning",
  href: "/learn",
};