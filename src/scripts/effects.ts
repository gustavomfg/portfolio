/**
 * Camada de efeitos, carregada depois da página: launcher e cenas de scroll.
 * GSAP só entra em telas largas sem movimento reduzido.
 */
import { setupLauncher } from "./launcher";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wide = window.matchMedia("(min-width: 900px)").matches;
const root = document.documentElement;

function focusTarget(hash: string): void {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  history.replaceState(null, "", hash);
  // foca o título da seção, não a seção inteira (que ganharia um contorno de milhares de pixels)
  const heading = target.querySelector<HTMLElement>("h2") ?? target;
  heading.setAttribute("tabindex", "-1");
  heading.focus({ preventScroll: true });
}

setupLauncher((hash) => {
  document.querySelector(hash)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  focusTarget(hash);
});

if (!reduce && wide) {
  void import("./scenes").then(({ startScenes }) => startScenes(() => undefined));
} else {
  // sem GSAP: a cor do capítulo muda com um IntersectionObserver
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) root.dataset["accent"] = (e.target as HTMLElement).dataset["chapter"] ?? "mauve";
      }
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  document.querySelectorAll("[data-chapter]").forEach((el) => io.observe(el));
}
