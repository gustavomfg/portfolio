/**
 * Launcher (tecla /, Ctrl+K ou ⌘K): ir para os projetos, abrir GitHub e LinkedIn, copiar o e-mail, baixar o currículo.
 * <dialog> nativo: foco preso, Esc fecha e devolve o foco a quem abriu.
 */
import { announce, copyText } from "./basics";

type Go = (hash: string) => void;

/** Foco num campo de texto: ali o "/" é para digitar, não para abrir o launcher. */
function isTyping(target: EventTarget | null): boolean {
  const el = target instanceof Element ? target : document.activeElement;
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || el.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])") !== null;
}

export function setupLauncher(go: Go): void {
  const dialog = document.querySelector<HTMLDialogElement>("[data-launcher]");
  const input = dialog?.querySelector<HTMLInputElement>("[data-launcher-input]");
  const list = dialog?.querySelector<HTMLElement>("[data-launcher-list]");
  const indicator = dialog?.querySelector<HTMLElement>("[data-launcher-indicator]");
  const empty = dialog?.querySelector<HTMLElement>("[data-launcher-empty]");
  if (!dialog || !input || !list || !indicator || !empty) return;

  const items = [...list.querySelectorAll<HTMLElement>(".launcher__item")];
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  let visible = items;
  let index = 0;

  document.querySelectorAll<HTMLElement>("[data-launcher-title]").forEach((el) => (el.title = `Abrir atalhos (tecla / ou ${isMac ? "⌘K" : "Ctrl+K"})`));
  document.querySelectorAll<HTMLButtonElement>("[data-launcher-open]").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", open);
  });

  function select(i: number): void {
    if (visible.length === 0) {
      indicator!.style.opacity = "0";
      input!.removeAttribute("aria-activedescendant");
      return;
    }
    index = (i + visible.length) % visible.length;
    const item = visible[index]!;
    items.forEach((el) => el.setAttribute("aria-selected", String(el === item)));
    indicator!.style.opacity = "1";
    indicator!.style.setProperty("--y", `${item.offsetTop}px`);
    indicator!.style.setProperty("--h", `${item.offsetHeight}px`);
    input!.setAttribute("aria-activedescendant", item.id);
    item.scrollIntoView({ block: "nearest" });
  }

  function filter(): void {
    const terms = input!.value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").split(/\s+/).filter(Boolean);
    visible = items.filter((item) => {
      const hay = (item.dataset["keywords"] ?? "").normalize("NFD").replace(/\p{Diacritic}/gu, "");
      const match = terms.every((t) => hay.includes(t));
      item.hidden = !match;
      return match;
    });
    empty!.hidden = visible.length > 0;
    // um título de grupo só aparece se sobrou algum item dele
    list!.querySelectorAll<HTMLElement>("[data-launcher-heading]").forEach((heading) => {
      heading.hidden = !visible.some((item) => item.dataset["group"] === heading.dataset["launcherHeading"]);
    });
    select(0);
  }

  function open(): void {
    if (dialog!.open) return;
    input!.value = "";
    dialog!.showModal();
    filter();
    requestAnimationFrame(() => dialog!.classList.add("is-open"));
    input!.focus();
  }

  function close(): void {
    if (!dialog!.open) return;
    dialog!.classList.remove("is-open");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => dialog!.close(), reduce ? 0 : 180);
  }

  async function run(item: HTMLElement | undefined): Promise<void> {
    if (!item) return;
    const value = item.dataset["value"] ?? "";
    switch (item.dataset["action"]) {
      case "go":
        close();
        go(value);
        break;
      case "copy": {
        const ok = await copyText(value);
        announce(ok ? "E-mail copiado." : `Não deu para copiar. O e-mail é ${value}.`);
        const hint = item.querySelector(".launcher__hint");
        if (hint) hint.textContent = ok ? "Copiado ✓" : value;
        window.setTimeout(close, ok ? 600 : 0);
        break;
      }
      case "open":
        close();
        window.open(value, "_blank", "noopener");
        break;
      case "download": {
        // como o link do hero: baixa o PDF sem sair do portfólio
        close();
        const link = Object.assign(document.createElement("a"), { href: value, download: "" });
        document.body.append(link);
        link.click();
        link.remove();
        break;
      }
    }
  }

  window.addEventListener("keydown", (event) => {
    // só Ctrl+K / ⌘K puros: com Shift ou Alt o atalho continua sendo do navegador
    if ((event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey && event.key.toLowerCase() === "k") {
      event.preventDefault();
      dialog.open ? close() : open();
      return;
    }
    // "/" sozinho também abre, como em muitos sites; nunca enquanto a pessoa digita em algum campo
    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !dialog.open && !isTyping(event.target)) {
      event.preventDefault();
      open();
    }
  });

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close(); // clique no fundo
  });

  input.addEventListener("input", filter);
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") select(index + 1);
    else if (event.key === "ArrowUp") select(index - 1);
    else if (event.key === "Home" && event.ctrlKey) select(0);
    else if (event.key === "End" && event.ctrlKey) select(visible.length - 1);
    else if (event.key === "Enter") void run(visible[index]);
    else return;
    event.preventDefault();
  });

  items.forEach((item) => {
    item.addEventListener("pointermove", () => {
      const i = visible.indexOf(item);
      if (i !== index) select(i);
    });
    item.addEventListener("click", () => void run(item));
  });
}
