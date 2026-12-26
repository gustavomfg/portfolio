/**
 * Desenhos em 1 bit: um shader calcula o tom, e a matriz de Bayer decide se cada ponto é preto ou papel.
 * Um desenho por projeto. O canvas é pequeno e ampliado com `image-rendering: pixelated`.
 */
export const scenes = ["lume", "limiar", "eco", "aceno"] as const;
export type Scene = (typeof scenes)[number];

const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

const FRAG = `
precision highp float;
uniform vec2 res; uniform float t, from, to, mixv, level, pinch; uniform vec2 ptr;

float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+7.1;a*=.5;}return s;}

float b2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);}
float b4(vec2 a){return b2(.5*a)*.25+b2(a);}
float b8(vec2 a){return b4(.5*a)*.25+b2(a);}

// Lume: uma chama, escura na borda e clara no miolo
float lume(vec2 p){
  float h=clamp((p.y+.88)/1.8,0.,1.);
  p.x+=(noise(vec2(3.,p.y*1.5-t*.7))-.5)*h*h*.75+(noise(vec2(p.x*3.,p.y*3.2-t*1.1))-.5)*h*.3+ptr.x*h*h*.2;
  float w=1.3*pow(h,.5)*pow(1.-h,1.15);
  float d=abs(p.x)/max(w,.001);
  float body=(1.-smoothstep(.9,1.03,d))*step(.001,h)*step(h,.999);
  float core=smoothstep(.95,.0,length(vec2(p.x*2.5,(p.y+.5)*1.5)));
  return body*clamp(1.12-core*1.25-.25*fbm(p*4.-vec2(0.,t)),0.,1.);
}

// Limiar: serras e lua dentro de um disco
float limiar(vec2 p){
  float r=length(p); if(r>.86) return 0.;
  float v=.1+.5*smoothstep(-.1,.86,p.y);
  float moon=length(p-vec2(.3+ptr.x*.05,.36)); 
  v=mix(v+.16*smoothstep(.5,.17,moon)*-1.,0.,1.-smoothstep(.165,.175,moon));
  for(int i=0;i<4;i++){float f=float(i);
    float x=p.x*(1.1+f*.35)+f*5.3+t*.02*(f+1.)+ptr.x*.06*(f+1.);
    float y=.16-f*.24+(fbm(vec2(x*1.7,f*3.))-.5)*(.75-f*.06);
    if(p.y<y) v=.34+f*.2-.28*smoothstep(0.,.5,y-p.y);
  }
  return max(v,smoothstep(.845,.852,r));
}

// Eco: buraco negro, com a luz do disco realmente curvada pela gravidade
float eco(vec2 p){
  float ti=.17+ptr.y*.1, ro=-.32+ptr.x*.12;
  p=mat2(cos(ro),-sin(ro),sin(ro),cos(ro))*p;
  vec3 o=vec3(0.,sin(ti),-cos(ti))*9., f=normalize(-o), r=vec3(1,0,0), u=cross(f,r);
  vec3 d=normalize(f*2.05+r*p.x+u*p.y), q=o; vec3 hv=cross(q,d); float h2=dot(hv,hv);
  float ink=0., tr=1.;
  for(int i=0;i<110;i++){
    float l=length(q); if(l<1.) {ink=1.-(1.-tr)*.8;break;} if(l>14.)break;
    float s=.055*l+.012; d+=-1.5*h2*q/pow(l,5.)*s; vec3 n=q+d*s;
    if(q.y*n.y<0.){
      vec3 c=mix(q,n,q.y/(q.y-n.y)); float R=length(c.xz);
      if(R>1.9&&R<5.){
        float an=atan(c.z,c.x), sp=an+t*1.3/pow(R,1.1);
        float st=.5*noise(vec2(R*7.,2.*cos(sp)+4.))+.5*noise(vec2(R*15.,3.*sin(sp)));
        float e=smoothstep(1.9,2.15,R)*(1.-smoothstep(3.1,5.,R));
        float k=e*(.25+1.15*st)*(.8+.35*cos(an));
        ink+=tr*clamp(k,0.,1.); tr*=1.-clamp(k*1.1,0.,1.);
      }
    }
    q=n;
  }
  return clamp(ink,0.,1.);
}

// Aceno: a mão e os 21 pontos
float seg(vec2 p,vec2 a,vec2 b,float ra,float rb){vec2 g=b-a,k=p-a;float h=clamp(dot(k,g)/dot(g,g),0.,1.);return length(k-g*h)-mix(ra,rb,h);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float D,J;
void finger(vec2 p,vec2 a,vec2 b,vec2 c,vec2 e,float r){
  float d=min(min(seg(p,a,b,r,r*.93),seg(p,b,c,r*.93,r*.87)),seg(p,c,e,r*.87,r*.74)); D=smin(D,d,.07);
  J=min(J,min(min(length(p-a),length(p-b)),min(length(p-c),length(p-e))));
}
float aceno(vec2 p){
  p-=vec2(.04,-.02); float a=-.08+.05*sin(t*.6)+ptr.x*.12; p-=vec2(0,-.8); p=mat2(cos(a),-sin(a),sin(a),cos(a))*p; p+=vec2(0,-.8);
  float g=pinch; D=1e3;J=1e3;
  vec2 w=vec2(.02,-.66);
  D=seg(p,vec2(.03,-1.3),w,.19,.18);
  D=smin(D,seg(p,vec2(-.06,-.42),vec2(-.15,-.08),.2,.13),.12);
  D=smin(D,seg(p,vec2(.1,-.42),vec2(.2,-.12),.2,.12),.12);
  J=min(J,length(p-w));
  finger(p,vec2(-.16,-.52),mix(vec2(-.37,-.33),vec2(-.36,-.32),g),mix(vec2(-.53,-.14),vec2(-.45,-.08),g),mix(vec2(-.66,.03),vec2(-.42,.14),g),.1);
  finger(p,vec2(-.2,.0),mix(vec2(-.25,.31),vec2(-.33,.27),g),mix(vec2(-.28,.51),vec2(-.45,.34),g),mix(vec2(-.3,.68),vec2(-.45,.2),g),.088);
  finger(p,vec2(-.03,.04),vec2(-.03,.4),vec2(-.03,.62),vec2(-.025,.82),.09);
  finger(p,vec2(.13,.01),vec2(.19,.33),vec2(.22,.54),vec2(.25,.71),.086);
  finger(p,vec2(.27,-.07),vec2(.38,.16),vec2(.44,.31),vec2(.49,.45),.074);
  float v=(1.-smoothstep(-.006,.006,D))*mix(1.,.2,smoothstep(0.,-.13,D+p.x*.05));
  v*=smoothstep(-1.12,-.7,p.y);
  v=mix(0.,v,smoothstep(.036,.044,J)); v=mix(1.,v,smoothstep(.02,.028,J));
  return v;
}
float scene(float i,vec2 p){return i<.5?lume(p):i<1.5?limiar(p):i<2.5?eco(p):aceno(p);}

void main(){
  vec2 p=(gl_FragCoord.xy*2.-res)/min(res.x,res.y);
  float v=scene(to,p); if(mixv<1.) v=mix(scene(from,p),v,mixv);
  v=v+level;
  float on=step(b8(gl_FragCoord.xy)+.008,v);
  gl_FragColor=vec4(0.,0.,0.,on);
}`;

