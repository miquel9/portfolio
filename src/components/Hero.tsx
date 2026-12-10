"use client";

import { motion, useReducedMotion } from "motion/react";
import { Cta } from "./Cta";
import { VisionLens } from "./VisionLens";

const ease = [0.16, 1, 0.3, 1] as const;
const lines = ["Hago que las", "máquinas vean", "y se muevan."];

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease },
  });

  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pb-20 pt-28 md:pt-24">
      <div className="grid min-h-[calc(100dvh-7rem)] items-center gap-10 lg:grid-cols-[1fr_1.08fr] lg:gap-6">
        <div>
          <motion.p {...fade(0.05)} className="mb-6 text-ink2">
            Miquel Navarrete, estudiante de Ingeniería Informática en la UPV
          </motion.p>
          <h1 className="font-display text-[clamp(2.6rem,6.4vw,5rem)] font-semibold leading-[1] tracking-[-0.035em]">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.12, ease }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p {...fade(0.7)} className="mt-6 max-w-[34ch] text-xl text-ink2">
            Visión por computador, automatización con IA y aplicaciones a medida.
          </motion.p>
          <motion.div {...fade(0.85)} className="mt-9 flex flex-wrap items-center gap-3">
            <Cta href="#contacto">Escríbeme</Cta>
            <Cta href="#proyectos" variant="ghost" icon="down">
              Ver proyectos
            </Cta>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease }}
        >
          <VisionLens />
        </motion.div>
      </div>
    </section>
  );
}
