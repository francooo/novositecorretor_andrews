import type { Property } from "@/data/properties";

export const purposeLabel = { venda: "Venda", aluguel: "Aluguel" };
export const statusLabel = { disponivel: "Disponível", reservado: "Reservado", vendido: "Vendido", alugado: "Alugado" };

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

export function facts(p: Property): string[] {
  return [
    p.bedrooms ? plural(p.bedrooms, "quarto", "quartos") : "",
    p.suites ? plural(p.suites, "suíte", "suítes") : "",
    p.area ? `${p.area.toLocaleString("pt-BR")} m²` : "",
    p.parking ? plural(p.parking, "vaga", "vagas") : "",
  ].filter(Boolean);
}

export function priceLabel(p: Property): string {
  if (p.price === null) return "Valor sob consulta";
  const value = p.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  return p.purpose === "aluguel" ? `${value} por mês` : value;
}

export const locationLabel = (p: Property) => [p.neighborhood, p.city].filter(Boolean).join(", ");

export type Filters = { purpose: string; neighborhood: string; bedrooms: number };
export const noFilters: Filters = { purpose: "", neighborhood: "", bedrooms: 0 };
export const MIN_FOR_FILTERS = 6;

export function filterProperties(list: Property[], f: Filters): Property[] {
  return list.filter(
    (p) =>
      (!f.purpose || p.purpose === f.purpose) &&
      (!f.neighborhood || p.neighborhood === f.neighborhood) &&
      (p.bedrooms ?? 0) >= f.bedrooms,
  );
}

export const neighborhoods = (list: Property[]) =>
  [...new Set(list.map((p) => p.neighborhood).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));
