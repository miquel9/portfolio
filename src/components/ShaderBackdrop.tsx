"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/*
  Fondo de curvas de nivel, como un mapa topográfico (el tema del sitio es medir y ver).
  Un shader dibuja el terreno con ruido fractal; el scroll lo desplaza, lo deforma y
  cambia la densidad de las curvas, y el cursor levanta una colina que las deforma
  y las tiñe de acento. Los colores salen de las variables CSS, así que sigue el tema.
  Si WebGL2 no está disponible avisa para que se use el fondo estático.
*/
const vert = `#version 300 es
in vec2 p;
void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const frag = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uScroll;
uniform vec2 uMouse;
uniform float uPress;
uniform vec3 uBg;
uniform vec3 uInk;
uniform vec3 uAccent;
uniform float uDark;
out vec4 o;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++){ v += a * noise(p); p = p * 2.03 + vec2(17.0, 9.0); a *= 0.5; }
  return v;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes.y;
  float t = uTime * 0.035;
  float s = uScroll;

  // El scroll recorre el terreno y lo vuelve más agitado
  vec2 p = uv * 1.5 + vec2(s * 1.4, s * 4.0);
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t));
  float h = fbm(p + (0.9 + 1.4 * s) * q);

  // El cursor levanta una colina
  vec2 m = uMouse / uRes.y;
  float d = distance(uv, m);
  float hill = exp(-d * d * (14.0 - 6.0 * uPress));
  h += hill * (0.10 + 0.10 * uPress);

  // Curvas de nivel: más densas a medida que se baja por la página
  float lv = h * (9.0 + s * 8.0);
  float w = fwidth(lv);
  float dist = abs(fract(lv + 0.5) - 0.5);
  float line = 1.0 - smoothstep(0.0, w * 1.15, dist);
  float major = step(mod(floor(lv + 0.5), 5.0), 0.5);

  // Franja de acento que sube y baja con la página
  float band = 1.0 - smoothstep(0.0, 0.16, abs(h - (0.34 + 0.34 * s)));

  float inkA = mix(0.12, 0.19, uDark);
  vec3 col = uBg;
  col = mix(col, uAccent, band * mix(0.10, 0.14, uDark));
  col = mix(col, uInk, line * (inkA * 0.55 + inkA * 0.8 * major));
  col = mix(col, uAccent, line * hill * 0.85);
  o = vec4(col, 1.0);
}`;

function cssRgb(variable: string): [number, number, number] {
  const probe = document.createElement("span");
  probe.style.color = `var(${variable})`;
  probe.style.display = "none";
  document.body.appendChild(probe);
  const m = getComputedStyle(probe).color.match(/[\d.]+/g) ?? ["0", "0", "0"];
  probe.remove();
  return [Number(m[0]) / 255, Number(m[1]) / 255, Number(m[2]) / 255];
}

export function ShaderBackdrop({ onFail }: { onFail: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) {
      onFail();
      return;
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, vert);
    const fs = compile(gl.FRAGMENT_SHADER, frag);
    const prog = gl.createProgram()!;
    if (!vs || !fs) {
      onFail();
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      onFail();
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const U = {
      res: u("uRes"), time: u("uTime"), scroll: u("uScroll"), mouse: u("uMouse"),
      press: u("uPress"), bg: u("uBg"), ink: u("uInk"), accent: u("uAccent"), dark: u("uDark"),
    };

    let w = 1;
    let h = 1;
    const scale = Math.min(window.devicePixelRatio || 1, 1) * 0.8;
    const resize = () => {
      w = Math.max(1, Math.round(window.innerWidth * scale));
      h = Math.max(1, Math.round(window.innerHeight * scale));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };

    const setColors = () => {
      gl.uniform3fv(U.bg, cssRgb("--bg"));
      gl.uniform3fv(U.ink, cssRgb("--ink"));
      gl.uniform3fv(U.accent, cssRgb("--accent"));
      const el = document.documentElement;
      const dark = el.dataset.theme === "dark" || (!el.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
      gl.uniform1f(U.dark, dark ? 1 : 0);
    };

    // Estado que cambia sin pasar por React
    const target = { x: 0.7, y: 0.6 };
    const mouse = { x: 0.7, y: 0.6 };
    let press = 0;
    let pressT = 0;
    let scroll = 0;
    let scrollT = 0;
    let raf = 0;
    let last = 0;
    let idle = true;

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX / window.innerWidth;
      target.y = 1 - e.clientY / window.innerHeight;
      idle = false;
    };
    const down = () => (pressT = 1);
    const up = () => (pressT = 0);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      scrollT = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (document.hidden) return;
      if (now - last < 33) return; // unos 30 fotogramas por segundo bastan para un fondo
      last = now;
      mouse.x += (target.x - mouse.x) * 0.08;
      mouse.y += (target.y - mouse.y) * 0.08;
      scroll += (scrollT - scroll) * 0.07;
      press += (pressT - press) * 0.12;
      // Sin cursor, la colina pasea sola
      if (idle) {
        target.x = 0.5 + Math.sin(now * 0.00031) * 0.32;
        target.y = 0.5 + Math.cos(now * 0.00023) * 0.28;
      }
      gl.uniform2f(U.res, w, h);
      gl.uniform1f(U.time, now * 0.001);
      gl.uniform1f(U.scroll, scroll);
      gl.uniform2f(U.mouse, mouse.x * w, mouse.y * h);
      gl.uniform1f(U.press, press);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    resize();
    setColors();
    onScroll();
    scroll = scrollT;

    const mo = new MutationObserver(setColors);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", setColors);
    window.addEventListener("resize", resize);

    if (reduce) {
      // Una sola imagen, sin animación
      gl.uniform2f(U.res, w, h);
      gl.uniform1f(U.time, 0);
      gl.uniform1f(U.scroll, 0.15);
      gl.uniform2f(U.mouse, 0.7 * w, 0.6 * h);
      gl.uniform1f(U.press, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", down);
      window.addEventListener("pointerup", up);
      window.addEventListener("scroll", onScroll, { passive: true });
      raf = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      mq.removeEventListener("change", setColors);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("scroll", onScroll);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [onFail, reduce]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
