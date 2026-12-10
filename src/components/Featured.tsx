"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { featured, type Project } from "@/lib/site";

const ease = [0.16, 1, 0.3, 1] as const;
const draw = (delay = 0) => ({
  initial: { pathLength: 0 },
  whileInView: { pathLength: 1 },
  viewport: { once: true, amount: 0.5 },
  transition: { duration: 1.2, delay, ease },
});

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const fmt = (v: number) => v.toFixed(2).replace(".", ",");
    if (reduce) {
      el.textContent = fmt(to);
      return;
    }
    const c = animate(0, to, { duration: 1.6, delay: 0.5, ease, onUpdate: (v) => (el.textContent = fmt(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return <span ref={ref}>0,00</span>;
}

// Operador con el ángulo de cada codo medido sobre la imagen real.
function KinemaFigure({ p }: { p: Project }) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--r-surface)] border border-line">
      <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
      <svg viewBox="0 0 1448 1086" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <g stroke="#2845e0" strokeWidth="6" strokeLinecap="round">
          <motion.path d="M231 587 A90 90 0 0 1 312 638" {...draw(0.2)} />
          <motion.path d="M1211 583 A90 90 0 0 0 1127 636" {...draw(0.5)} />
        </g>
        <motion.g
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          fill="#2845e0"
          fontSize="40"
          fontWeight="600"
        >
          <text x="262" y="590">90°</text>
          <text x="1090" y="590" textAnchor="end">90°</text>
        </motion.g>
      </svg>
    </div>
  );
}

// Moneda de un euro (23,25 mm de diámetro) con su cota dibujada encima.
function MedidorFigure({ p }: { p: Project }) {
  return (
    <div className="relative mx-auto aspect-[966/1100] w-full max-w-[440px] overflow-hidden rounded-[var(--r-surface)] border border-line">
      <Image
        src={p.image}
        alt={p.imageAlt}
        fill
        sizes="(min-width: 1024px) 440px, 100vw"
        className="object-cover"
        style={{ objectPosition: "top" }}
      />
      <svg viewBox="0 0 966 1100" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <g stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.9">
          <motion.path d="M245 560V975M820 560V975" strokeDasharray="8 10" {...draw(0.1)} />
        </g>
        <g stroke="#9fb0ff" strokeWidth="6" strokeLinecap="round">
          <motion.path d="M245 940H820M245 920V960M820 920V960" {...draw(0.4)} />
        </g>
      </svg>
      <div className="absolute left-1/2 top-[84%] -translate-x-1/2 -translate-y-[130%] bg-surface px-3 py-1.5 font-mono text-base text-ink">
        <CountUp to={23.25} /> mm
      </div>
    </div>
  );
}

function Scene({ p, flip, children }: { p: Project; flip: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -50]);

  return (
    <article ref={ref} className="grid items-center gap-10 py-14 md:py-24 lg:grid-cols-2 lg:gap-20">
      <motion.div style={{ y }} className={flip ? "lg:order-1" : "lg:order-2"}>
        {children}
      </motion.div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease }}
        className={flip ? "lg:order-2" : "lg:order-1"}
      >
        <p className="text-ink2">{p.status}</p>
        <h3 className="font-display mt-3 text-[clamp(2.6rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
          {p.title}
        </h3>
        <p className="mt-3 text-xl font-medium text-accent">{p.kind}</p>
        <p className="mt-6 max-w-[46ch] text-lg text-ink2">{p.summary}</p>
        <p className="mt-4 max-w-[46ch] text-ink2">{p.detail}</p>
        <p className="mt-8 border-t border-line pt-4 font-mono text-sm text-ink2">{p.stack.join("  /  ")}</p>
      </motion.div>
    </article>
  );
}

export function Featured() {
  return (
    <section id="proyectos" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-24 md:pt-32">
      <h2 className="font-display max-w-[14ch] text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
        Lo que he construido
      </h2>
      <div className="mt-8 divide-y divide-line">
        <Scene p={featured[0]} flip={false}>
          <KinemaFigure p={featured[0]} />
        </Scene>
        <Scene p={featured[1]} flip>
          <MedidorFigure p={featured[1]} />
        </Scene>
      </div>
    </section>
  );
}
