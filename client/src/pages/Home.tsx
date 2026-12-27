import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, MoveRight, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { contactLinks } from "@/components/ContactLinks";
import { Page, SectionLabel } from "@/components/Page";
import { Photo } from "@/components/Photo";
import { DemoNote, EmptyCatalog, PropertyCard } from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import { institutionalPhotos } from "@/data/site";
import { serviceSteps } from "@/data/steps";

export default function Home() {
  const links = contactLinks();
  return (
    <Page>
        <section className="hero-section page-wrap" aria-labelledby="hero-title">
          <div className="hero-copy" data-reveal="left">
            <div className="hero-pill"><Sparkles size={14} /><span>CURADORIA IMOBILIÁRIA PERSONALIZADA</span></div>
            <h1 id="hero-title">Mais que um endereço, um lugar para <em>pertencer.</em></h1>
            <p className="hero-description">Seu próximo imóvel merece ser encontrado com calma, clareza e alguém ao seu lado em cada escolha.</p>
            <div className="hero-actions">
              <a className="button-primary" href="#imoveis"><span>Ver imóveis selecionados</span><ArrowUpRight size={16} /></a>
              <Link className="text-link" href="/como-funciona">Conheça o processo <ArrowRight size={15} /></Link>
            </div>
            <div className="hero-reassurance">
              <span className="reassurance-icon"><Check size={14} /></span>
              <span>Escuta atenta <i /> Curadoria com critério <i /> Acompanhamento próximo</span>
            </div>
          </div>

          <div className="hero-media-wrap" data-reveal="right">
            <div className="hero-orbit hero-orbit-one" />
            <div className="hero-orbit hero-orbit-two" />
            <div className="hero-media">
              <Photo name={institutionalPhotos.hero} alt="Residência contemporânea cercada por paisagismo" sizes="(max-width: 720px) 100vw, 640px" priority />
              <div className="hero-image-gradient" />
              <div className="hero-photo-label"><span>01</span><span className="photo-rule" /><span>ARQUITETURA QUE ACOLHE</span></div>
            </div>
            <div className="hero-floating-card">
              <span className="floating-card-icon"><Sparkles size={16} /></span>
              <span><strong>Uma busca com intenção</strong><small>Do primeiro olhar ao próximo passo</small></span>
              <ArrowUpRight size={15} className="floating-card-arrow" />
            </div>
            <span className="hero-side-note">SEU PRÓXIMO CAPÍTULO COMEÇA AQUI</span>
          </div>
        </section>

        <section className="values-rail" aria-label="Princípios de atendimento">
          <div className="values-inner page-wrap">
            <span className="values-lead">UM OLHAR MAIS PRÓXIMO</span>
            <span className="value-item" data-reveal="up"><b>01</b> Escuta</span>
            <span className="value-item" data-reveal="up"><b>02</b> Curadoria</span>
            <span className="value-item" data-reveal="up"><b>03</b> Presença</span>
            <Link href="/sobre">Descubra o jeito Andrews <MoveRight size={16} /></Link>
          </div>
        </section>

        <section className="properties-section page-wrap" id="imoveis" aria-labelledby="properties-title">
          <div className="section-heading" data-reveal="up">
            <div><SectionLabel>UMA SELEÇÃO COM INTENÇÃO</SectionLabel><h2 id="properties-title">Espaços para <em>imaginar.</em></h2></div>
            <div className="heading-aside">
              <p>Uma seleção apresentada com contexto e os detalhes que ajudam na escolha.</p>
              <Link href="/imoveis" className="text-link">Ver todos os imóveis <ArrowRight size={15} /></Link>
              
            </div>
          </div>

          {properties.length ? (
            <div className="property-grid">{properties.slice(0, 3).map((property) => <PropertyCard property={property} key={property.slug} />)}</div>
          ) : <EmptyCatalog />}
          <DemoNote />
        </section>

        <section className="journey-section" id="jornada" aria-labelledby="journey-title">
          <div className="journey-inner page-wrap">
            <div className="journey-heading" data-reveal="left">
              <SectionLabel>UM CAMINHO MAIS CLARO</SectionLabel>
              <h2 id="journey-title">Da primeira conversa ao <em>próximo passo.</em></h2>
              <p>Uma experiência pensada para você se sentir bem acompanhado em cada decisão.</p>
              <Link className="button-light" href="/como-funciona">Ver como funciona <ArrowUpRight size={15} /></Link>
            </div>
            <div className="journey-cards">
              {serviceSteps.map((step, index) => (
                <article className="journey-card" key={step.number} data-reveal="up">
                  <div className="journey-card-top"><span>{step.number}</span>{index < serviceSteps.length - 1 && <ArrowDownRight size={16} />}</div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section page-wrap" id="sobre" aria-labelledby="about-title">
          <div className="about-visual" data-reveal="left">
            <Photo name={institutionalPhotos.home} alt="Casa integrada a um pátio com jardim e piscina" sizes="(max-width: 720px) 100vw, 580px" />
            <div className="about-photo-stamp"><span>AF</span><small>UM OLHAR<br />MAIS PRÓXIMO</small></div>
            <span className="about-photo-caption">ESPAÇOS PENSADOS PARA A VIDA ACONTECER</span>
          </div>
          <div className="about-copy" data-reveal="right">
            <SectionLabel>O JEITO DE FAZER</SectionLabel>
            <h2 id="about-title">A escolha certa começa <em>com escuta.</em></h2>
            <p>Cada busca começa com uma conversa: o momento de vida, as prioridades e o que faz um endereço parecer seu. A ideia é traduzir essa proximidade em uma experiência clara, elegante e sem pressa.</p>
            <div className="about-signature"><span className="signature-line" /><span>Andrews Franco <small>CONSULTORIA IMOBILIÁRIA</small></span></div>
            <Link className="text-link" href="/sobre">Conheça a proposta <ArrowRight size={15} /></Link>
          </div>
        </section>

        <section className="contact-section page-wrap" id="contato" aria-labelledby="contact-title">
          <div className="contact-panel" data-reveal="up">
            <div className="contact-panel-copy">
              <SectionLabel>SEU PRÓXIMO PASSO</SectionLabel>
              <h2 id="contact-title">Um bom endereço começa com <em>uma boa conversa.</em></h2>
              <p>Conte o que você está procurando. O próximo passo pode ser mais simples do que parece.</p>
              <Link className="button-light" href="/contato"><span>Encontrar meu próximo endereço</span><ArrowUpRight size={17} /></Link>
            </div>
            <div className="contact-panel-mark" aria-hidden="true"><span>AF</span><i /><i /><i /></div>
            {links.length > 0 && (
              <div className="contact-channels">
                {links.map((link) => <a href={link.href} key={link.label} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noopener"><small>{link.label}</small>{link.value}</a>)}
              </div>
            )}
          </div>
        </section>
    </Page>
  );
}
