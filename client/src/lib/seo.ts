import images from "@/data/images.json";
import { properties } from "@/data/properties";
import { institutionalPhotos, site } from "@/data/site";
import { facts, locationLabel } from "./properties";
import { normalizePhone } from "./whatsapp";

const BRAND = "Andrews Franco Imóveis";
export type PageMeta = { title: string; description: string; image: string; found: boolean };

const pages: Record<string, [string, string]> = {
  "/": [
    `${BRAND}${site.city ? ` em ${site.city}` : ""}`,
    "Consultoria imobiliária com escuta, curadoria e acompanhamento próximo para encontrar o seu próximo endereço.",
  ],
  "/imoveis": [`Imóveis em destaque | ${BRAND}`, "Conheça a seleção de imóveis de Andrews Franco, com fotos, características e contato direto."],
  "/sobre": [`Sobre | ${BRAND}`, "Conheça a forma de trabalhar de Andrews Franco: escuta, curadoria e presença em cada etapa."],
  "/como-funciona": [`Como funciona | ${BRAND}`, "Entenda as etapas do atendimento, da primeira conversa ao próximo passo."],
  "/contato": [`Contato | ${BRAND}`, "Conte o que você procura e converse com Andrews Franco pelo WhatsApp."],
  "/privacidade": [`Privacidade | ${BRAND}`, "Como este site trata as informações que você escreve no formulário de contato."],
};

export const normalizePath = (path: string) => path.replace(/\/+$/, "") || "/";

export const allRoutes = () => [...Object.keys(pages), ...properties.map((p) => `/imoveis/${p.slug}`)];

export function pageMeta(rawPath: string): PageMeta {
  const path = normalizePath(rawPath);
  if (Object.hasOwn(pages, path)) {
    const [title, description] = pages[path];
    return { title, description, image: institutionalPhotos.hero, found: true };
  }
  const property = properties.find((p) => path === `/imoveis/${p.slug}`);
  if (property)
    return {
      title: `${property.title} | ${BRAND}`,
      description: [[...facts(property), locationLabel(property)].filter(Boolean).join(", "), property.description[0]].filter(Boolean).join(". "),
      image: property.photos[0].name,
      found: true,
    };
  return { title: `Página não encontrada | ${BRAND}`, description: "Esta página não existe ou mudou de endereço.", image: institutionalPhotos.hero, found: false };
}

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const origin = site.domain.replace(/\/+$/, "");

/** Cabeçalho de cada página, gravado no HTML durante o build. */
export function headHtml(path: string): string {
  const meta = pageMeta(path);
  const tags = [
    `<title>${escape(meta.title)}</title>`,
    `<meta name="description" content="${escape(meta.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${BRAND}" />`,
    `<meta property="og:title" content="${escape(meta.title)}" />`,
    `<meta property="og:description" content="${escape(meta.description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (__PREVIEW__ || !meta.found) tags.push(`<meta name="robots" content="noindex" />`);
  if (origin && meta.found) {
    const url = origin + (path === "/" ? "/" : path);
    tags.push(
      `<link rel="canonical" href="${escape(url)}" />`,
      `<meta property="og:url" content="${escape(url)}" />`,
      `<meta property="og:image" content="${escape(`${origin}/images/${meta.image}-og.jpg`)}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
    );
  }
  if (path === "/" && origin && site.creci && site.city && normalizePhone(site.whatsapp)) {
    const data = {
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      name: BRAND,
      url: origin,
      telephone: `+${normalizePhone(site.whatsapp)}`,
      areaServed: site.city,
      identifier: site.creci,
      ...(site.email && { email: site.email }),
      ...(site.instagram && { sameAs: [`https://www.instagram.com/${site.instagram}`] }),
    };
    tags.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`);
  }
  return tags.join("\n    ");
}

export function sitemapXml(): string {
  const urls = allRoutes().map((path) => `  <url><loc>${escape(origin + (path === "/" ? "/" : path))}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

export const robotsTxt = () => `User-agent: *\nAllow: /\n${!__PREVIEW__ && origin ? `Sitemap: ${origin}/sitemap.xml\n` : ""}`;

export const imageNames = Object.keys(images);
