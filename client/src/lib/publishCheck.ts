import type { Property } from "@/data/properties";
import type { SiteInfo } from "@/data/site";
import { normalizePhone } from "./whatsapp";

/** Erros que quebram o site em qualquer versão. */
export function dataErrors(properties: Property[], imageNames: string[]): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const p of properties) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) errors.push(`Imóvel "${p.title}": endereço (slug) inválido: "${p.slug}".`);
    if (seen.has(p.slug)) errors.push(`Endereço (slug) repetido: "${p.slug}".`);
    seen.add(p.slug);
    if (!p.photos.length) errors.push(`Imóvel "${p.title}": sem fotos.`);
    for (const photo of p.photos)
      if (!imageNames.includes(photo.name)) errors.push(`Imóvel "${p.title}": foto "${photo.name}" não encontrada. Rode "pnpm images".`);
  }
  return errors;
}

/** O que ainda falta para a versão de produção. */
export function publishIssues(site: SiteInfo, properties: Property[]): string[] {
  const issues: string[] = [];
  if (!normalizePhone(site.whatsapp)) issues.push("WhatsApp com DDD (whatsapp).");
  if (!site.creci.trim()) issues.push("Número do CRECI (creci).");
  if (!site.city.trim()) issues.push("Cidade ou região de atuação (city).");
  if (!/^https:\/\/[^/\s]+\.[^/\s]+\/?$/.test(site.domain)) issues.push("Domínio completo, com https:// (domain).");
  if (!site.institutionalPhotosApproved) issues.push("Direito de uso das fotos institucionais (institutionalPhotosApproved).");
  for (const p of properties) if (p.demo) issues.push(`Imóvel fictício no catálogo: "${p.title}".`);
  return issues;
}
