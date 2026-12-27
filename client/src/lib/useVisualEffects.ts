import { useLayoutEffect } from "react";

// O HTML já chega pronto na primeira visita: animar o que está na tela causaria uma piscada.
let firstLoad = true;

/** Animação de entrada dos blocos e barra de progresso da rolagem. */
export function useVisualEffects() {
  useLayoutEffect(() => {
    const animateVisible = !firstLoad;
    firstLoad = false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("reveal-pending");
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -48px 0px" },
    );
    const pending: Element[] = [];
    document.querySelectorAll("[data-reveal]").forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight) {
        if (animateVisible) element.classList.add("is-revealed");
        return;
      }
      element.classList.add("reveal-pending");
      pending.push(element);
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      pending.forEach((element) => element.classList.remove("reveal-pending"));
    };
  }, []);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const update = () => {
      const height = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll-progress", `${height > 0 ? Math.min(1, Math.max(0, window.scrollY / height)) : 0}`);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
}
