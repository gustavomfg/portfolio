/**
 * Tela de abertura: o "Olá" em pontilhado, com volume, e a câmera atravessa o "O" até a home, no ritmo do scroll.
 * As letras são peças extrudadas: um campo de distância dá o contorno, e cada raio acha a face, a lateral ou a
 * parede do túnel. A luz vem de cima, à esquerda, e um feixe varre as letras de tempos em tempos. O ponto de fuga
 * segue o mouse (ou passeia sozinho). Mesmo pixel e mesma matriz (Bayer 8x8) dos desenhos da home.
 * A home fica parada (sticky) por baixo; o scroll é o nativo.
 */
const QUAD = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
/** Comprimento do túnel, na mesma unidade da distância da câmera até a letra. */
const FAR = 1.26;
const DUST = 18;
const DIVE = `
precision highp float;
uniform vec2 res, size, eye, mid, ptr; uniform vec4 box; uniform sampler2D map;
uniform float p, dev, need, range, bevel, beam, beat; uniform vec3 dust[${DUST}];

float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);}
float b4(vec2 a){return b2(.5*a)*.25+b2(a);}
float b8(vec2 a){return b4(.5*a)*.25+b2(a);}
float hash(vec3 q){q=fract(q*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec3 q){vec3 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);
  vec4 a=vec4(hash(i),hash(i+vec3(1,0,0)),hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)));
  vec4 b=vec4(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)));
  a=mix(a,b,f.z);return mix(mix(a.x,a.y,f.x),mix(a.z,a.w,f.x),f.y);}

// distância até o contorno, em pixels do desenho: negativa dentro da tinta. 16 bits, interpolada à mão
float at(vec2 i){vec2 v=texture2D(map,(i+.5)/size).rg;return (v.r*65280.+v.g*255.)/65535.*2.-1.;}
float dist(vec2 q){
  vec2 u=(q-box.xy)/box.zw*size-.5, c=clamp(u,vec2(0.),size-1.001), i=floor(c), f=c-i;
  float v=mix(mix(at(i),at(i+vec2(1,0)),f.x),mix(at(i+vec2(0,1)),at(i+vec2(1,1)),f.x),f.y);
  return v*range+length(u-c)*box.z/size.x;
}
vec2 normal(vec2 q){
  vec2 e=vec2(2.*box.z/size.x,0.);
  return normalize(vec2(dist(q+e.xy)-dist(q-e.xy),dist(q+e.yx)-dist(q-e.yx))+1e-5);
}
bool inside(vec2 q){return texture2D(map,(q-box.xy)/box.zw).b>.5;}

// o feixe: uma faixa inclinada que atravessa a palavra, com miolo forte e borda macia
float ray(vec2 s){
  float c=(dot(s-box.xy-box.zw*.5,vec2(.91,.41))/box.z-beam)*box.z/bevel;
  return .72*exp(-c*c*1.1)+.28*exp(-c*c*.2);
}

void main(){
  vec2 q=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);
  float b=b8(gl_FragCoord.xy)+.008;
  float cam=(1.+${FAR}-1./need)*(1.-pow(1.-p,1.45)), near=1.-cam;
  vec2 light=normalize(vec2(-.6,-.8)+ptr*vec2(.5,.35));
  // ponto de fuga: longe, embaixo à direita, para a extrusão aparecer inteira; no mergulho ele vai para o vão do O.
  // o mouse (ou o passeio automático) desloca esse ponto
  vec2 lean=(vec2(1.35,1.)+ptr*vec2(1.15,.85))*box.z*(1.-smoothstep(0.,.18,p));
  vec2 dir=q-mix(eye,mid,smoothstep(0.,.5,p))-lean, from=eye+lean*near;
  float D=max(near,.004); vec2 s=from+dir*D; float d=dist(s);
  bool hole=near<=.004||inside(s);
  float tone=0., air=1.-smoothstep(.06,.24,p);

  if(near>.004&&d<0.){
    // face: preto cheio. Só um fio de luz, logo para dentro da quina iluminada, e o feixe quando passa
    float edge=-d/near, hit=ray(s);
    tone=1.-.6*hit;
    if(edge<4.){
      float lit=max(dot(normal(s),light),0.);
      float line=smoothstep(.8,1.1,edge)*(1.-smoothstep(2.3,2.6,edge));
      tone=min(tone,1.-line*clamp(smoothstep(.15,.75,lit)*.9+lit*hit*1.6,0.,1.));
    }
  }else{
    float len=hole?mix(.032,${FAR},smoothstep(.1,.32,p)):mix(.032,.1,smoothstep(.05,.25,p)), end=near+len, pace=length(dir)+.001;
    bool hit=false;
    for(int i=0;i<40;i++){
      if(d<.04){hit=true;break;}
      if(d>pace*(end-D))break; // longe demais para tocar em alguma coisa
      D+=max(d,.03)/pace; if(D>end)break;
      s=from+dir*D; d=dist(s);
    }
    if(hit){
      vec2 n=normal(s); float z=clamp((D-near)/len,0.,1.), lit=dot(n,light);
      // lateral: na sombra, mais fechada no fundo; a luz só alcança o que olha para cima
      float side=clamp(.44-.24*lit+.2*z,.16,.7);
      side-=.42*ray(s);
      if(hole){
        // túnel: preto na boca, e a claridade da saída escorre pela parede em veios
        vec2 a=normalize(s-eye);
        float grain=noise(vec3(a*7.,(D-near)*2.2))*.65+noise(vec3(a*17.,(D-near)*3.5))*.35;
        float glow=smoothstep(.12,1.,z+.16*lit);
        tone=mix(side,1.12-1.02*glow+(grain-.5)*.95*glow*(1.-.6*glow),smoothstep(.05,.18,p));
      }else tone=side;
    }else if(hole&&(smoothstep(.3,.72,p)>b||p>.999)){gl_FragColor=vec4(0.);return;}
    else{
      // atrás de tudo: a sombra macia das letras, os cantos mais fechados e a poeira
      vec2 back=from+dir*end;
      float gap=dist(back+light*bevel*1.5-ptr*bevel*2.)/bevel;
      float shade=1.-smoothstep(-1.2,3.4,gap); shade*=shade;
      float corner=smoothstep(.95,1.45,length((q-mid)/mid));
      float paper=.58*shade+.13*corner;
      tone=paper*air;
      if(air>.5)for(int i=0;i<${DUST};i++){vec2 e=q-dust[i].xy;if(dot(e,e)<dust[i].z)tone=1.;}
    }
    // grão de filme: só nos tons médios, nunca no preto nem no papel limpo
    if(tone>.03&&tone<.93)tone+=(hash(vec3(q,beat))-.5)*.045*air;
  }
  // quase preto é preto: nada de pontinho branco solto onde a luz começa
  if(tone>.94)tone=1.;
  gl_FragColor=vec4(vec3(1.-step(b,tone*dev)),1.);
}`;

