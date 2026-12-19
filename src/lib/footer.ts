import { primaryNav, type NavLink } from "./navigation";

function childrenOf(label: string): NavLink[] {
  const item = primaryNav.find((entry) => entry.label === label);
  return item?.children ?? [];
}

export type FooterColumn = {
  title: string;
  links: NavLink[];
};

export const footerColumns: FooterColumn[] = [
  { title: "Learn", links: childrenOf("Learn") },
  { title: "Resources", links: childrenOf("Resources") },
  {
    title: "TRAZOX",
    links: [
      { label: "Home", href: "/" },
      { label: "Markets", href: "/markets" },
      { label: "Simulator", href: "/simulator" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms" },
      { label: "Educational Disclaimer", href: "/educational-disclaimer" },
      { label: "Risk Disclosure", href: "/risk-disclosure" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];