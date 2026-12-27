import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { site } from "@/data/site";
import { useVisualEffects } from "@/lib/useVisualEffects";
import { whatsappUrl } from "@/lib/whatsapp";

export function SectionLabel({ children }: { children: ReactNode }) {
  return <span className="section-label"><span className="section-label-dot" />{children}</span>;
}

export function Page({ children, className = "" }: { children: ReactNode; className?: string }) {
  useVisualEffects();
  const chat = whatsappUrl(site.whatsapp, "Olá, Andrews! Vim pelo site e gostaria de conversar.");
  return (
    <div className={`site-frame ${className}`} id="inicio">
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <SiteHeader />
      <main id="conteudo" tabIndex={-1}>{children}</main>
      <SiteFooter />
      {chat && (
        <a className="whatsapp-float" href={chat} target="_blank" rel="noopener">
          <MessageCircle size={20} aria-hidden="true" /> WhatsApp
        </a>
      )}
    </div>
  );
}
