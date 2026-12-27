import { useState, type ReactNode } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { ContactForm } from "@/components/ContactForm";
import { ContactLinks } from "@/components/ContactLinks";
import { Page, SectionLabel } from "@/components/Page";
import { Photo } from "@/components/Photo";
import { DemoNote, EmptyCatalog, PropertyCard } from "@/components/PropertyCard";
import { properties } from "@/data/properties";
import { institutionalPhotos, site } from "@/data/site";
import { serviceSteps } from "@/data/steps";
import { filterProperties, MIN_FOR_FILTERS, neighborhoods, noFilters, type Filters } from "@/lib/properties";

function PageIntro({
  current,
  label,
  children,
  description,
  aside,
}: {
  current: string;
  label: string;
  children: ReactNode;
  description: string;
  aside?: ReactNode;
}) {
  return (
    <section className="section-page-hero page-wrap">
      <nav className="section-breadcrumb" aria-label="Trilha de navegação">
        <Link href="/">Início</Link><span>/</span><span aria-current="page">{current}</span>
      </nav>
      <div className="section-page-hero-row">
        <div className="section-page-hero-copy" data-reveal="left">
          <SectionLabel>{label}</SectionLabel>
          <h1>{children}</h1>
          <p>{description}</p>
        </div>
        {aside && <aside className="section-page-aside" data-reveal="right">{aside}</aside>}
      </div>
    </section>
  );
}

function FilterBar({ filters, onChange }: { filters: Filters; onChange: (filters: Filters) => void }) {
  return (
    <div className="filter-bar">
      <label>Finalidade
        <select value={filters.purpose} onChange={(e) => onChange({ ...filters, purpose: e.target.value })}>
          <option value="">Todas</option><option value="venda">Venda</option><option value="aluguel">Aluguel</option>
        </select>
      </label>
      <label>Bairro
        <select value={filters.neighborhood} onChange={(e) => onChange({ ...filters, neighborhood: e.target.value })}>
          <option value="">Todos</option>{neighborhoods(properties).map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <label>Quartos
        <select value={filters.bedrooms} onChange={(e) => onChange({ ...filters, bedrooms: Number(e.target.value) })}>
          <option value={0}>Qualquer quantidade</option>{[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n} ou mais</option>)}
        </select>
      </label>
    </div>
  );
}

export function PropertiesPage() {
  const [filters, setFilters] = useState(noFilters);
  const results = filterProperties(properties, filters);
  return (
    <Page>
      <PageIntro current="Imóveis" label="UMA SELEÇÃO COM INTENÇÃO" description="Veja fotos, características e contexto de cada imóvel. Quando algum fizer sentido, a conversa começa com um toque.">
        Espaços para <em>imaginar.</em>
      </PageIntro>
      <section className="directory-section page-wrap" aria-label="Lista de imóveis">
        {properties.length >= MIN_FOR_FILTERS && <FilterBar filters={filters} onChange={setFilters} />}
        {properties.length >= MIN_FOR_FILTERS && <p className="sr-only" role="status">{results.length} imóveis encontrados</p>}
        {results.length > 0 && <div className="property-grid">{results.map((property) => <PropertyCard property={property} key={property.slug} />)}</div>}
        {!properties.length && <EmptyCatalog />}
        {properties.length > 0 && !results.length && (
          <div className="empty-catalog">
            <h3>Nenhum imóvel com esses filtros</h3>
            <p>Tente ampliar a busca ou conte o que você procura.</p>
            <button className="button-primary" type="button" onClick={() => setFilters(noFilters)}>Limpar filtros</button>
          </div>
        )}
        <DemoNote />
      </section>
      <section className="directory-cta page-wrap" data-reveal="up">
        <div><SectionLabel>UMA BUSCA MAIS PESSOAL</SectionLabel><h2>O próximo endereço pode começar <em>com uma conversa.</em></h2></div>
        <Link className="button-light" href="/contato"><span>Ir para contato</span><ArrowUpRight size={18} /></Link>
      </section>
    </Page>
  );
}

export function AboutPage() {
  return (
    <Page>
      <PageIntro
        current="Sobre"
        label="O JEITO DE FAZER"
        description="Um atendimento que aproxima pessoas e espaços com olhar atento, respeitando o tempo e as prioridades de cada busca."
        aside={<><span className="intro-aside-monogram">AF</span><span className="intro-aside-label">um olhar<br />mais próximo</span></>}
      >
        A escolha certa começa <em>com escuta.</em>
      </PageIntro>

      <section className="about-section page-wrap about-page-story" aria-labelledby="about-page-title">
        <div className="about-visual" data-reveal="left">
          <Photo name={institutionalPhotos.about} alt="Residência contemporânea com linhas geométricas e paisagismo" sizes="(max-width: 720px) 100vw, 580px" />
          <div className="about-photo-stamp"><span>AF</span><small>UM OLHAR<br />MAIS PRÓXIMO</small></div>
          <span className="about-photo-caption">ESPAÇOS COM HISTÓRIAS PARA COMEÇAR</span>
        </div>
        <div className="about-copy" data-reveal="right">
          <SectionLabel>UM ATENDIMENTO PRÓXIMO</SectionLabel>
          <h2 id="about-page-title">Mais do que encontrar um imóvel, <em>encontrar sentido.</em></h2>
          {(site.about.length ? site.about : ["O trabalho se apoia em conversa, curadoria e acompanhamento. Primeiro vem o entendimento do que você precisa; depois, a seleção do que realmente combina com isso."]).map((text) => <p key={text}>{text}</p>)}
          <div className="about-signature"><span className="signature-line" /><span>Andrews Franco <small>CONSULTORIA IMOBILIÁRIA</small></span></div>
          <Link className="text-link" href="/como-funciona">Conheça a jornada <ArrowRight size={15} /></Link>
        </div>
      </section>

      <section className="about-principles page-wrap" aria-labelledby="principles-title">
        <div className="directory-heading" data-reveal="up">
          <div><SectionLabel>TRÊS PRINCÍPIOS</SectionLabel><h2 id="principles-title">Um processo com <em>presença.</em></h2></div>
          <p>O que orienta o atendimento, da primeira conversa à decisão.</p>
        </div>
        <div className="principle-grid">
          <article className="principle-card" data-reveal="up"><span>01</span><Sparkles size={18} /><h3>Escuta</h3><p>Compreender o momento, as prioridades e o que torna um lugar especial para você.</p></article>
          <article className="principle-card" data-reveal="up"><span>02</span><ArrowRight size={18} /><h3>Curadoria</h3><p>Organizar possibilidades com intenção, tornando cada escolha mais clara.</p></article>
          <article className="principle-card" data-reveal="up"><span>03</span><Check size={18} /><h3>Presença</h3><p>Acompanhar os próximos passos com proximidade e comunicação transparente.</p></article>
        </div>
      </section>

      <section className="directory-cta page-wrap" data-reveal="up">
        <div><SectionLabel>PRÓXIMO PASSO</SectionLabel><h2>Vamos conversar sobre o que faz sentido para <em>você.</em></h2></div>
        <Link className="button-light" href="/contato"><span>Entrar em contato</span><ArrowUpRight size={16} /></Link>
      </section>
    </Page>
  );
}