const reduced = matchMedia("(prefers-reduced-motion: reduce)");

export interface Drawing {
  show(scene: Scene): void;
  /** 0 = desenho; 1 = tudo preto; -1 = tudo papel */
  setLevel(value: number): void;
  setPinch(value: number): void;
  setPaused(value: boolean): void;
}

/** Devolve null sem WebGL: nesse caso a imagem estática continua no lugar. */
export function draw(canvas: HTMLCanvasElement, initial: Scene): Drawing | null {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("dither:", gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "a");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "a"), 2, gl.FLOAT, false, 0, 0);
  const u = (name: string) => gl.getUniformLocation(program, name);
  const loc = { res: u("res"), t: u("t"), from: u("from"), to: u("to"), mixv: u("mixv"), level: u("level"), pinch: u("pinch"), ptr: u("ptr") };

  let from = scenes.indexOf(initial);
  let to = from;
  let blend = 1;
  let level = 0;
  let pinch = 0;
  let pinchTo = 0;
  let paused = false;
  let visible = false;
  let time = 8;
  let last = 0;
  let frame = 0;
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };

  const paint = () => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(loc.res, canvas.width, canvas.height);
    gl.uniform1f(loc.t, time);
    gl.uniform1f(loc.from, from);
    gl.uniform1f(loc.to, to);
    gl.uniform1f(loc.mixv, blend);
    gl.uniform1f(loc.level, level);
    gl.uniform1f(loc.pinch, pinch);
    gl.uniform2f(loc.ptr, ptr.x, ptr.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const still = () => paused || reduced.matches;
  const settled = () => blend >= 1 && Math.abs(pinchTo - pinch) < 0.002;
  const tick = (now: number) => {
    frame = 0;
    // 30 quadros bastam para o pontilhado, e poupam bateria
    if (now - last >= 32) {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (reduced.matches) {
        blend = 1;
        pinch = pinchTo;
      } else {
        blend = Math.min(1, blend + dt / 0.55);
        pinch += (pinchTo - pinch) * Math.min(1, dt * 11);
        if (!paused) {
          time += dt;
          ptr.x += (ptr.tx - ptr.x) * Math.min(1, dt * 4);
          ptr.y += (ptr.ty - ptr.y) * Math.min(1, dt * 4);
        }
      }
      paint();
      if (still() && settled()) return;
    }
    wake();
  };
  const wake = () => {
    if (!frame && visible) frame = requestAnimationFrame(tick);
  };

  new ResizeObserver(() => {
    const px = innerWidth < 700 ? 2 : 3;
    canvas.width = Math.max(1, Math.round(canvas.clientWidth / px));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight / px));
    paint();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    wake();
  }).observe(canvas);
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    ptr.tx = (e.clientX / innerWidth) * 2 - 1;
    ptr.ty = 1 - (e.clientY / innerHeight) * 2;
  }, { passive: true });
  reduced.addEventListener("change", wake);
  canvas.closest("[data-drawing]")?.classList.add("is-live");

  return {
    show(scene) {
      const next = scenes.indexOf(scene);
      if (next === to) return;
      from = to;
      to = next;
      blend = 0;
      wake();
    },
    setLevel(value) {
      level = value;
      wake();
    },
    setPinch(value) {
      pinchTo = value;
      wake();
    },
    setPaused(value) {
      paused = value;
      wake();
    },
  };
}
