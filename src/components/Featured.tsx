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
import { medidorImage, stacks } from "@/lib/site";
import { useT } from "./LangProvider";
import { Showcase, type Shot } from "./Showcase";

const ease = [0.16, 1, 0.3, 1] as const;
const draw = (delay = 0) => ({
  initial: { pathLength: 0 },
  whileInView: { pathLength: 1 },
  viewport: { once: true, amount: 0.5 },
  transition: { duration: 1.2, delay, ease },
});

const titleClass =
  "font-display mt-3 text-[clamp(2.6rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em]";

function CountUp({ to, decimals = 1, delay = 0.5 }: { to: number; decimals?: number; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const fmt = (v: number) => v.toFixed(decimals).replace(".", ",");
    if (reduce) {
      el.textContent = fmt(to);
      return;
    }
    const c = animate(0, to, { duration: 1.6, delay, ease, onUpdate: (v) => (el.textContent = fmt(v)) });
    return () => c.stop();
  }, [inView, to, reduce, decimals, delay]);
  return <span ref={ref}>{(0).toFixed(decimals).replace(".", ",")}</span>;
}

type Info = { title: string; status: string; kind: string; summary: string; detail?: string };

function Info({ d, stack }: { d: Info; stack: string[] }) {
  return (
    <>
      <p className="text-ink2">{d.status}</p>
      <h3 className={titleClass}>{d.title}</h3>
      <p className="mt-3 text-xl font-medium text-accent">{d.kind}</p>
      <p className="mt-6 max-w-[46ch] text-lg text-ink2">{d.summary}</p>
      {d.detail && <p className="mt-4 max-w-[46ch] text-ink2">{d.detail}</p>}
      <p className="mt-8 border-t border-line pt-4 font-mono text-sm text-ink2">{stack.join("  /  ")}</p>
    </>
  );
}

function KinemaFigure() {
  const t = useT();
  const shots: Shot[] = [
    { label: t.kinema.tabs.live, src: "/img/kinema-vivo.jpg", alt: t.stage.kinemaAlt },
    { label: t.kinema.tabs.calib, src: "/img/kinema.png", alt: t.kinema.alts.calib },
  ];
  return <Showcase shots={shots} aspect="aspect-[4/3]" sizes="(min-width: 1024px) 560px, 100vw" />;
}

// La app midiendo: se dibuja la tarjeta de referencia, luego la pieza, y aparecen las cotas.
function MedidorFigure() {
  const t = useT();
  const cardPath = "M65 337L315 335L318 493L64 497Z";
  const objPath = "M359 258L484 251L488 330L364 338Z";
  return (
    <div className="relative mx-auto aspect-[601/800] w-full max-w-[420px] overflow-hidden rounded-[var(--r-surface)] border border-line">
      <Image src={medidorImage} alt={t.medidor.alt} fill quality={95} sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" />
      <svg viewBox="0 0 601 800" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true" strokeLinejoin="round">
        {[
          { d: cardPath, delay: 0.1 },
          { d: objPath, delay: 0.9 },
        ].map((o) => (
          <g key={o.d}>
            <motion.path d={o.d} stroke="#ffffff" strokeWidth="8" {...draw(o.delay)} />
            <motion.path d={o.d} stroke="#2845e0" strokeWidth="4" {...draw(o.delay)} />
          </g>
        ))}
      </svg>
      <div className="absolute bg-surface px-2.5 py-1.5 font-mono text-[13px] leading-tight text-ink" style={{ left: "10.5%", top: "63.5%" }}>
        {t.work.reference}
        <br />
        85,60 x 53,98 mm
      </div>
      <div className="absolute bg-surface px-2.5 py-1.5 font-mono text-[13px] leading-tight text-ink" style={{ left: "55%", top: "17%" }}>
        <CountUp to={44.1} delay={1.4} /> x <CountUp to={28.6} delay={1.4} /> mm
      </div>
    </div>
  );
}

