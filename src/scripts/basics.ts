/**
 * Etapa 1: entradas, vídeos que tocam só quando visíveis e o botão de copiar o e-mail.
 * Tudo aqui é melhoria: sem este script, o conteúdo continua completo e navegável.
 */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setupReveals(): void {
  const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  items.forEach((el) => io.observe(el));
}

function setupVideos(): void {
  const videos = document.querySelectorAll<HTMLVideoElement>("video[data-autoplay]");
  if (reduceMotion.matches) return; // fica com os controles: a pessoa escolhe se toca
  // vídeos que a pessoa pausou não voltam a tocar sozinhos
  const pausedByUser = new WeakSet<HTMLVideoElement>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        // um vídeo controlado por uma cena de scroll (data-scene) não toca sozinho
        if (entry.isIntersecting && !pausedByUser.has(video) && !video.dataset["scene"]) {
          video.preload = "auto";
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      }
    },
    { threshold: 0.35 },
  );
  videos.forEach((video) => {
    video.controls = false;
    io.observe(video);
    const toggle = video.parentElement?.querySelector<HTMLButtonElement>("[data-video-toggle]");
    if (!toggle) return;
    toggle.hidden = false;
    toggle.setAttribute("aria-pressed", "false");
    toggle.addEventListener("click", () => {
      const pause = !pausedByUser.has(video);
      if (pause) {
        pausedByUser.add(video);
        video.pause();
      } else {
        pausedByUser.delete(video);
        void video.play().catch(() => undefined);
      }
      toggle.setAttribute("aria-pressed", String(pause));
    });
  });
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function announce(message: string): void {
  const status = document.querySelector<HTMLElement>("[data-copy-status]");
  if (!status) return;
  status.textContent = "";
  requestAnimationFrame(() => (status.textContent = message));
}

function setupCopy(): void {
  if (!navigator.clipboard) return;
  document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", async () => {
      const ok = await copyText(button.dataset["copy"] ?? "");
      announce(ok ? "E-mail copiado." : "Não deu para copiar. O e-mail está no link ao lado.");
      if (ok) {
        const label = button.textContent;
        button.textContent = "E-mail copiado";
        setTimeout(() => (button.textContent = label), 1800);
      }
    });
  });
}

/** Marca no menu a seção que está na tela (aria-current), sem mexer no scroll. */
function setupNavCurrent(): void {
  if (!("IntersectionObserver" in window)) return;
  const links = new Map<Element, HTMLAnchorElement>();
  document.querySelectorAll<HTMLAnchorElement>(".nav__links a[href^='#']").forEach((link) => {
    const target = document.querySelector(link.hash);
    if (target) links.set(target, link);
  });
  const visible = new Set<Element>();
  const update = (): void => {
    // a última seção visível na ordem do documento é a atual
    let current: Element | undefined;
    for (const section of links.keys()) if (visible.has(section)) current = section;
    links.forEach((link, section) => {
      if (section === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      update();
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  links.forEach((_, section) => io.observe(section));
}

/** Na nav, o nome do projeto visível e a posição dele ("Limiar, 2 de 4"). */
function setupNavWhere(): void {
  const where = document.querySelector<HTMLElement>("[data-nav-where]");
  const chapters = [...document.querySelectorAll<HTMLElement>("section.chapter")];
  if (!where || !chapters.length || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const i = chapters.indexOf(entry.target as HTMLElement);
        const name = entry.target.querySelector("h2")?.textContent?.trim() ?? "";
        where.textContent = `${name}, ${i + 1} de ${chapters.length}`;
      }
      where.hidden = !chapters.some((c) => {
        const r = c.getBoundingClientRect();
        return r.top < innerHeight / 2 && r.bottom > innerHeight / 2;
      });
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  chapters.forEach((c) => io.observe(c));
}

setupReveals();
setupNavCurrent();
setupNavWhere();
setupVideos();
setupCopy();
