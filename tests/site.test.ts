import { describe, expect, it } from "vitest";
import images from "@/data/images.json";
import { properties, type Property } from "@/data/properties";
import type { SiteInfo } from "@/data/site";
import { facts, filterProperties, noFilters, priceLabel } from "@/lib/properties";
import { dataErrors, publishIssues } from "@/lib/publishCheck";
import { allRoutes, headHtml, pageMeta } from "@/lib/seo";
import { contactMessage, propertyMessage, whatsappUrl } from "@/lib/whatsapp";

const make = (extra: Partial<Property>): Property => ({ ...properties[0], demo: false, ...extra });
const complete: SiteInfo = {
  whatsapp: "(11) 90000-0000", email: "", instagram: "", creci: "CRECI-SP 000000-F", city: "São Paulo",
  domain: "https://www.exemplo.com.br", about: [], institutionalPhotosApproved: true,
};

describe("WhatsApp", () => {
  it("preserva acentos, quebras de linha e símbolos", () => {
    const text = contactMessage({ name: " José ", phone: "", interest: "Comprar um imóvel", message: "Até 3 quartos & jardim\nObrigado" });
    expect(text).toBe("Olá, Andrews! Meu nome é José.\nInteresse: Comprar um imóvel\nAté 3 quartos & jardim\nObrigado");
    const url = new URL(whatsappUrl("(11) 90000-0000", text)!);
    expect(url.pathname).toBe("/5511900000000");
    expect(url.searchParams.get("text")).toBe(text);
  });
  it("aceita DDD 55 e número já com código do país", () => {
    expect(whatsappUrl("55 90000-0000", "")).toContain("/5555900000000?");
    expect(whatsappUrl("+55 11 90000-0000", "")).toContain("/5511900000000?");
  });
  it("recusa número vazio ou incompleto", () => {
    expect(whatsappUrl("", "oi")).toBeNull();
    expect(whatsappUrl("90000-0000", "oi")).toBeNull();
  });
  it("cita o título e o link do imóvel", () => {
    expect(propertyMessage({ title: "Casa", slug: "casa" }, "https://x.com.br/")).toContain("https://x.com.br/imoveis/casa");
  });
});

describe("imóveis", () => {
  const list = [make({ slug: "a", purpose: "aluguel", neighborhood: "Centro", bedrooms: 1 }), make({ slug: "b", neighborhood: "Centro", bedrooms: 3 }), make({ slug: "c", bedrooms: null })];
  const slugs = (filters: object) => filterProperties(list, { ...noFilters, ...filters }).map((p) => p.slug);
  it("filtra e combina critérios", () => {
    expect(slugs({})).toEqual(["a", "b", "c"]);
    expect(slugs({ purpose: "aluguel" })).toEqual(["a"]);
    expect(slugs({ neighborhood: "Centro", bedrooms: 2 })).toEqual(["b"]);
  });
  it("formata preço e características", () => {
    expect(priceLabel(make({ price: null }))).toBe("Valor sob consulta");
    expect(priceLabel(make({ price: 2500, purpose: "aluguel" }))).toMatch(/^R\$\s2\.500 por mês$/);
    expect(facts(make({ bedrooms: 1, suites: null, area: 1200, parking: 2 }))).toEqual(["1 quarto", "1.200 m²", "2 vagas"]);
  });
  it("o catálogo atual não tem erros", () => expect(dataErrors(properties, Object.keys(images))).toEqual([]));
  it("aponta slug repetido, slug inválido e foto inexistente", () => {
    const errors = dataErrors([make({ slug: "Casa 1" }), make({ slug: "a" }), make({ slug: "a", photos: [{ name: "nada", alt: "" }] })], Object.keys(images));
    expect(errors).toHaveLength(3);
  });
});

describe("trava de publicação", () => {
  it("libera dados completos", () => expect(publishIssues(complete, [make({})])).toEqual([]));
  it.each(["whatsapp", "creci", "city", "domain"] as const)("bloqueia sem %s", (key) => expect(publishIssues({ ...complete, [key]: "" }, [])).toHaveLength(1));
  it("bloqueia fotos sem confirmação e imóvel fictício", () =>
    expect(publishIssues({ ...complete, institutionalPhotosApproved: false }, [make({ demo: true })])).toHaveLength(2));
});

describe("páginas", () => {
  it("cada rota tem título próprio", () => {
    const titles = allRoutes().map((route) => pageMeta(route).title);
    expect(new Set(titles).size).toBe(titles.length);
  });
  it("prévia e página inexistente não são indexadas", () => {
    expect(headHtml("/")).toContain("noindex");
    expect(pageMeta("/imoveis/nao-existe").found).toBe(false);
  });
});
