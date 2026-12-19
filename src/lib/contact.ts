import { siteConfig } from "./site";

export type ContactChannel = {
  id: "email" | "whatsapp" | "instagram" | "address";
  label: string;
  value: string;
  /** Omit for details that are not links. */
  href?: string;
  external?: boolean;
  note: string;
};

export function getContactChannels(): ContactChannel[] {
  const { email, phone, whatsapp, address, social } = siteConfig.contact;
  const channels: ContactChannel[] = [];

  if (email) {
    channels.push({
      id: "email",
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      note: "Best for questions, corrections to our content and proposals.",
    });
  }
  if (whatsapp) {
    channels.push({
      id: "whatsapp",
      label: "WhatsApp",
      value: phone || `+${whatsapp}`,
      href: `https://wa.me/${whatsapp}`,
      external: true,
      note: "For short questions. We cannot give investment advice.",
    });
  }
  if (social.instagram) {
    channels.push({
      id: "instagram",
      label: "Instagram",
      value: `@${social.instagram}`,
      href: `https://www.instagram.com/${social.instagram}`,
      external: true,
      note: "Our public profile.",
    });
  }
  if (address) {
    channels.push({
      id: "address",
      label: "Address",
      value: address,
      note: "Postal address for correspondence.",
    });
  }
  return channels;
}