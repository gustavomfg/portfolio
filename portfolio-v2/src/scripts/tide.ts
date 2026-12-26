/**
 * Transição entre seções: a próxima cor sobe em pixels, conforme o scroll, e recua na volta.
 * Cada `.dissolve` ganha um canvas fixo, acima da seção que sai e abaixo da que entra; por isso o título
 * novo sempre aparece sobre a área já preenchida. A altura da faixa na página não muda, e o scroll é o nativo.
 * Sem JS ou com movimento reduzido, fica a faixa pontilhada parada do CSS.
 */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);
const BLACK = 0xff000000;
const WHITE = 0xffffffff;

export interface Tides {
  setPaused(value: boolean): void;
}

export function tides(): Tides {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const all = [...document.querySelectorAll<HTMLElement>(".dissolve")].flatMap((band) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return [];
    band.append(canvas);
    return [{ band, canvas, ctx, color: band.classList.contains("up") ? WHITE : BLACK, image: null as ImageData | null, on: false }];
  });
  let paused = false;
  let time = 0;
  let last = 0;
  let frame = 0;
  let dirty = true;

  const paint = (tide: (typeof all)[number], top: number, bandHeight: number) => {
    const small = innerWidth < 900;
    const px = small ? 3 : 4; // o mesmo pixel da faixa em CSS
    const cols = Math.ceil(innerWidth / px);
    const rows = Math.ceil(innerHeight / px);
    const { canvas, ctx } = tide;
    if (!tide.image || canvas.width !== cols || canvas.height !== rows) {
      canvas.width = cols;
      canvas.height = rows;
      canvas.style.width = `${cols * px}px`;
      canvas.style.height = `${rows * px}px`;
      tide.image = ctx.createImageData(cols, rows);
    }
    const data = new Uint32Array(tide.image.data.buffer);
    data.fill(0);

    const wide = small ? 18 : 27;
    const narrow = small ? 9 : 14;
    const stretch = small ? 0.5 : 1; // no celular a onda precisa caber na largura
    const sway = wide + narrow;
    const fade = bandHeight - sway * 2; // altura do pontilhado
    const risen = innerHeight - top;
    const progress = Math.min(1, Math.max(0, risen / (innerHeight * 0.85)));
    // sobe mais rápido que a página, mas nunca fica atrás da borda real da próxima seção
    const front = Math.max(
      (innerHeight + fade + sway * 2) * Math.pow(progress, 1.4) - sway,
      risen - bandHeight + fade + sway + Math.min(24, risen * 0.2),
    );
    for (let x = 0; x < cols; x++) {
      const at = x * px;
      const edge = front + wide * Math.sin(at / (150 * stretch) + time * 0.65) + narrow * Math.sin(at / (57 * stretch) - time * 0.45);
      const start = Math.max(0, Math.floor((innerHeight - edge) / px));
      const solid = Math.max(start, Math.ceil((innerHeight - edge + fade) / px));
      for (let y = start; y < rows; y++) {
        if (y >= solid || (edge - innerHeight + (y + 0.5) * px) / fade > (BAYER[(y & 3) * 4 + (x & 3)] ?? 1)) data[y * cols + x] = tide.color;
      }
    }
    ctx.putImageData(tide.image, 0, 0);
  };

  const tick = (now: number) => {
    frame = 0;
    const live = !reduced.matches;
    const step = now - last >= 32;
    if (live && !paused && step) time += Math.min((now - last) / 1000, 0.1);
    if (step) last = now;
    let any = false;
    for (const tide of all) {
      const box = tide.band.getBoundingClientRect();
      const on = live && box.top < innerHeight && box.bottom > 0;
      if (on !== tide.on) {
        tide.on = on;
        tide.canvas.style.visibility = on ? "visible" : "hidden";
      }
      if (on && (dirty || (step && !paused))) paint(tide, box.top, box.height);
      any ||= on;
    }
    dirty = false;
    if (any && !paused) wake();
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };
  const refresh = () => {
    dirty = true;
    wake();
  };
  const mode = () => {
    document.documentElement.classList.toggle("tides", !reduced.matches);
    refresh();
  };

  // ordem de empilhamento: cada parte da página fica acima da anterior
  document.querySelectorAll<HTMLElement>(".hero, .dissolve, #projetos > section, .about, .contact").forEach((part, i) => {
    part.style.setProperty("--layer", String(i + 1));
  });
  addEventListener("scroll", refresh, { passive: true });
  addEventListener("resize", refresh);
  reduced.addEventListener("change", mode);
  mode();
  return {
    setPaused(value) {
      paused = value;
      refresh();
    },
  };
}
