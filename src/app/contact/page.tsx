import type { Metadata } from "next";
import { AtSign, Mail, MapPin, MessageCircle, type LucideIcon } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { Callout } from "@/components/ui/callout";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { getContactChannels, type ContactChannel } from "@/lib/contact";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact TRAZOX by email, WhatsApp or Instagram with questions, corrections to our content or business proposals. We cannot give investment advice.",
  alternates: { canonical: "/contact" },
};

const icons: Record<ContactChannel["id"], LucideIcon> = {
  email: Mail,
  whatsapp: MessageCircle,
  instagram: AtSign,
  address: MapPin,
};

export default function ContactPage() {
  const channels = getContactChannels();

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact"
        title="Get in Touch"
        description="Ask a question, point out an error in a lesson or propose something. Replies are not instant, and we cannot give investment advice."
      />
      <Section className="py-10 sm:py-12 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
          <div>
            <h2 className="text-2xl font-bold">Send us a message</h2>
            <p className="mt-2 text-muted">
              Choose what your enquiry is about and write your message.
            </p>
            <div className="mt-8">
              <ContactForm email={siteConfig.contact.email} />
            </div>
          </div>

          <aside className="space-y-6">
            <ul className="space-y-4">
              {channels.map((channel) => {
                const Icon = icons[channel.id];
                const body = (
                  <>
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-widest text-muted uppercase">
                        {channel.label}
                      </span>
                      <span className="mt-1 block font-semibold break-words">{channel.value}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted">
                        {channel.note}
                      </span>
                    </span>
                  </>
                );
                const cardClass = "flex gap-4 rounded-2xl border bg-surface p-5";
                return (
                  <li key={channel.id}>
                    {channel.href ? (
                      <a
                        href={channel.href}
                        {...(channel.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className={`${cardClass} transition-colors hover:border-primary/50 hover:bg-surface-hover`}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className={cardClass}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <Callout tone="warning" title="Beware of impersonators">
              TRAZOX does not give trading tips or ask for passwords, one-time passwords or
              payments by email, WhatsApp or social media. If someone claiming to be from
              TRAZOX asks for any of these, do not respond.
            </Callout>
          </aside>
        </div>
      </Section>
    </>
  );
}