/**
 * Camada de efeitos, carregada depois da página: cenas, launcher e shader.
 * GSAP/Lenis só entram em telas largas sem movimento reduzido; o WebGL espera o navegador ficar ocioso.
 */
import { setupLauncher } from "./launcher";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wide = window.matchMedia("(min-width: 900px)").matches;

let setAccent: (accent: string) => void = () => undefined;
let scrollTo: (hash: string) => void = (hash) => {
  document.querySelector(hash)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
};

function focusTarget(hash: string): void {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  history.replaceState(null, "", hash);
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

setupLauncher((hash) => {
  scrollTo(hash);
  focusTarget(hash);
});

const idle = (fn: () => void): void => {
  if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(fn, { timeout: 2500 });
  else setTimeout(fn, 1200);
};

if (!reduce && wide) {
  void import("./scenes").then(({ startScenes }) => {
    const lenis = startScenes((accent) => setAccent(accent));
    scrollTo = (hash) => lenis.scrollTo(hash, { offset: -64 });
  });
} else {
  // sem GSAP: a cor do capítulo muda com um IntersectionObserver
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) document.documentElement.dataset["accent"] = (e.target as HTMLElement).dataset["chapter"] ?? "mauve";
      }
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  document.querySelectorAll("[data-chapter]").forEach((el) => io.observe(el));
}

if (!reduce && wide) {
  idle(() => {
    void import("./shader").then(({ startShader }) => {
      const update = startShader();
      if (update) {
        setAccent = update;
        update(document.documentElement.dataset["accent"] ?? "mauve");
      }
    });
  });
}
