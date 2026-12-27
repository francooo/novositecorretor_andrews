import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { contactLinks } from "@/components/ContactLinks";
import { site } from "@/data/site";

const navigation = [
  { label: "Imóveis", href: "/imoveis" },
  { label: "Sobre", href: "/sobre" },
  { label: "Como funciona", href: "/como-funciona" },
  { label: "Contato", href: "/contato" },
];

function Wordmark() {
  return (
    <Link className="wordmark" href="/" aria-label="Andrews Franco — início">
      <span className="wordmark-mark">AF</span>
      <span className="wordmark-lockup">
        <strong>Andrews Franco</strong>
        <small>IMÓVEIS</small>
      </span>
    </Link>
  );
}

function isActivePath(location: string, href: string) {
  return location.replace(/\/+$/, "") === href || (href === "/imoveis" && location.startsWith("/imoveis/"));
}

export function SiteHeader() {
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      document.querySelector<HTMLElement>(".menu-toggle")?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <div className="utility-bar">
        <div className="utility-inner page-wrap">
          <span><span className="utility-dot" /> CONSULTORIA IMOBILIÁRIA{site.city && ` · ${site.city}`}</span>
          <span className="utility-note">Uma boa busca começa com escuta.</span>
        </div>
      </div>
      <header className="site-header">
        <div className="header-inner page-wrap">
          <Wordmark />
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={21} />}
          </button>
          <nav id="main-navigation" className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Navegação principal">
            {navigation.map((item) => {
              const active = isActivePath(location, item.href);
              return <Link href={item.href} key={item.href} className={active ? "is-active" : ""} aria-current={active ? "page" : undefined} onClick={closeMenu}>{item.label}</Link>;
            })}
          </nav>
          <Link className="header-cta" href="/contato" onClick={closeMenu}>
            <span>Vamos conversar</span>
            <ArrowUpRight size={16} strokeWidth={1.8} />
          </Link>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  const links = contactLinks();
  return (
    <footer className="site-footer">
      <div className="footer-main page-wrap">
        <div className="footer-brand">
          <Wordmark />
          <p>Um olhar atento para o lugar que vem a seguir.</p>
        </div>
        <nav className="footer-nav" aria-label="Navegação do rodapé">
          {navigation.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}
          {links.map((link) => <a href={link.href} key={link.label} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noopener">{link.label}</a>)}
        </nav>
        <a className="back-top" href="#inicio">Voltar ao topo <ArrowUp size={16} /></a>
      </div>
      <div className="footer-bottom page-wrap">
        <span suppressHydrationWarning>© {new Date().getFullYear()} Andrews Franco{site.creci && ` · ${site.creci}`}</span>
        <Link href="/privacidade">Privacidade</Link>
      </div>
    </footer>
  );
}
