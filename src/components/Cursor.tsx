"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/*
  Puntero propio con forma de mira de medición: un punto exacto y cuatro marcas que lo
  siguen con un poco de retraso. Sobre lo que se puede pulsar las marcas se cierran en
  un anillo; al pulsar se encoge. Solo con ratón y sin "movimiento reducido". Sobre
  campos de texto se deja el cursor del sistema. Si algo falla, el puntero normal sigue ahí.
*/
const interactive = "a, button, label, summary, [role=tab], [role=button]";
const textField = "input, textarea, select";

export function Cursor() {
  const reduce = useReducedMotion();
  const [state, setState] = useState<"off" | "idle" | "hot" | "text">("off");
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const lx = useSpring(x, { stiffness: 320, damping: 28, mass: 0.4 });
  const ly = useSpring(y, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const root = document.documentElement;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!root.classList.contains("has-cursor")) root.classList.add("has-cursor");
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as Element | null;
      setState(el?.closest?.(textField) ? "text" : el?.closest?.(interactive) ? "hot" : "idle");
    };
    const leave = () => setState("off");
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", dn);
    window.addEventListener("pointerup", up);
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
      root.removeEventListener("pointerleave", leave);
      root.classList.remove("has-cursor");
    };
  }, [reduce, x, y]);

  if (reduce) return null;
  const shown = state === "idle" || state === "hot";
  const hot = state === "hot";
  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      {/* Mira con retraso */}
      <motion.div className="absolute left-0 top-0 -ml-6 -mt-6 size-12" style={{ x: lx, y: ly }}>
        <motion.div
          className="size-full"
          animate={{ opacity: shown ? 1 : 0, scale: down ? 0.8 : hot ? 1.15 : 1, rotate: hot ? 45 : 0 }}
          transition={{ duration: 0.35, ease }}
        >
          <svg viewBox="0 0 48 48" className="size-full text-accent" fill="none" strokeLinecap="round" strokeWidth="2">
            <g className="drop-shadow-[0_0_1px_rgb(255_255_255)]" stroke="currentColor">
              <motion.path d="M24 4v9M24 35v9M4 24h9M35 24h9" animate={{ opacity: hot ? 0 : 1 }} transition={{ duration: 0.2 }} />
              <motion.circle
                cx="24"
                cy="24"
                r="15"
                fill="var(--accent-soft)"
                animate={{ opacity: hot ? 1 : 0, scale: hot ? 1 : 0.5 }}
                style={{ transformOrigin: "24px 24px" }}
                transition={{ duration: 0.3, ease }}
              />
            </g>
          </svg>
        </motion.div>
      </motion.div>
      {/* Punto exacto */}
      <motion.div className="absolute left-0 top-0 -ml-1 -mt-1 size-2" style={{ x, y }}>
        <motion.div
          className="size-full rounded-full bg-accent shadow-[0_0_0_2px_rgb(255_255_255/0.9),0_0_0_3px_rgb(13_20_36/0.35)]"
          animate={{ opacity: shown ? 1 : 0, scale: hot ? 0.5 : 1 }}
          transition={{ duration: 0.25, ease }}
        />
      </motion.div>
    </div>
  );
}
