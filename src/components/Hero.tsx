"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown } from "@phosphor-icons/react";
import { PoseStage } from "./PoseStage";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: 0.1 + i * 0.12, ease },
  });

  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-20 pt-28 md:pt-24">
      <div className="grid min-h-[calc(100dvh-7rem)] items-center gap-10 lg:grid-cols-[1fr_1.08fr] lg:gap-6">
        <div>
          <motion.p {...item(0)} className="mb-6 text-ink2">
            Miquel Navarrete, estudiante de Ingeniería Informática en la UPV
          </motion.p>
          <motion.h1
            {...item(1)}
            className="font-display text-[clamp(2.6rem,6.4vw,5rem)] font-semibold leading-[0.98] tracking-[-0.035em]"
          >
            Hago que las máquinas vean y se muevan.
          </motion.h1>
          <motion.p {...item(2)} className="mt-6 max-w-[34ch] text-xl text-ink2">
            Visión por computador, automatización con IA y aplicaciones a medida.
          </motion.p>
          <motion.div {...item(3)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#contacto"
              className="rounded-full bg-accent px-7 py-3.5 font-medium text-accent-ink transition-transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
            >
              Escríbeme
            </a>
            <a
              href="#proyectos"
              className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-medium transition-colors hover:border-ink"
            >
              Ver proyectos
              <ArrowDown size={18} className="transition-transform group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease }}
        >
          <PoseStage />
        </motion.div>
      </div>
    </section>
  );
}
