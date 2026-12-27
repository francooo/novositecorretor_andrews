import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, MapPin } from "lucide-react";
import { Link } from "wouter";
import { Page, SectionLabel } from "@/components/Page";
import { Photo } from "@/components/Photo";
import { DemoNote } from "@/components/PropertyCard";
import { properties, type Property } from "@/data/properties";
import { site } from "@/data/site";
import { facts, locationLabel, priceLabel, purposeLabel, statusLabel } from "@/lib/properties";
import { propertyMessage, whatsappUrl } from "@/lib/whatsapp";
import NotFound from "@/pages/NotFound";

const two = (n: number) => String(n).padStart(2, "0");

function InterestLink({ property, className }: { property: Property; className: string }) {
  const url = whatsappUrl(site.whatsapp, propertyMessage(property, site.domain));
  const content = <><span>Tenho interesse</span><ArrowUpRight size={18} /></>;
  return url
    ? <a className={className} href={url} target="_blank" rel="noopener">{content}</a>
    : <Link className={className} href="/contato">{content}</Link>;
}

function Gallery({ property }: { property: Property }) {
  const { photos } = property;
  const [active, setActive] = useState(0);
  const touchX = useRef(0);
  const move = (step: number) => setActive((current) => (current + step + photos.length) % photos.length);
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") move(-1);
    else if (event.key === "ArrowRight") move(1);
    else return;
    event.preventDefault();
  };

  return (
    <section className={`detail-gallery page-wrap ${photos.length === 1 ? "is-single" : ""}`} aria-label="Fotos do imóvel" onKeyDown={photos.length > 1 ? onKeyDown : undefined}>
      <div
        className="detail-gallery-main"
        onTouchStart={(event) => { touchX.current = event.changedTouches[0].clientX; }}
        onTouchEnd={(event) => {
          const distance = event.changedTouches[0].clientX - touchX.current;
          if (photos.length > 1 && Math.abs(distance) > 45) move(distance > 0 ? -1 : 1);
        }}
      >
        <Photo {...photos[active]} sizes="(max-width: 720px) 100vw, 820px" priority />
        <div className="gallery-image-shade" />
        {photos.length > 1 && (
          <>
            <span className="gallery-counter" aria-live="polite"><span className="sr-only">Foto </span>{two(active + 1)} <i /> {two(photos.length)}</span>
            <div className="gallery-controls">
              <button type="button" onClick={() => move(-1)} aria-label="Foto anterior"><ArrowLeft size={18} /></button>
              <button type="button" onClick={() => move(1)} aria-label="Próxima foto"><ArrowRight size={18} /></button>
            </div>
          </>
        )}
      </div>
      {photos.length > 1 && (
        <div className="detail-gallery-side">
          {photos.map((photo, index) => (
            <button className={`detail-thumbnail ${active === index ? "is-selected" : ""}`} type="button" key={photo.name} onClick={() => setActive(index)} aria-label={`Mostrar foto ${index + 1}: ${photo.alt}`} aria-pressed={active === index}>
              <Photo name={photo.name} alt="" sizes="(max-width: 720px) 33vw, 380px" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default function PropertyDetail({ slug }: { slug: string }) {
  const property = properties.find((item) => item.slug === slug);
  if (!property) return <NotFound />;

  const location = locationLabel(property);
  const related = properties.filter((item) => item.slug !== slug).slice(0, 2);
  const demo = __PREVIEW__ && property.demo;
  const rows = [
    ["Finalidade", purposeLabel[property.purpose]],
    ["Situação", statusLabel[property.status]],
    ["Área", property.area && `${property.area.toLocaleString("pt-BR")} m²`],
    ["Quartos", property.bedrooms],
    ["Suítes", property.suites],
    ["Vagas", property.parking],
    ["Localização", location],
  ].filter(([, value]) => value);

  return (
    <Page>
      <section className="detail-intro page-wrap">
        <div className="detail-intro-copy" data-reveal="left">
          <nav className="detail-breadcrumb" aria-label="Trilha de navegação">
            <Link href="/">Início</Link><span>/</span><Link href="/imoveis">Imóveis</Link><span>/</span><span aria-current="page">{property.title}</span>
          </nav>
          <SectionLabel>{demo ? `Demonstração · ${property.category}` : property.category}</SectionLabel>
          <h1>{property.title}</h1>
          {location && <p className="detail-location-line"><MapPin size={18} /> {location}</p>}
          <div className="detail-facts">{facts(property).map((fact) => <span key={fact}><Check size={15} />{fact}</span>)}</div>
        </div>
        <aside className="detail-summary-card" data-reveal="right" aria-label="Valor e contato">
          <div className="summary-card-top"><span>{purposeLabel[property.purpose]}</span><span className="summary-status">{statusLabel[property.status]}</span></div>
          <p className="summary-price">{priceLabel(property)}</p>
          <InterestLink property={property} className="button-primary" />
        </aside>
      </section>

      <Gallery property={property} />

      <section className="detail-body page-wrap">
        <div className="detail-description" data-reveal="left">
          <SectionLabel>SOBRE ESTE ESPAÇO</SectionLabel>
          <h2>Um lugar para <em>imaginar possibilidades.</em></h2>
          {property.description.map((text) => <p key={text}>{text}</p>)}
          <div className="detail-feature-list">{property.features.map((feature) => <span key={feature}><Check size={16} />{feature}</span>)}</div>
          <DemoNote />
        </div>
        <aside className="detail-facts-card" data-reveal="right">
          <h2>Ficha do imóvel</h2>
          <dl>{rows.map(([label, value]) => <div className="fact-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </aside>
      </section>

      <section className="detail-contact page-wrap">
        <div className="detail-contact-panel" data-reveal="up">
          <div>
            <SectionLabel>PRÓXIMO PASSO</SectionLabel>
            <h2>Quer saber mais sobre <em>este imóvel?</em></h2>
            <p>Tire dúvidas ou combine uma visita com Andrews.</p>
          </div>
          <InterestLink property={property} className="button-light" />
        </div>
      </section>

      {related.length > 0 && (
        <section className="related-section page-wrap" aria-labelledby="related-title">
          <div className="related-heading" data-reveal="up">
            <div><SectionLabel>MAIS ESPAÇOS PARA EXPLORAR</SectionLabel><h2 id="related-title">Outros imóveis em <em>destaque.</em></h2></div>
            <Link href="/imoveis" className="text-link">Ver todos os imóveis <ArrowRight size={16} /></Link>
          </div>
          <div className="related-grid">
            {related.map((item) => (
              <Link href={`/imoveis/${item.slug}`} className="related-card" key={item.slug} data-reveal="up">
                <span className="related-image"><Photo name={item.photos[0].name} alt="" sizes="(max-width: 720px) 100vw, 600px" /><span className="related-arrow"><ArrowUpRight size={18} /></span></span>
                <span className="related-meta">{item.category}</span>
                <strong>{item.title}</strong>
                <span className="related-link">Ver detalhes <ArrowRight size={15} /></span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </Page>
  );
}
