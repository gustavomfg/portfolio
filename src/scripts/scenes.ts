/**
 * Cenas ligadas ao scroll (GSAP + ScrollTrigger), com o scroll nativo do navegador.
 *
 * Regras: só transform e opacity; nada de pin do GSAP (as cenas usam position: sticky, então a página
 * nunca prende o scroll); só em telas largas e sem prefers-reduced-motion.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;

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
  const video = track.querySelector<HTMLVideoElement>("video");
  const toggle = track.querySelector<HTMLButtonElement>("[data-video-toggle]");
  track.classList.add("is-scene");
  // o vídeo para e mostra o quadro de cada passo: o que está aceso é o que aparece no HUD
  if (video) {
    video.dataset["scene"] = "eco";
    video.preload = "auto";
    video.pause();
    if (toggle) toggle.hidden = true;
  }
  let current = -1;
  const show = (active: number): void => {
    if (active === current) return;
    current = active;
    steps.forEach((step, i) => {
      step.classList.toggle("is-active", i === active);
      step.classList.toggle("is-done", i < active);
    });
    const time = Number(steps[active]?.dataset["time"]);
    if (video && Number.isFinite(time)) video.currentTime = time;
  };
  show(0);
  ScrollTrigger.create({
    trigger: track,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => show(Math.min(steps.length - 1, Math.floor(self.progress * steps.length * 0.999))),
  });
}

/** Aceno: os ossos se desenham do punho até as pontas dos dedos, e os pontos acendem. */
function acenoScene(): void {
  const track = document.querySelector<HTMLElement>("[data-aceno-track]");
  if (!track) return;
  const bones = track.querySelectorAll("[data-bone]");
  const joints = track.querySelectorAll("[data-joint]");
  const tl = gsap.timeline({
    scrollTrigger: { trigger: track, start: "top 80%", end: "center 45%", scrub: 0.6 },
  });
  tl.from(joints, { scale: 0, opacity: 0, transformOrigin: "50% 50%", stagger: 0.04, duration: 0.2, ease: "power2.out" }, 0).from(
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

export function startScenes(onAccent: (accent: string) => void): void {
  chapterAccent(onAccent);

  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px) and (min-height: 600px)", () => {
    root.classList.add("has-scenes");
    limiarScene();
    ecoScene();
    acenoScene();
    return () => {
      root.classList.remove("has-scenes");
      document.querySelectorAll(".is-scene").forEach((el) => el.classList.remove("is-scene"));
      // a cena devolve o vídeo do Eco ao modo normal (toca quando visível, com o botão de pausa)
      document.querySelectorAll<HTMLVideoElement>("video[data-scene]").forEach((video) => {
        delete video.dataset["scene"];
        const toggle = video.parentElement?.querySelector<HTMLButtonElement>("[data-video-toggle]");
        if (toggle) toggle.hidden = false;
      });
    };
  });
  // imagens lazy mudam a altura da página: recalcula quando terminam
  window.addEventListener("load", () => ScrollTrigger.refresh());
}
