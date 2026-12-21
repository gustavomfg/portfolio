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

/**
 * Limiar: o relógio cresce 2,4x, o véu e a interface somem, fica a imagem nítida e, na mesma tela,
 * a gravação real aparece por cima e toca uma vez. O ritmo é contínuo do começo ao fim do trilho.
 */
function limiarScene(): void {
  const track = document.querySelector<HTMLElement>("[data-limiar-track]");
  if (!track) return;
  track.classList.add("is-scene");
  const q = (s: string) => track.querySelector(s);
  const sticky = track.querySelector<HTMLElement>(".limiar__sticky");
  const real = track.querySelector<HTMLElement>("[data-limiar-real]");
  const video = real?.querySelector("video") ?? null;
  const toggle = real?.querySelector<HTMLButtonElement>("[data-video-toggle]") ?? null;

  // a gravação fica fora do foco enquanto está invisível
  if (real) real.inert = true;
  let revealed = false;
  let pausedByUser = false;
  if (video) {
    video.dataset["scene"] = "limiar";
    video.loop = false;
    video.pause();
    if (toggle) {
      toggle.hidden = false;
      toggle.setAttribute("aria-pressed", "true");
      toggle.addEventListener(
        "click",
        (event) => {
          if (video.dataset["scene"] !== "limiar") return; // fora da cena, o botão volta ao normal
          event.stopImmediatePropagation();
          if (video.paused) {
            pausedByUser = false;
            void video.play().catch(() => undefined);
          } else {
            pausedByUser = true;
            video.pause();
          }
        },
        { capture: true },
      );
      const sync = (): void => {
        if (video.dataset["scene"] === "limiar") toggle.setAttribute("aria-pressed", String(video.paused));
      };
      video.addEventListener("play", sync);
      video.addEventListener("pause", sync);
    }
  }

  // a gravação toca quando termina de aparecer e para se a pessoa voltar para a recriação
  const reveal = (on: boolean): void => {
    if (on === revealed) return;
    revealed = on;
    if (real) real.inert = !on;
    if (!video) return;
    if (on && !pausedByUser) {
      video.preload = "auto";
      video.currentTime = 0;
      void video.play().catch(() => undefined);
    } else if (!on) {
      video.pause();
    }
  };

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    onUpdate: () => reveal(tl.progress() > 0.84),
    scrollTrigger: {
      trigger: track,
      // começa quando a tela gruda, não quando o trilho chega ao topo: o trilho curto rende mais
      start: () => `top ${sticky ? parseFloat(getComputedStyle(sticky).top) || 0 : 0}px`,
      end: "bottom bottom",
      scrub: 0.6,
      invalidateOnRefresh: true,
    },
  });
  tl.to(q("[data-limiar-ui]"), { opacity: 0, y: 30, duration: 0.2 }, 0.05)
    .to(q("[data-limiar-clock]"), { scale: 2.4, duration: 0.5, ease: "power1.inOut" }, 0.05)
    .to(q("[data-limiar-veil]"), { opacity: 0, duration: 0.35 }, 0.15)
    .to(q("[data-limiar-sharp]"), { opacity: 1, duration: 0.3 }, 0.3)
    .to(q("[data-limiar-clock]"), { opacity: 0, duration: 0.15 }, 0.48)
    // a recriação vira a gravação real, na mesma tela
    .to(real, { opacity: 1, duration: 0.2 }, 0.64)
    .to(q("[data-limiar-note-rec]"), { opacity: 0, duration: 0.1 }, 0.64)
    .to(q("[data-limiar-note-real]"), { opacity: 1, duration: 0.1 }, 0.74)
    .to({}, { duration: 0.16 }, 0.84);
}