const FONT = '"Archivo Variable", Arial, sans-serif';

const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

/**
 * Quantos pixels do desenho cobrem a medida e fecham em 1/64 de px do CSS, a menor unidade do navegador.
 * Sem isso, em telas de densidade quebrada (2,625x), a ampliação sai da grade.
 */
function whole(cells: number, px: number): number {
  const least = Math.ceil(cells);
  for (let n = least; n < least + 64; n++) {
    const units = n * px * 64;
    if (Math.abs(units - Math.round(units)) < 1e-6) return n;
  }
  return least;
}

/** Distância de cada ponto até o contorno (Felzenszwalb), com a borda suavizada contando como fração de pixel. */
function distances(ink: Float32Array, W: number, H: number): Float32Array {
  const FAR_AWAY = 1e10;
  const n = Math.max(W, H);
  const f = new Float64Array(n);
  const z = new Float64Array(n + 1);
  const v = new Uint16Array(n);
  const line = (grid: Float64Array, start: number, step: number, length: number) => {
    const g = (i: number) => f[i] ?? 0;
    v[0] = 0;
    z[0] = -FAR_AWAY;
    z[1] = FAR_AWAY;
    f[0] = grid[start] ?? 0;
    for (let q = 1, k = 0; q < length; q++) {
      f[q] = grid[start + q * step] ?? 0;
      let cross = 0;
      do {
        const r = v[k] ?? 0;
        cross = (g(q) - g(r) + q * q - r * r) / (q - r) / 2;
      } while (cross <= (z[k] ?? 0) && --k > -1);
      k++;
      v[k] = q;
      z[k] = cross;
      z[k + 1] = FAR_AWAY;
    }
    for (let q = 0, k = 0; q < length; q++) {
      while ((z[k + 1] ?? 0) < q) k++;
      const r = v[k] ?? 0;
      grid[start + q * step] = g(r) + (q - r) * (q - r);
    }
  };
  const outer = new Float64Array(W * H);
  const inner = new Float64Array(W * H);
  for (let i = 0; i < ink.length; i++) {
    const a = ink[i] ?? 0;
    const d = 0.5 - a;
    outer[i] = a >= 1 ? 0 : a <= 0 ? FAR_AWAY : Math.max(0, d) ** 2;
    inner[i] = a >= 1 ? FAR_AWAY : a <= 0 ? 0 : Math.max(0, -d) ** 2;
  }
  for (const grid of [outer, inner]) {
    for (let x = 0; x < W; x++) line(grid, x, W, H);
    for (let y = 0; y < H; y++) line(grid, y * W, 1, W);
  }
  const raw = new Float32Array(W * H);
  for (let i = 0; i < raw.length; i++) raw[i] = Math.sqrt(outer[i] ?? 0) - Math.sqrt(inner[i] ?? 0);
  // média 3x3: tira o serrilhado que o zoom ampliaria
  const field = raw.slice();
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      let sum = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) sum += raw[(y + dy) * W + x + dx] ?? 0;
      field[y * W + x] = sum / 9;
    }
  }
  return field;
}

