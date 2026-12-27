import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { Photo } from "@/components/Photo";
import type { Property } from "@/data/properties";
import { facts, locationLabel, priceLabel, purposeLabel, statusLabel } from "@/lib/properties";

export function PropertyCard({ property }: { property: Property }) {
  const location = locationLabel(property);
  const demo = __PREVIEW__ && property.demo;
  return (
    <article className="property-card" data-reveal="up">
      <Link href={`/imoveis/${property.slug}`} className="property-image" tabIndex={-1} aria-hidden="true">
        <Photo name={property.photos[0].name} alt="" sizes="(max-width: 720px) 100vw, 400px" />
        <span className="property-tag">{property.status === "disponivel" ? property.highlight : statusLabel[property.status]}</span>
        <span className="property-arrow"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="property-meta"><span>{property.category}</span><span>{demo ? "Demonstração" : purposeLabel[property.purpose]}</span></div>
      <h3>{property.title}</h3>
      {location && <p className="property-location">{location}</p>}
      <p className="property-price">{priceLabel(property)}</p>
      <div className="property-facts">{facts(property).map((fact) => <span key={fact}>{fact}</span>)}</div>
      <Link href={`/imoveis/${property.slug}`} className="property-link">Ver detalhes<span className="sr-only"> de {property.title}</span> <ArrowRight size={16} /></Link>
    </article>
  );
}

export function DemoNote() {
  if (!__PREVIEW__) return null;
  return <p className="demo-note">Prévia: imóveis marcados como demonstração são fictícios e não estão disponíveis.</p>;
}

export function EmptyCatalog() {
  return (
    <div className="empty-catalog">
      <h3>Novos imóveis em breve</h3>
      <p>Conte o que você procura e receba uma indicação assim que houver um imóvel com o seu perfil.</p>
      <Link className="button-primary" href="/contato"><span>Contar o que procuro</span><ArrowUpRight size={18} /></Link>
    </div>
  );
}
