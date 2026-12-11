"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useLang } from "./LangProvider";

/*
  Puntero propio, solo con ratón y sin "movimiento reducido". Sobre campos de texto se
  deja el cursor del sistema. Hay varias propuestas para elegir (teclas 1 a 6 o ?cursor=a..e):
    a  punto exacto que se agranda en un círculo suave sobre lo pulsable
    b  burbuja que muestra una palabra según lo que se señala
    c  círculo que invierte los colores de lo que hay debajo
    d  flecha propia con un halo que la sigue
    e  estela que dibuja una curva de nivel al moverse
    off  cursor del sistema
*/
const order = ["a", "b", "c", "d", "e", "off"] as const;
type V = (typeof order)[number];
const interactive = "a, button, label, summary, [role=tab], [role=button]";
const textField = "input, textarea, select";
const ease = [0.16, 1, 0.3, 1] as const;

const words = {
  es: { link: "Abrir", btn: "Pulsar" },
  en: { link: "Open", btn: "Press" },
  va: { link: "Obrir", btn: "Prémer" },
};

function Trail({ active }: { active: boolean }) {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current;
    if (!c || !active) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const pts: { x: number; y: number; t: number }[] = [];
    let raf = 0;
    const size = () => {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pts.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const life = 900;
    function draw(now: number) {
      raf = 0;
      ctx!.clearRect(0, 0, c!.width, c!.height);
      while (pts.length && now - pts[0].t > life) pts.shift();
      if (pts.length < 2) return;
      const color = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#2845e0";
      ctx!.strokeStyle = color;
      ctx!.lineCap = "round";
      for (let i = 1; i < pts.length; i++) {
        const k = 1 - (now - pts[i].t) / life;
        ctx!.globalAlpha = Math.max(0, k) * 0.9;
        ctx!.lineWidth = 0.8 + 3.2 * k;
        ctx!.beginPath();
        ctx!.moveTo(pts[i - 1].x, pts[i - 1].y);
        ctx!.lineTo(pts[i].x, pts[i].y);
        ctx!.stroke();
      }
      raf = requestAnimationFrame(draw);
    }
    size();
    window.addEventListener("resize", size);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", move);
    };
  }, [active]);
  return <canvas ref={cv} className="absolute inset-0 size-full" />;
}

export function Cursor() {
  const reduce = useReducedMotion();
  const { lang } = useLang();
  const [variant, setVariant] = useState<V>("a");
  const [kind, setKind] = useState<"off" | "idle" | "hot" | "text">("off");
  const [label, setLabel] = useState("link");
  const [down, setDown] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const lx = useSpring(x, { stiffness: 320, damping: 28, mass: 0.4 });
  const ly = useSpring(y, { stiffness: 320, damping: 28, mass: 0.4 });

  // Variante elegida: la de la dirección, o la guardada
  useEffect(() => {
    const read = () => {
      const q = new URLSearchParams(location.search).get("cursor");
      let v: string | null = q;
      try {
        if (!v) v = localStorage.getItem("cursor");
      } catch {}
      if (v && (order as readonly string[]).includes(v)) setVariant(v as V);
    };
    read();
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.target as Element)?.closest?.(textField) || e.metaKey || e.ctrlKey || e.altKey) return;
      const i = Number(e.key) - 1;
      if (i >= 0 && i < order.length) {
        setVariant(order[i]);
        try {
          localStorage.setItem("cursor", order[i]);
        } catch {}
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  const on = !reduce && variant !== "off";

  useEffect(() => {
    const root = document.documentElement;
    if (!on || !window.matchMedia("(pointer: fine)").matches) {
      root.classList.remove("has-cursor");
      return;
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      root.classList.add("has-cursor");
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as Element | null;
      const hit = el?.closest?.(interactive);
      setKind(el?.closest?.(textField) ? "text" : hit ? "hot" : "idle");
      if (hit) setLabel(hit.tagName === "A" ? "link" : "btn");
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
  }, [on, x, y]);

  if (!on) return null;
  const shown = kind === "idle" || kind === "hot";
  const hot = kind === "hot";
  const word = words[lang][label as "link" | "btn"];
  const abs = "absolute left-0 top-0";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60]">
      {variant === "a" && (
        <>
          <motion.div className={`${abs} -ml-6 -mt-6 size-12`} style={{ x: lx, y: ly }}>
            <motion.div
              className="size-full rounded-full border-2 border-white bg-white/15 shadow-[0_0_0_1px_rgb(13_20_36/0.4),inset_0_0_0_1px_rgb(13_20_36/0.25)]"
              animate={{ scale: hot ? (down ? 0.8 : 1) : 0.2, opacity: hot && shown ? 1 : 0 }}
              transition={{ duration: 0.35, ease }}
            />
          </motion.div>
          <motion.div className={`${abs} -ml-[6px] -mt-[6px] size-3`} style={{ x, y }}>
            <motion.div
              className="size-full rounded-full bg-accent shadow-[0_0_0_2px_rgb(255_255_255/0.9),0_0_0_3px_rgb(13_20_36/0.3)]"
              animate={{ opacity: shown ? 1 : 0, scale: hot ? 0.4 : down ? 0.75 : 1 }}
              transition={{ duration: 0.25, ease }}
            />
          </motion.div>
        </>
      )}

      {variant === "b" && (
        <motion.div className={`${abs} -ml-9 -mt-9 size-[72px]`} style={{ x: lx, y: ly }}>
          <motion.div
            className="grid size-full place-items-center rounded-full bg-ink text-sm font-medium text-bg shadow-[0_0_0_2px_rgb(255_255_255/0.85)]"
            animate={{ scale: hot ? (down ? 0.88 : 1) : down ? 0.14 : 0.2, opacity: shown ? 1 : 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <motion.span animate={{ opacity: hot ? 1 : 0 }} transition={{ duration: 0.2 }}>
              {word}
            </motion.span>
          </motion.div>
        </motion.div>
      )}

      {variant === "c" && (
        <motion.div className={`${abs} -ml-4 -mt-4 size-8`} style={{ x: lx, y: ly }}>
          <motion.div
            className="size-full rounded-full bg-white mix-blend-difference"
            animate={{ scale: hot ? 2.6 : down ? 0.7 : 1, opacity: shown ? 1 : 0 }}
            transition={{ duration: 0.4, ease }}
          />
        </motion.div>
      )}

      {variant === "d" && (
        <>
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
        </>
      )}

      {variant === "e" && (
        <>
          <Trail active />
          <motion.div className={`${abs} -ml-[5px] -mt-[5px] size-2.5`} style={{ x, y }}>
            <motion.div
              className="size-full rounded-full bg-accent shadow-[0_0_0_2px_rgb(255_255_255/0.9)]"
              animate={{ opacity: shown ? 1 : 0, scale: hot ? 2.4 : down ? 0.7 : 1 }}
              transition={{ duration: 0.3, ease }}
            />
          </motion.div>
        </>
      )}
    </div>
  );
}