export async function open(): Promise<void> {
  const root = document.documentElement;
  const cover = document.querySelector<HTMLElement>(".opening");
  const canvas = cover?.querySelector("canvas");
  const skip = cover?.querySelector<HTMLButtonElement>(".opening-skip");
  const track = document.querySelector<HTMLElement>(".opening-track");
  const stage = document.querySelector<HTMLElement>(".opening-stage");
  const hero = stage?.querySelector<HTMLElement>(".hero");
  const gl = canvas?.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  const close = () => {
    delete root.dataset["abertura"];
    delete root.dataset["aberturaPronta"];
  };
  if (!cover || !canvas || !skip || !track || !stage || !hero || !gl) return close();
  await Promise.all([document.fonts.load(`600 100px ${FONT}`, "Olá"), document.fonts.ready]);

  const link = (vertex: string, fragment: string) => {
    const made = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type);
      if (!shader) throw new Error("shader");
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "shader");
      gl.attachShader(made, shader);
    }
    gl.linkProgram(made);
    if (!gl.getProgramParameter(made, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(made) ?? "programa");
    const found = new Map<string, WebGLUniformLocation | null>();
    const at = (name: string) => {
      if (!found.has(name)) found.set(name, gl.getUniformLocation(made, name));
      return found.get(name) ?? null;
    };
    return { made, at };
  };
  const scene = link(QUAD, DIVE);
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corners = gl.getAttribLocation(scene.made, "a");
  gl.enableVertexAttribArray(corners);
  gl.vertexAttribPointer(corners, 2, gl.FLOAT, false, 0, 0);
  const texture = gl.createTexture();

  // medidas, em pixels do canvas pequeno
  let cols = 1;
  let rows = 1;
  let view = innerHeight;
  let run = 1;
  let need = 10;
  let rowSize = 1;

  /** O relevo do "Olá", calculado uma vez: a forma é a mesma em qualquer tamanho. Medidas em relação ao corpo da letra. */
  const sculpt = () => {
    const size = 400;
    const pad = size * 0.22;
    const sheet = document.createElement("canvas");
    const pen = sheet.getContext("2d", { willReadFrequently: true });
    if (!pen) return null;
    pen.font = `600 ${size}px ${FONT}`;
    const advance = [..."Olá"].map((c) => pen.measureText(c).width - size * 0.035);
    const wide = advance.reduce((a, b) => a + b, 0) + pad * 2;
    const tall = size * 0.86 + pad * 2;
    const base = pad + size * 0.82;
    const zoom = 768 / wide;
    const W = (sheet.width = 768);
    const H = (sheet.height = Math.ceil(tall * zoom));
    pen.scale(zoom, zoom);
    pen.font = `600 ${size}px ${FONT}`;
    let x = pad;
    [..."Olá"].forEach((c, i) => {
      pen.fillText(c, x, base);
      x += advance[i] ?? 0;
    });
    const pixels = pen.getImageData(0, 0, W, H).data;
    const ink = new Float32Array(W * H);
    for (let i = 0; i < ink.length; i++) ink[i] = (pixels[i * 4 + 3] ?? 0) / 255;

    // campo de distância em 16 bits (R e G); B marca o vão do O, com folga para dentro da tinta
    const reach = size * 0.35 * zoom;
    const field = distances(ink, W, H);
    const out = new Uint8Array(W * H * 4);
    for (let i = 0; i < field.length; i++) {
      const v = Math.round((Math.min(1, Math.max(-1, (field[i] ?? 0) / reach)) * 0.5 + 0.5) * 65535);
      out[i * 4] = v >> 8;
      out[i * 4 + 1] = v & 255;
      out[i * 4 + 3] = 255;
    }
    const ox = Math.round((pad + ((advance[0] ?? 0) + size * 0.035) / 2) * zoom);
    const oy = Math.round((base - size * 0.345) * zoom);
    const solid = (cx: number, cy: number) => (ink[cy * W + cx] ?? 1) > 0.5;
    const slack = 5;
    let top = oy;
    let bottom = oy;
    let half = 0;
    while (top > 0 && !solid(ox, top - 1)) top--;
    while (bottom < H - 1 && !solid(ox, bottom + 1)) bottom++;
    for (let y = top; y <= bottom; y++) {
      let left = ox;
      let right = ox;
      while (left > 0 && !solid(left - 1, y)) left--;
      while (right < W - 1 && !solid(right + 1, y)) right++;
      half = Math.max(half, (right - left) / 2);
      for (let dy = -slack; dy <= slack; dy++) {
        for (let cx = left - slack; cx <= right + slack; cx++) out[((y + dy) * W + cx) * 4 + 2] = 255;
      }
    }
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, out);
    for (const [key, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST]] as const) {
      gl.texParameteri(gl.TEXTURE_2D, key, value);
    }
    const em = zoom * size;
    return {
      W, H, half: half / em, wide: wide / size, tall: tall / size, texel: 1 / em,
      eyeX: (ox + 0.5) / em, eyeY: (top + bottom + 1) / 2 / em, deep: (bottom - top) / 2 / em,
    };
  };
  const shape = sculpt();
  if (!shape) return close();

  const layout = () => {
    const small = innerWidth < 900;
    // o pixel dos desenhos da home (3px, ou 2px no celular), arredondado para caber exato nos pixels da tela
    const ratio = devicePixelRatio || 1;
    const px = Math.max(1, Math.round((innerWidth < 700 ? 2 : 3) * ratio)) / ratio;
    view = innerHeight;
    rowSize = px;
    // sobra embaixo para a barra do navegador que some no celular
    cols = whole(innerWidth / px, px);
    rows = whole((view + (small ? 120 : 0)) / px, px);
    canvas.width = cols;
    canvas.height = rows;
    canvas.style.width = `${cols * px}px`;
    canvas.style.height = `${rows * px}px`;
    run = Math.max(1, Math.floor(track.offsetHeight - stage.offsetHeight));

    const size = Math.min(innerWidth * (small ? 0.52 : 0.41), view * 0.66);
    const wide = shape.wide * size;
    const tall = shape.tall * size;
    const left = (innerWidth - wide) / 2;
    const above = (view - tall) / 2 - size * 0.03;
    const unit = size / px;
    // quanto o vão precisa crescer para a tela inteira caber dentro dele
    need = 1.12 * Math.hypot(innerWidth / px / 2 / (shape.half * unit), (rows - view / px / 2) / (shape.deep * unit));
    gl.useProgram(scene.made);
    gl.uniform2f(scene.at("res"), cols, rows);
    gl.uniform2f(scene.at("size"), shape.W, shape.H);
    gl.uniform4f(scene.at("box"), left / px, above / px, shape.W * shape.texel * unit, shape.H * shape.texel * unit);
    gl.uniform2f(scene.at("eye"), left / px + shape.eyeX * unit, above / px + shape.eyeY * unit);
    gl.uniform2f(scene.at("mid"), innerWidth / px / 2, view / px / 2);
    gl.uniform1f(scene.at("need"), need);
    gl.uniform1f(scene.at("range"), 0.35 * unit);
    gl.uniform1f(scene.at("bevel"), 0.06 * unit);
  };

  // poeira: cada grão tem lugar, distância e ritmo próprios
  const random = (i: number, k: number) => {
    const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const motes = new Float32Array(DUST * 3);
  const drift = () => {
    const amount = innerWidth < 700 ? 10 : DUST;
    for (let i = 0; i < DUST; i++) {
      const depth = 0.5 + random(i, 1) * 1.2;
      const wrap = (v: number) => v - Math.floor(v);
      const x = wrap(random(i, 2) + clock * 0.006 * (random(i, 3) - 0.3) + Math.sin(clock * 0.21 + i) * 0.012) - 0.5;
      const y = wrap(random(i, 4) - clock * 0.007 * (0.4 + random(i, 5)) + Math.sin(clock * 0.17 + i * 2) * 0.01) - 0.5;
      // na aproximação, os grãos mais perto passam mais depressa
      const spread = 1.1 + (shown * 3) / depth;
      const glow = Math.sin(clock * (0.35 + random(i, 6) * 0.4) + i * 1.7);
      motes[i * 3] = Math.floor(cols * (0.5 + x * spread) - ((mouse.x - 0.5) * 14) / depth) + 0.5;
      motes[i * 3 + 1] = Math.floor((view / rowSize) * (0.5 + y * spread) - ((mouse.y - 0.5) * 14) / depth) + 0.5;
      motes[i * 3 + 2] = i >= amount || glow < -0.35 ? 0 : random(i, 7) > 0.72 ? 1.5 : 0.5;
    }
  };

  // estado
  const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, moved: -1e9 };
  let clock = 0;
  let painted = 0;
  let shown = 0;
  let born = 0;
  let last = 0;
  let frame = 0;
  let leaving = false;
  const goal = () => Math.min(1, Math.max(0, scrollY / run));

  const paint = () => {
    gl.viewport(0, 0, cols, rows);
    gl.uniform1f(scene.at("p"), shown);
    gl.uniform1f(scene.at("dev"), smooth(0, 1, (performance.now() - born) / 1100));
    gl.uniform2f(scene.at("ptr"), mouse.x - 0.5, mouse.y - 0.5);
    // o feixe passa em 2,6 s, a cada 7 s; o primeiro, logo depois de a palavra aparecer
    const sweep = ((clock + 5.6) % 7) / 2.6;
    gl.uniform1f(scene.at("beam"), sweep < 1 ? -0.95 + 1.9 * (sweep + sweep * sweep * (3 - 2 * sweep)) / 2 : 9);
    gl.uniform1f(scene.at("beat"), Math.floor(clock * 8) % 64);
    drift();
    gl.uniform3fv(scene.at("dust[0]"), motes);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const tick = (now: number) => {
    frame = 0;
    // com a página ocupada, o horário do quadro pode vir antes do pedido: nunca andar para trás
    const dt = Math.min(Math.max(0, now - last) / 1000, 0.1);
    last = now;
    const target = goal();
    // a roda do mouse anda em degraus; aqui eles viram um movimento contínuo
    if (!leaving) shown += (target - shown) * (1 - Math.exp(-dt * (scrollY > run ? 18 : 9)));
    if (Math.abs(target - shown) < 0.0004) shown = target;
    clock += dt;
    // sem mouse há 4 s, ou no celular, o ponto de vista passeia sozinho
    if (now - mouse.moved > 4000) {
      mouse.tx = 0.5 + 0.36 * Math.sin(clock * 0.42);
      mouse.ty = 0.5 + 0.3 * Math.sin(clock * 0.31 + 0.9);
    }
    const ease = 1 - Math.exp(-dt * 2.4);
    mouse.x += (mouse.tx - mouse.x) * ease;
    mouse.y += (mouse.ty - mouse.y) * ease;

    const done = shown >= 1 && target >= 1;
    cover.classList.toggle("is-done", done);
    cover.classList.toggle("is-moving", shown > 0.02);
    cover.classList.toggle("is-near", shown > 0.62);
    cover.classList.toggle("is-home", shown > 0.88);
    // a home também se aproxima, vista pela saída do túnel
    hero.style.transformOrigin = `50% ${view / 2}px`;
    hero.style.transform = done ? "" : `scale(${0.7 + 0.3 * smooth(0.25, 1, shown)})`;
    if (done) return;
    // em repouso, 30 quadros bastam; durante a rolagem, todos
    if (shown !== target || now - painted >= 32) {
      painted = now;
      paint();
    }
    wake();
  };
  const wake = () => {
    if (!frame) {
      if (performance.now() - last > 100) last = performance.now() - 16;
      frame = requestAnimationFrame(tick);
    }
  };

  const leave = (focus: boolean) => {
    if (leaving || shown >= 1) return;
    leaving = true;
    hero.style.transform = "";
    cover.classList.add("is-leaving");
    scrollTo({ top: run, behavior: "instant" });
    if (focus) hero.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    setTimeout(() => {
      leaving = false;
      shown = goal();
      cover.classList.remove("is-leaving");
      cover.classList.toggle("is-done", shown >= 1);
      wake();
    }, 360);
  };
  skip.addEventListener("click", (event) => leave(event.detail === 0));
  addEventListener("keydown", (event) => {
    if (event.key === "Escape") leave(false);
  });
  // quem navega por teclado não pode focar um link escondido pela abertura
  // (no quadro seguinte: o navegador ainda rola até o link depois do focusin)
  stage.addEventListener("focusin", () => requestAnimationFrame(() => leave(false)));

  const point = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    mouse.moved = performance.now();
    mouse.tx = event.clientX / innerWidth;
    mouse.ty = event.clientY / view;
    if (shown < 1) wake();
  };
  addEventListener("pointermove", point, { passive: true });
  addEventListener("scroll", wake, { passive: true });
  let seenWidth = innerWidth;
  let seenHeight = innerHeight;
  let seenRatio = devicePixelRatio;
  addEventListener("resize", () => {
    // no celular a barra do navegador muda a altura durante o scroll: isso não é motivo para redesenhar
    if (devicePixelRatio === seenRatio && innerWidth === seenWidth && Math.abs(innerHeight - seenHeight) < 130) return;
    seenWidth = innerWidth;
    seenHeight = innerHeight;
    seenRatio = devicePixelRatio;
    layout();
    wake();
  });
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (event) => {
    if (!event.matches) return;
    const past = Math.max(0, scrollY - run);
    hero.style.transform = "";
    close();
    scrollTo({ top: past, behavior: "instant" });
  });

  // na próxima carga a abertura não existe mais: guarda a posição já descontando a rolagem dela
  if (root.dataset["abertura"] === "primeira") {
    history.scrollRestoration = "manual";
    addEventListener("pagehide", () => {
      try {
        sessionStorage.setItem("abertura-volta", String(Math.max(0, Math.round(scrollY - run))));
      } catch {
        // sem armazenamento, a página só recomeça do topo
      }
    });
  }

  layout();
  shown = goal();
  born = performance.now();
  root.dataset["aberturaPronta"] = "1";
  paint();
  wake();
}
