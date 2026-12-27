import { AtSign, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";

/** Canais oficiais preenchidos em data/site.ts. */
export function contactLinks() {
  const chat = whatsappUrl(site.whatsapp, "Olá, Andrews! Vim pelo site e gostaria de conversar.");
  return [
    chat && { label: "WhatsApp", value: site.whatsapp, href: chat, Icon: MessageCircle },
    site.email && { label: "E-mail", value: site.email, href: `mailto:${site.email}`, Icon: Mail },
    site.instagram && { label: "Instagram", value: `@${site.instagram}`, href: `https://www.instagram.com/${site.instagram}`, Icon: AtSign },
  ].filter((link) => !!link);
}

export function ContactLinks() {
  const links = contactLinks();
  if (!links.length) return null;
  return (
    <div className="contact-method-list">
      {links.map(({ label, value, href, Icon }) => (
        <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener">
          <span className="contact-method-icon"><Icon size={18} /></span>
          <span><small>{label}</small><strong>{value}</strong></span>
          <ArrowUpRight size={16} />
        </a>
      ))}
    </div>
  );
}
