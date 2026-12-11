"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

/*
  Fondo fijo que cambia con el scroll, siguiendo el tema del sitio (medir y ver):
  puntos de enfoque arriba, malla milimetrada en los proyectos y trama diagonal en la parte
  final. Un foco de luz del color de acento recorre la página, y la trama se ilumina
  alrededor del cursor. Solo usa opacity y transform, salvo la máscara del cursor
  (que se desactiva con movimiento reducido o en pantallas táctiles).
*/
const dots =
  "radial-gradient(circle, color-mix(in srgb, var(--ink) 38%, transparent) 1.2px, transparent 1.6px) 0 0 / 26px 26px";
const grid =
  "linear-gradient(color-mix(in srgb, var(--ink) 22%, transparent) 1px, transparent 1px) 0 0 / 56px 56px, linear-gradient(90deg, color-mix(in srgb, var(--ink) 22%, transparent) 1px, transparent 1px) 0 0 / 56px 56px";
const hatch =
  "repeating-linear-gradient(135deg, color-mix(in srgb, var(--ink) 24%, transparent) 0 1px, transparent 1px 18px)";

export function Backdrop() {
  const reduce = useReducedMotion();
  const [fine, setFine] = useState(false);
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.6 });

  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const smx = useSpring(mx, { stiffness: 160, damping: 26 });
  const smy = useSpring(my, { stiffness: 160, damping: 26 });
  const spot = useMotionTemplate`radial-gradient(260px circle at ${smx}px ${smy}px, #000 0%, transparent 70%)`;

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const apply = () => setFine(mq.matches);
    apply();
    if (!mq.matches || reduce) return;
    const move = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my, reduce]);

  // Qué trama se ve en cada tramo de la página
  const dotsOp = useTransform(p, [0, 0.1, 0.2], [1, 1, 0]);
  const gridOp = useTransform(p, [0.1, 0.22, 0.6, 0.72], [0, 1, 1, 0]);
  const hatchOp = useTransform(p, [0.6, 0.74, 0.9, 1], [0, 1, 1, 0.6]);
  const orbX = useTransform(p, [0, 0.25, 0.5, 0.75, 1], ["62vw", "-8vw", "70vw", "5vw", "50vw"]);
  const orbY = useTransform(p, [0, 0.25, 0.5, 0.75, 1], ["-12vh", "35vh", "10vh", "55vh", "30vh"]);
  const orbScale = useTransform(p, [0, 0.5, 1], [1, 1.35, 0.9]);

  const lit = fine && !reduce;
  const layer = "absolute inset-0";
  const faint = lit ? 0.35 : 0.5;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute left-0 top-0 size-[70vmax] rounded-full opacity-[0.16] dark:opacity-[0.2]"
        style={{
          x: orbX,
          y: orbY,
          scale: reduce ? 1 : orbScale,
          background: "radial-gradient(closest-side, var(--accent), transparent 72%)",
        }}
      />
      {[
        { bg: dots, op: dotsOp },
        { bg: grid, op: gridOp },
        { bg: hatch, op: hatchOp },
      ].map((l, i) => (
        <motion.div key={i} className={layer} style={{ opacity: reduce ? (i === 0 ? 1 : 0) : l.op }}>
          <div className={layer} style={{ background: l.bg, opacity: faint }} />
          {lit && (
            <motion.div
              className={layer}
              style={{ background: l.bg, WebkitMaskImage: spot, maskImage: spot, filter: "contrast(1.6)" }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
