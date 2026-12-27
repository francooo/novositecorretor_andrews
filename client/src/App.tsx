import { useEffect, useRef } from "react";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { pageMeta } from "./lib/seo";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import PropertyDetail from "./pages/PropertyDetail";
import { AboutPage, ContactPage, HowItWorksPage, PrivacyPage, PropertiesPage } from "./pages/SectionPages";

// Ao usar o botão Voltar, o navegador restaura a posição da rolagem.
let wentBack = false;
if (typeof window !== "undefined") window.addEventListener("popstate", () => { wentBack = true; });

function RouteEffects() {
  const [location] = useLocation();
  const previous = useRef(location);
  useEffect(() => {
    const meta = pageMeta(location);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    if (previous.current !== location && !wentBack) window.scrollTo({ top: 0, behavior: "instant" });
    previous.current = location;
    wentBack = false;
  }, [location]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <RouteEffects />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/imoveis" component={PropertiesPage} />
        <Route path="/imoveis/:slug">{(params) => <PropertyDetail key={params.slug} slug={params.slug} />}</Route>
        <Route path="/sobre" component={AboutPage} />
        <Route path="/como-funciona" component={HowItWorksPage} />
        <Route path="/contato" component={ContactPage} />
        <Route path="/privacidade" component={PrivacyPage} />
        <Route component={NotFound} />
      </Switch>
    </ErrorBoundary>
  );
}
