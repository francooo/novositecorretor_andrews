import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { Page, SectionLabel } from "@/components/Page";

export default function NotFound() {
  return (
    <Page>
      <section className="message-page page-wrap">
        <SectionLabel>Erro 404</SectionLabel>
        <h1>Este endereço <em>não existe.</em></h1>
        <p>A página pode ter mudado de lugar ou o imóvel pode ter saído do catálogo.</p>
        <div className="hero-actions">
          <Link className="button-primary" href="/imoveis"><span>Ver imóveis</span><ArrowUpRight size={18} /></Link>
          <Link className="text-link" href="/">Voltar ao início <ArrowRight size={16} /></Link>
        </div>
      </section>
    </Page>
  );
}
