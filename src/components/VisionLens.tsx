"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

/*
  Foto real de una medición del proyecto Medidor. La lupa muestra la versión
  con lo que detecta la app (tarjeta de referencia y objeto medido).
  Sigue al cursor; sin cursor, recorre sola la tarjeta y el objeto.
*/

// La foto es de 601 x 800; se enseña la franja y 215 a 735 donde están ambos objetos.
const W = 601;
const Y0 = 150;
const H = 450;
const card = { x0: 62, x1: 318, y0: 335, y1: 497 };
const obj = { x0: 359, x1: 488, y0: 250, y1: 338 };
const hit = (b: typeof card, px: number, py: number) => px >= b.x0 && px <= b.x1 && py >= b.y0 && py <= b.y1;

export function VisionLens() {
  const box = useRef<HTMLDivElement>(null);
  const cardTag = useRef<HTMLDivElement>(null);
  const objTag = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const size = useRef({ w: 1, h: 1 });
  const live = useRef(-1e9);
  const visible = useRef(true);
  const last = useRef("");

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rad = useMotionValue(90);
  const sx = useSpring(x, { stiffness: 140, damping: 20, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 140, damping: 20, mass: 0.5 });
  const clip = useMotionTemplate`circle(${rad}px at ${sx}px ${sy}px)`;
  const ringX = useTransform([sx, rad], ([a, r]: number[]) => a - r);
  const ringY = useTransform([sy, rad], ([a, r]: number[]) => a - r);
  const ringSize = useTransform(rad, (r) => r * 2);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      size.current = { w: r.width, h: r.height };
      rad.set(Math.max(72, r.width * 0.27));
      x.jump(r.width * 0.7);
      y.jump(r.height * 0.18);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting));
    io.observe(el);
    const move = (e: PointerEvent) => {
      if (reduce) return;
      const r = el.getBoundingClientRect();
      x.set(e.clientX - r.left);
      y.set(e.clientY - r.top);
      live.current = performance.now();
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [rad, reduce, x, y]);

  useAnimationFrame((t) => {
    if (!visible.current) return;
    const { w, h } = size.current;
    if (!reduce && performance.now() - live.current > 2600) {
      // Recorrido propio: de la tarjeta al objeto y vuelta.
      const u = (Math.sin(t * 0.00055) + 1) / 2;
      const ax = (card.x0 + card.x1) / 2 / W;
      const ay = ((card.y0 + card.y1) / 2 - Y0) / H;
      const bx = (obj.x0 + obj.x1) / 2 / W;
      const by = ((obj.y0 + obj.y1) / 2 - Y0) / H;
      x.set((ax + (bx - ax) * u) * w + Math.sin(t * 0.0021) * 10);
      y.set((ay + (by - ay) * u) * h + Math.cos(t * 0.0017) * 10);
    }
    // Qué objeto queda bajo el centro de la lupa
    const px = (sx.get() / w) * W;
    const py = (sy.get() / h) * H + Y0;
    const state = hit(obj, px, py) ? "obj" : hit(card, px, py) ? "card" : "";
    if (state !== last.current) {
      last.current = state;
      if (cardTag.current) cardTag.current.style.opacity = state === "card" || state === "" ? "1" : "0.4";
      if (objTag.current) objTag.current.style.opacity = state === "obj" || state === "" ? "1" : "0.4";
    }
  });

  const layer = "absolute left-0 w-full h-auto max-w-none";
  const top = `${-(Y0 / H) * 100}%`;

  return (
    <div>
      <div
        ref={box}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--r-surface)] border border-line bg-bg2"
        style={{ boxShadow: "var(--shadow)" }}
      >
        <Image
          src="/img/medida-raw.jpg"
          alt="Una tarjeta bancaria y una pieza roja sobre una mesa de madera"
          width={601}
          height={800}
          priority
          quality={95}
          sizes="(min-width: 1024px) 560px, 100vw"
          className={layer}
          style={{ top }}
        />
        <motion.div className="absolute inset-0" style={{ clipPath: clip, WebkitClipPath: clip }} aria-hidden="true">
          <Image
            src="/img/medida-anotada.jpg"
            alt=""
            width={601}
            height={800}
            quality={95}
            sizes="(min-width: 1024px) 560px, 100vw"
            className={layer}
            style={{ top }}
          />
        </motion.div>
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 rounded-full border-2 border-white/90 shadow-[0_0_0_1px_rgb(13_20_36/0.35),inset_0_0_0_1px_rgb(13_20_36/0.2)]"
          style={{ x: ringX, y: ringY, width: ringSize, height: ringSize }}
        />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-6 text-sm">
        <div ref={cardTag} className="transition-opacity duration-300">
          <dt className="text-ink2">Referencia</dt>
          <dd className="mt-0.5 font-mono text-ink">Tarjeta ID-1, 85,60 x 53,98 mm</dd>
        </div>
        <div ref={objTag} className="transition-opacity duration-300">
          <dt className="text-ink2">Medida de la pieza</dt>
          <dd className="mt-0.5 font-mono text-ink">44,1 x 28,6 mm, ± 1,0</dd>
        </div>
      </dl>
    </div>
  );
}
