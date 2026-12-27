import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { site } from "@/data/site";
import { contactMessage, whatsappUrl } from "@/lib/whatsapp";

export function ContactForm() {
  const [result, setResult] = useState<{ url: string | null } | null>(null);
  const [error, setError] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "");
    if (!get("name").trim() || !get("message").trim()) {
      setResult(null);
      setError("Preencha seu nome e a mensagem.");
      return;
    }
    setError("");
    const url = whatsappUrl(site.whatsapp, contactMessage({ name: get("name"), phone: get("phone"), interest: get("interest"), message: get("message") }));
    if (url) {
      const tab = window.open(url, "_blank");
      if (tab) tab.opener = null;
    }
    setResult({ url });
  };

  return (
    <div className="contact-form-card" data-reveal="right">
      <h2 className="contact-form-heading">Envie sua mensagem</h2>
      <form className="contact-form" onSubmit={submit} onChange={() => { setResult(null); setError(""); }}>
        <label htmlFor="contact-name">Seu nome<input id="contact-name" name="name" autoComplete="name" required /></label>
        <label htmlFor="contact-phone"><span>Telefone <small>(opcional)</small></span><input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="(00) 00000-0000" /></label>
        <label htmlFor="contact-interest">O que você procura?
          <select id="contact-interest" name="interest" defaultValue="" required>
            <option value="" disabled>Selecione uma opção</option>
            <option>Comprar um imóvel</option>
            <option>Alugar um imóvel</option>
            <option>Vender um imóvel</option>
            <option>Ainda quero conversar</option>
          </select>
        </label>
        <label htmlFor="contact-message">Conte um pouco mais<textarea id="contact-message" name="message" rows={4} maxLength={1000} placeholder="Região, tamanho, prazo ou o que for importante para você" required /></label>
        <button className="button-primary contact-submit" type="submit"><span>Continuar no WhatsApp</span><ArrowUpRight size={18} /></button>
        <p className="contact-form-disclaimer">O WhatsApp abre com sua mensagem pronta para enviar. Este site não guarda os dados. <Link href="/privacidade">Saiba mais</Link></p>
        <div role="status" aria-live="polite">
          {error && <p className="contact-form-feedback">{error}</p>}
          {result?.url && <p className="contact-form-feedback">Se a conversa não abriu, <a href={result.url} target="_blank" rel="noopener">abra o WhatsApp por aqui</a>.</p>}
          {result && !result.url && <p className="contact-form-feedback">O atendimento pelo WhatsApp está indisponível no momento. Sua mensagem não foi enviada.</p>}
        </div>
      </form>
    </div>
  );
}
