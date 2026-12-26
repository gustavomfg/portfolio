import { draw, type Scene } from "./dither";
import { tides } from "./tide";

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const $ = <T extends Element>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector);

// Entre as seções: a próxima cor sobe em pixels
const tide = tides();

// Topo: o desenho troca com o projeto apontado, e se desfaz em papel ao rolar
const hero = $<HTMLElement>(".hero");
const heroCanvas = $<HTMLCanvasElement>(".hero canvas");
const heroArt = heroCanvas && draw(heroCanvas, "eco");
if (hero && heroArt) {
  const rows = [...hero.querySelectorAll<HTMLAnchorElement>("[data-scene]")];
  const select = (row: HTMLAnchorElement) => {
    heroArt.show(row.dataset["scene"] as Scene);
    for (const other of rows) other.classList.toggle("is-on", other === row);
  };
  for (const row of rows) {
    row.addEventListener("pointerenter", () => select(row));
    row.addEventListener("focus", () => select(row));
  }
  const start = performance.now();
  const update = () => {
    const intro = reduced.matches ? 1 : Math.min(1, (performance.now() - start) / 1100);
    const gone = Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / (hero.offsetHeight * 0.85)));
    heroArt.setLevel(-Math.pow(1 - intro, 3) - (reduced.matches ? 0 : gone * gone));
    if (intro < 1) requestAnimationFrame(update);
  };
  addEventListener("scroll", update, { passive: true });
  update();

  const pause = $<HTMLButtonElement>(".hero-pause", hero);
  if (pause && !reduced.matches) {
    pause.hidden = false;
    let paused = false;
    pause.addEventListener("click", () => {
      paused = !paused;
      heroArt.setPaused(paused);
      tide.setPaused(paused);
      pause.textContent = paused ? "Mover o desenho" : "Pausar o desenho";
    });
  }
}

// Aceno: segurar o clique faz a pinça
const handCanvas = $<HTMLCanvasElement>(".aceno canvas");
const hand = handCanvas && draw(handCanvas, "aceno");
const handButton = $<HTMLButtonElement>(".aceno-hand");
if (hand && handButton) {
  handButton.disabled = false;
  const open = () => hand.setPinch(0);
  handButton.addEventListener("pointerdown", () => hand.setPinch(1));
  for (const type of ["pointerup", "pointercancel"]) addEventListener(type, open);
  handButton.addEventListener("keydown", (e) => {
    if (e.key === " " || e.key === "Enter") hand.setPinch(1);
  });
  handButton.addEventListener("keyup", open);
  handButton.addEventListener("blur", open);
}

// Vídeos: tocam só quando aparecem, com botão de pausa
for (const figure of document.querySelectorAll<HTMLElement>(".clip")) {
  const video = $<HTMLVideoElement>("video", figure);
  const button = $<HTMLButtonElement>("button", figure);
  if (!video || !button) continue;
  video.controls = false;
  button.hidden = false;
  let wanted = !reduced.matches;
  const label = () => (button.textContent = video.paused ? "Assistir" : "Pausar");
  video.addEventListener("play", label);
  video.addEventListener("pause", label);
  label();
  button.addEventListener("click", () => {
    wanted = video.paused;
    if (wanted) void video.play().catch(() => {});
    else video.pause();
  });
  new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting && wanted) void video.play().catch(() => {});
    else video.pause();
  }, { threshold: 0.35 }).observe(video);
}

// Eco: a captura fixa acompanha o passo que está sendo lido
const steps = [...document.querySelectorAll<HTMLElement>(".eco-step")];
const shots = [...document.querySelectorAll<HTMLElement>(".eco-stage img")];
const watcher = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const index = steps.indexOf(entry.target as HTMLElement);
    steps.forEach((step, i) => step.classList.toggle("is-on", i === index));
    shots.forEach((shot, i) => shot.classList.toggle("is-on", i === index));
  }
}, { rootMargin: "-50% 0px -50% 0px" });
steps.forEach((step) => watcher.observe(step));
