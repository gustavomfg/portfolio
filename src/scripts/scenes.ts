/**
 * Etapa 2: cenas ligadas ao scroll (GSAP + ScrollTrigger) e rolagem suave (Lenis).
 *
 * Regras: só transform e opacity; nada de pin do GSAP (as cenas usam position: sticky, então a página
 * nunca prende o scroll); só em telas largas e sem prefers-reduced-motion. No resto, ficam as entradas
 * simples da etapa 1.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;

function smoothScroll(): Lenis {
  const lenis = new Lenis({ lerp: 0.12, smoothWheel: true, anchors: { offset: -64 } });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

/** Hero: o título sobe e some; a janela do Lume sobe e cresce até a largura toda. */
function heroScene(): void {
  const stage = document.querySelector<HTMLElement>("[data-hero-stage]");
  const win = document.querySelector<HTMLElement>("[data-hero-window]");
  const text = document.querySelector<HTMLElement>("[data-hero-text]");
  if (!stage || !win || !text) return;

  gsap.fromTo(
    win,
    { yPercent: 14, scale: 0.78 },
    {
      yPercent: 0,
      scale: 1,
      ease: "none",
      scrollTrigger: { trigger: stage, start: "top bottom", end: "top 12%", scrub: 0.6 },
    },
  );
  gsap.to(text, {
    yPercent: -18,
    opacity: 0,
    ease: "none",
    scrollTrigger: { trigger: stage, start: "top 75%", end: "top 15%", scrub: 0.6 },
  });
}

/** Lume: os painéis de vidro chegam de lugares diferentes e se encaixam. */
function lumeScene(): void {
  const stage = document.querySelector<HTMLElement>("[data-lume-stage]");
  if (!stage) return;
  const from: Record<string, gsap.TweenVars> = {
    side: { xPercent: -40, y: 60, rotate: -4, opacity: 0 },
    main: { y: 140, scale: 0.92, opacity: 0 },
    tabs: { y: -50, opacity: 0 },
    ask: { x: 120, opacity: 0 },
    answer: { y: 40, opacity: 0 },
    composer: { y: 90, opacity: 0 },
  };
  const tl = gsap.timeline({
    defaults: { ease: "power3.out" },
    scrollTrigger: { trigger: stage, start: "top 85%", end: "center 55%", scrub: 0.8 },
  });
  for (const [key, vars] of Object.entries(from)) {
    const el = stage.querySelector(`[data-panel="${key}"]`);
    if (el) tl.from(el, vars, key === "side" || key === "main" ? 0 : ">-0.35");
  }
}

/** Limiar: o relógio cresce 2,4x, o véu e a interface somem, e fica a imagem nítida. */
function limiarScene(): void {
  const track = document.querySelector<HTMLElement>("[data-limiar-track]");
  if (!track) return;
  track.classList.add("is-scene");
  const q = (s: string) => track.querySelector(s);
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: track, start: "top top", end: "bottom bottom", scrub: 0.6 },
  });
  tl.to(q("[data-limiar-ui]"), { opacity: 0, y: 30, duration: 0.25 }, 0.1)
    .to(q("[data-limiar-clock]"), { scale: 2.4, duration: 0.6, ease: "power2.in" }, 0.2)
    .to(q("[data-limiar-veil]"), { opacity: 0, duration: 0.4 }, 0.4)
    .to(q("[data-limiar-sharp]"), { opacity: 1, duration: 0.35 }, 0.5)
    .to(q("[data-limiar-clock]"), { opacity: 0, duration: 0.2 }, 0.7)
    .to({}, { duration: 0.15 });
}

/** Eco: cada passo da permissão acende em ordem; os anteriores ficam marcados. */
function ecoScene(): void {
  const track = document.querySelector<HTMLElement>("[data-eco-track]");
  if (!track) return;
  const steps = [...track.querySelectorAll<HTMLElement>("[data-eco-step]")];
  track.classList.add("is-scene");
  ScrollTrigger.create({
    trigger: track,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => {
      const active = Math.min(steps.length - 1, Math.floor(self.progress * steps.length * 0.999));
      steps.forEach((step, i) => {
        step.classList.toggle("is-active", i === active);
        step.classList.toggle("is-done", i < active);
      });
    },
  });
}

/** Aceno: os ossos se desenham do punho até as pontas dos dedos, e os pontos acendem. */
function acenoScene(): void {
  const track = document.querySelector<HTMLElement>("[data-aceno-track]");
  if (!track) return;
  track.classList.add("is-scene");
  const bones = track.querySelectorAll("[data-bone]");
  const joints = track.querySelectorAll("[data-joint]");
  const tl = gsap.timeline({
    scrollTrigger: { trigger: track, start: "top 60%", end: "bottom bottom", scrub: 0.6 },
  });
  tl.from(joints, { scale: 0, opacity: 0, transformOrigin: "50% 50%", stagger: 0.04, duration: 0.2, ease: "back.out(2.4)" }, 0).from(
    bones,
    { scaleX: 0, transformOrigin: "0% 50%", stagger: 0.04, duration: 0.25, ease: "power2.out" },
    0.06,
  );
}

/** A cor de destaque acompanha o capítulo visível (nav, seleção, foco, shader). */
function chapterAccent(onChange: (accent: string) => void): void {
  document.querySelectorAll<HTMLElement>("[data-chapter]").forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: "top 55%",
      end: "bottom 55%",
      onToggle: (self) => {
        if (!self.isActive) return;
        const accent = section.dataset["chapter"] ?? "mauve";
        root.dataset["accent"] = accent;
        onChange(accent);
      },
    });
  });
}

export function startScenes(onAccent: (accent: string) => void): Lenis {
  chapterAccent(onAccent);

  const lenis = smoothScroll();
  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px) and (min-height: 600px)", () => {
    root.classList.add("has-scenes");
    heroScene();
    lumeScene();
    limiarScene();
    ecoScene();
    acenoScene();
    return () => {
      root.classList.remove("has-scenes");
      document.querySelectorAll(".is-scene").forEach((el) => el.classList.remove("is-scene"));
    };
  });
  // imagens lazy mudam a altura da página: recalcula quando terminam
  window.addEventListener("load", () => ScrollTrigger.refresh());
  return lenis;
}
