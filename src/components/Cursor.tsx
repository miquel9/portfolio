"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/*
  Puntero propio: una flecha azul con borde blanco y un halo suave que la sigue con un poco
  de retraso. Sobre lo que se puede pulsar el halo crece y la flecha se inclina; al pulsar
  se encoge. Solo con ratón y sin "movimiento reducido". Sobre campos de texto se deja el
  cursor del sistema.
*/
const interactive = "a, button, label, summary, [role=tab], [role=button]";
const textField = "input, textarea, select";
const ease = [0.16, 1, 0.3, 1] as const;

export function Cursor() {
  const reduce = useReducedMotion();
  const [kind, setKind] = useState<"off" | "idle" | "hot" | "text">("off");
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const lx = useSpring(x, { stiffness: 320, damping: 28, mass: 0.4 });
  const ly = useSpring(y, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const root = document.documentElement;
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      root.classList.add("has-cursor");
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as Element | null;
      setKind(el?.closest?.(textField) ? "text" : el?.closest?.(interactive) ? "hot" : "idle");
    };
    const leave = () => setKind("off");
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
  const shown = kind === "idle" || kind === "hot";
  const hot = kind === "hot";
  const abs = "absolute left-0 top-0";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      <motion.div className={`${abs} -ml-5 -mt-5 size-10`} style={{ x: lx, y: ly }}>
        <motion.div
          className="size-full rounded-full bg-accent-soft"
          animate={{ scale: hot ? 1.5 : 0.5, opacity: shown ? (hot ? 1 : 0.6) : 0 }}
          transition={{ duration: 0.4, ease }}
        />
      </motion.div>
      <motion.div className={abs} style={{ x, y }}>
        <motion.svg
          width="24"
          height="26"
          viewBox="0 0 24 26"
          style={{ transformOrigin: "3px 3px" }}
          animate={{ opacity: shown ? 1 : 0, scale: down ? 0.85 : hot ? 1.18 : 1, rotate: hot ? -14 : 0 }}
          transition={{ duration: 0.3, ease }}
        >
          <path
            d="M3 3v17l4.6-4.3 3.3 7.4 3-1.4-3.2-7.2h6.6z"
            fill="var(--accent)"
            stroke="#fff"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </motion.svg>
      </motion.div>
    </div>
  );
}