function Scene({ info, stack, flip, children }: { info: Info; stack: string[]; flip: boolean; children: React.ReactNode }) {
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
        <Info d={info} stack={stack} />
      </motion.div>
    </article>
  );
}

function RunningScene() {
  const reduce = useReducedMotion();
  const t = useT();
  const r = t.running;
  const shots: Shot[] = [
    { label: r.tabs.summary, src: "/img/running/resumen-claro.jpg", darkSrc: "/img/running/resumen-oscuro.jpg", alt: r.alts.summary },
    { label: r.tabs.route, src: "/img/running/ruta-claro.jpg", darkSrc: "/img/running/ruta-oscuro.jpg", alt: r.alts.route },
    { label: r.tabs.maps, src: "/img/running/mapas-claro.jpg", darkSrc: "/img/running/mapas-oscuro.jpg", alt: r.alts.maps },
    { label: r.tabs.login, src: "/img/running/login.jpg", alt: r.alts.login },
  ];
  return (
    <article className="py-14 md:py-24">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease }}
      >
        <p className="text-ink2">{r.status}</p>
        <h3 className={titleClass}>{r.title}</h3>
        <p className="mt-3 text-xl font-medium text-accent">{r.kind}</p>
        <p className="mt-6 max-w-[56ch] text-lg text-ink2">{r.summary}</p>
        <p className="mt-6 font-mono text-sm text-ink2">{stacks.running.join("  /  ")}</p>
      </motion.div>
      <motion.div
        className="mt-10"
        initial={reduce ? false : { opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1, ease }}
      >
        <Showcase shots={shots} aspect="aspect-[1280/686]" themeSwitch sizes="(min-width: 1152px) 1112px, 100vw" />
      </motion.div>
    </article>
  );
}

function ArcadeScene() {
  const reduce = useReducedMotion();
  const t = useT();
  const a = t.arcade;
  const shots: Shot[] = [
    { label: a.tabs.model, src: "/img/arcade/modelado.jpg", alt: a.alts.model },
    { label: a.tabs.circuit, src: "/img/arcade/circuito.jpg", alt: a.alts.circuit },
    { label: a.tabs.result, src: "/img/arcade/resultado.jpg", alt: a.alts.result },
  ];
  return (
    <article className="grid items-center gap-10 py-14 md:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease }}
      >
        <Info d={a} stack={stacks.arcade} />
      </motion.div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease }}
      >
        <Showcase shots={shots} aspect="aspect-[1586/1122]" fit="contain" sizes="(min-width: 1024px) 600px, 100vw" />
      </motion.div>
    </article>
  );
}

function F1GestScene() {
  const reduce = useReducedMotion();
  const t = useT();
  const f = t.f1gest;
  const shots: Shot[] = [{ label: f.tabs.admin, src: "/img/f1gest-admin.png", alt: f.alts.admin }];
  return (
    <article className="grid items-center gap-10 py-14 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
      <motion.div
        className="lg:order-1"
        initial={reduce ? false : { opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease }}
      >
        <Showcase shots={shots} aspect="aspect-[1264/812]" sizes="(min-width: 1024px) 640px, 100vw" />
      </motion.div>
      <motion.div
        className="lg:order-2"
        initial={reduce ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease }}
      >
        <Info d={f} stack={stacks.f1gest} />
      </motion.div>
    </article>
  );
}

export function Featured() {
  const t = useT();
  return (
    <section id="proyectos" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-24 md:pt-32">
      <h2 className="font-display max-w-[14ch] text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
        {t.work.heading}
      </h2>
      <div className="mt-8 divide-y divide-line">
        <Scene info={t.kinema} stack={stacks.kinema} flip={false}>
          <KinemaFigure />
        </Scene>
        <Scene info={t.medidor} stack={stacks.medidor} flip>
          <MedidorFigure />
        </Scene>
        <RunningScene />
        <ArcadeScene />
        <F1GestScene />
      </div>
    </section>
  );
}