export function HowItWorksPage() {
  return (
    <Page>
      <PageIntro
        current="Como funciona"
        label="UMA JORNADA MAIS CLARA"
        description="Cada etapa ajuda a transformar uma busca ampla em escolhas mais organizadas — sem apressar o que merece atenção."
        aside={<><span className="intro-aside-number">03</span><span className="intro-aside-label">etapas para<br />seguir com clareza</span></>}
      >
        Do primeiro olhar ao <em>próximo passo.</em>
      </PageIntro>

      <section className="journey-section process-page-section" aria-labelledby="process-title">
        <div className="journey-inner page-wrap">
          <div className="journey-heading" data-reveal="left">
            <SectionLabel>O CAMINHO</SectionLabel>
            <h2 id="process-title">Uma etapa de cada <em>vez.</em></h2>
            <p>Um roteiro simples para você saber onde está e o que vem depois.</p>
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

      <section className="process-expectations page-wrap" aria-labelledby="expectations-title">
        <div className="directory-heading" data-reveal="up">
          <div><SectionLabel>O QUE ACOMPANHA A BUSCA</SectionLabel><h2 id="expectations-title">Mais contexto em cada <em>escolha.</em></h2></div>
          <p>O ritmo se adapta à sua necessidade e aos imóveis disponíveis.</p>
        </div>
        <div className="expectation-grid">
          <article data-reveal="up"><span>01 / CONTEXTO</span><h3>Prioridades à vista</h3><p>Registrar o que importa para orientar a seleção e a conversa.</p></article>
          <article data-reveal="up"><span>02 / POSSIBILIDADES</span><h3>Opções organizadas</h3><p>Apresentar alternativas com informação clara e espaço para comparar.</p></article>
          <article data-reveal="up"><span>03 / ACOMPANHAMENTO</span><h3>Próximos passos</h3><p>Manter o processo compreensível enquanto a decisão amadurece.</p></article>
        </div>
      </section>

      <section className="directory-cta page-wrap" data-reveal="up">
        <div><SectionLabel>COMECE POR UMA CONVERSA</SectionLabel><h2>Conte o que você procura e <em>vamos organizar a busca.</em></h2></div>
        <Link className="button-light" href="/contato"><span>Ir para contato</span><ArrowUpRight size={16} /></Link>
      </section>
    </Page>
  );
}

export function ContactPage() {
  return (
    <Page>
      <PageIntro current="Contato" label="O PRIMEIRO PASSO" description="Conte o que você procura. A conversa continua no WhatsApp, no seu tempo.">
        Um bom endereço começa com <em>uma boa conversa.</em>
      </PageIntro>
      <section className="contact-page-layout page-wrap">
        <div className="contact-page-copy" data-reveal="left">
          <SectionLabel>SEU PRÓXIMO CAPÍTULO</SectionLabel>
          <h2>Conte o que você <em>imagina.</em></h2>
          <p>Prioridades, ideias e dúvidas ajudam a organizar a busca por um lugar para chamar de seu.</p>
          <ContactLinks />
        </div>
        <ContactForm />
      </section>
    </Page>
  );
}

export function PrivacyPage() {
  return (
    <Page>
      <PageIntro current="Privacidade" label="SEUS DADOS" description="O que acontece com as informações que você escreve neste site.">Privacidade</PageIntro>
      <section className="prose page-wrap">
        <h2>Formulário de contato</h2>
        <p>O formulário monta uma mensagem no seu próprio navegador e abre o WhatsApp com ela. O site não envia nem guarda o que você escreveu. A mensagem só chega a Andrews Franco se você tocar em enviar no WhatsApp.</p>
        <h2>Conversa no WhatsApp</h2>
        <p>Depois do envio, a conversa fica no WhatsApp e segue a política de privacidade desse serviço. As informações são usadas para responder ao seu contato.</p>
        <h2>Cookies</h2>
        <p>Este site não usa cookies nem ferramentas de rastreamento. O serviço de hospedagem pode registrar dados técnicos de acesso, como o endereço IP, por segurança.</p>
        <h2>Seus direitos</h2>
        <p>Você pode pedir acesso, correção ou exclusão das informações compartilhadas na conversa pelos canais da <Link href="/contato">página de contato</Link>.</p>
      </section>
    </Page>
  );
}
