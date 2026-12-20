/**
 * Fundo em shader, discreto: duas manchas de luz lentas na cor do capítulo sobre o #181825.
 * Carregado sob demanda (import dinâmico), em meia resolução, a no máximo 30 fps,
 * e parado com a aba escondida. Se o WebGL falhar, a página fica com o fundo sólido.
 */
import { Mesh, Program, Renderer, Triangle } from "ogl";

const ACCENTS: Record<string, [number, number, number]> = {
  mauve: [0.796, 0.651, 0.969],
  pink: [0.961, 0.761, 0.906],
  teal: [0.58, 0.886, 0.835],
  blue: [0.537, 0.706, 0.98],
};

const vertex = /* glsl */ `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const fragment = /* glsl */ `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uAccent;
uniform float uScroll;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uTime * 0.04;
  vec2 a = vec2(0.55 * sin(t * 1.3), 0.28 + 0.18 * cos(t) - uScroll * 0.15);
  vec2 b = vec2(-0.6 * cos(t * 0.9), -0.35 + 0.2 * sin(t * 1.1));
  float n = noise(p * 2.2 + t * 2.0);
  float glow = 0.55 * exp(-3.2 * length(p - a) - n * 0.6) + 0.35 * exp(-3.8 * length(p - b));
  vec3 base = vec3(0.094, 0.094, 0.145);
  vec3 col = base + uAccent * glow * 0.16;
  col += (hash(gl_FragCoord.xy + uTime) - 0.5) / 255.0; // dithering, sem faixas
  gl_FragColor = vec4(col, 1.0);
}
`;

export function startShader(): ((accent: string) => void) | null {
  let renderer: Renderer;
  try {
    renderer = new Renderer({ dpr: 0.5, alpha: false, antialias: false, powerPreference: "low-power" });
  } catch {
    return null;
  }
  const gl = renderer.gl;
  if (!gl) return null;

  const canvas = gl.canvas as HTMLCanvasElement;
  canvas.className = "bg-shader";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  const current: [number, number, number] = [...ACCENTS["mauve"]!];
  let target: [number, number, number] = [...ACCENTS["mauve"]!];

  const program = new Program(gl, {
    vertex,
    fragment,
    uniforms: {
      uRes: { value: [1, 1] },
      uTime: { value: 0 },
      uAccent: { value: current },
      uScroll: { value: 0 },
    },
  });
  const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

  const resize = () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    program.uniforms["uRes"]!.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  let last = 0;
  let raf = 0;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (now - last < 33) return; // ~30 fps bastam para um fundo lento
    last = now;
    for (let i = 0; i < 3; i++) current[i]! += (target[i]! - current[i]!) * 0.06;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    program.uniforms["uTime"]!.value = now / 1000;
    program.uniforms["uScroll"]!.value = max > 0 ? window.scrollY / max : 0;
    renderer.render({ scene: mesh });
  };
  raf = requestAnimationFrame(frame);
  requestAnimationFrame(() => canvas.classList.add("is-on"));

  document.addEventListener("visibilitychange", () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) raf = requestAnimationFrame(frame);
  });

  return (accent: string) => {
    target = [...(ACCENTS[accent] ?? ACCENTS["mauve"]!)];
  };
}