/** Eco: cada passo da permissão acende em ordem; os anteriores ficam marcados. */
function ecoScene(): void {
  const track = document.querySelector<HTMLElement>("[data-eco-track]");
  if (!track) return;
  const steps = [...track.querySelectorAll<HTMLElement>("[data-eco-step]")];
  const video = track.querySelector<HTMLVideoElement>("video");
  const toggle = track.querySelector<HTMLButtonElement>("[data-video-toggle]");
  track.classList.add("is-scene");
  // cada passo mostra um quadro da gravação; o botão de play toca a gravação inteira por cima,
  // e o próximo passo volta a parar no quadro dele
  const stills = [...track.querySelectorAll<HTMLElement>("[data-eco-still]")];
  const stillBox = track.querySelector<HTMLElement>("[data-eco-stills]");
  // a marca no cartão: a parte de que o passo atual fala
  const spots = [...track.querySelectorAll<HTMLElement>("[data-eco-spot]")];
  stills.forEach((img) => img.removeAttribute("loading"));
  if (video) {
    video.dataset["scene"] = "eco";
    video.pause();
    if (toggle) {
      toggle.hidden = false;
      toggle.setAttribute("aria-pressed", "true");
      const onToggle = (event: Event): void => {
        if (!video.dataset["scene"]) return; // fora da cena, o botão volta ao comportamento normal
        event.stopImmediatePropagation();
        if (video.paused) {
          video.preload = "auto";
          stillBox?.classList.add("is-off");
          void video.play().catch(() => undefined);
        } else video.pause();
      };
      const sync = (): void => {
        if (video.dataset["scene"]) toggle.setAttribute("aria-pressed", String(video.paused));
      };
      toggle.addEventListener("click", onToggle, { capture: true });
      video.addEventListener("play", sync);
      video.addEventListener("pause", sync);
    }
    // na cena o ▶ sai de cima do HUD (quem manda nos quadros é o scroll); a gravação inteira fica num botão abaixo
    const play = track.querySelector<HTMLButtonElement>("[data-eco-play]");
    if (play) {
      const label = play.querySelector<HTMLElement>("[data-eco-play-label]");
      const syncPlay = (): void => {
        play.toggleAttribute("data-playing", !video.paused);
        if (label) label.textContent = video.paused ? "Ver a gravação inteira" : "Pausar a gravação";
      };
      play.addEventListener("click", () => {
        if (video.paused) {
          video.preload = "auto";
          stillBox?.classList.add("is-off");
          void video.play().catch(() => undefined);
        } else video.pause();
      });
      video.addEventListener("play", syncPlay);
      video.addEventListener("pause", syncPlay);
    }
  }
  let current = -1;
  const show = (active: number): void => {
    if (active === current) return;
    const first = current === -1;
    current = active;
    steps.forEach((step, i) => {
      step.classList.toggle("is-active", i === active);
      step.classList.toggle("is-done", i < active);
    });
    stills.forEach((img, i) => img.classList.toggle("is-on", i === active));
    spots.forEach((spot, i) => spot.classList.toggle("is-on", i === active));
    if (!first && video && !video.paused) video.pause();
    stillBox?.classList.remove("is-off");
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
  // toca uma vez ao entrar na tela, em tempo, não preso ao scroll: quem chega pela âncora vê a mão inteira
  const tl = gsap.timeline({
    paused: true,
    scrollTrigger: { trigger: track, start: "top 75%", once: true, onEnter: () => void tl.play() },
  });
  tl.from(joints, { scale: 0, opacity: 0, transformOrigin: "50% 50%", stagger: 0.03, duration: 0.3, ease: "power2.out" }, 0).from(
    bones,
    { scaleX: 0, transformOrigin: "0% 50%", stagger: 0.03, duration: 0.3, ease: "power2.out" },
    0.08,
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
      document.querySelector<HTMLElement>("[data-limiar-real]")?.removeAttribute("inert");
      // a cena devolve o vídeo do Eco ao modo normal (toca quando visível, com o botão de pausa)
      document.querySelectorAll<HTMLVideoElement>("video[data-scene]").forEach((video) => {
        delete video.dataset["scene"];
        video.loop = true; // a cena do Limiar toca a gravação uma vez só; fora dela, volta ao loop
        const toggle = video.parentElement?.querySelector<HTMLButtonElement>("[data-video-toggle]");
        if (toggle) toggle.setAttribute("aria-pressed", "false");
        video.parentElement?.querySelector("[data-eco-stills]")?.classList.remove("is-off");
      });
    };
  });
  // imagens lazy mudam a altura da página: recalcula quando terminam
  window.addEventListener("load", () => ScrollTrigger.refresh());
}
