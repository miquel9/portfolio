"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/*
  Un anillo que acompaña al cursor con un poco de retraso y se agranda sobre lo que se
  puede pulsar. El cursor del sistema no se oculta ni se sustituye. Solo con ratón.
*/
export function CursorRing() {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const [hot, setHot] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 30, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 380, damping: 30, mass: 0.35 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setOn(true);
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as Element | null;
      setHot(!!el?.closest?.("a, button, label, summary, input, textarea, [role=tab]"));
    };
    const leave = () => setOn(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [reduce, x, y]);

  if (reduce) return null;
  return (
    <motion.div
      aria-hidden="true"
      className={"pointer-events-none fixed left-0 top-0 z-[60] -ml-5 -mt-5 size-10 rounded-full border border-accent transition-colors duration-300 " + (hot ? "bg-accent-soft" : "")}
      style={{ x: sx, y: sy }}
      animate={{ opacity: on ? 1 : 0, scale: hot ? 1.7 : 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}
