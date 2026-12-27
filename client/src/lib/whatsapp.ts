/** Só os dígitos, com o código do Brasil. Devolve "" se o número não for válido. */
export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10 || digits.length === 11) return `55${digits}`;
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith("55")) return digits;
  return "";
}

/** Link da conversa, ou null quando não há número válido. */
export function whatsappUrl(phone: string, message: string): string | null {
  const number = normalizePhone(phone);
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null;
}

export type ContactFields = { name: string; phone: string; interest: string; message: string };

export function contactMessage({ name, phone, interest, message }: ContactFields): string {
  return [
    `Olá, Andrews! Meu nome é ${name.trim()}.`,
    interest && `Interesse: ${interest}`,
    phone.trim() && `Telefone: ${phone.trim()}`,
    message.trim(),
  ]
    .filter(Boolean)
    .join("\n");
}

export function propertyMessage(property: { title: string; slug: string }, domain: string): string {
  const text = `Olá, Andrews! Tenho interesse no imóvel "${property.title}".`;
  return domain ? `${text}\n${domain.replace(/\/+$/, "")}/imoveis/${property.slug}` : text;
}
