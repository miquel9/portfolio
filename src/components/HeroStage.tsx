"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { VisionLens } from "./VisionLens";

const ease = [0.16, 1, 0.3, 1] as const;
const SECONDS = 8;

const scenes = [
  { id: "medidor", label: "Medidor, ve" },
  { id: "kinema", label: "Kinema Nexus, se mueve" },
] as const;

// Operador real en el sistema de teleoperación, con los ángulos calculados sobre la imagen.
function KinemaPane() {
  return (
    <div>
      <div
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--r-surface)] border border-line bg-bg2"
        style={{ boxShadow: "var(--shadow)" }}
      >
        <Image
          src="/img/kinema-vivo.jpg"
          alt="Un operador con los brazos levantados; la cámara marca hombros, codos y muñecas y muestra los ángulos 73,1 y 80,9 grados"
          fill
          quality={95}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover"
        />
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-x-6 text-sm">
        <div>
          <dt className="text-ink2">Articulaciones detectadas</dt>
          <dd className="mt-0.5 font-mono text-ink">Hombros, codos y muñecas</dd>
        </div>
        <div>
          <dt className="text-ink2">Ángulo de cada codo</dt>
          <dd className="mt-0.5 font-mono text-ink">73,1° y 80,9°</dd>
        </div>
      </dl>
    </div>
  );
}

export function HeroStage() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState(0);
  const [auto, setAuto] = useState(true);
  const running = auto && !reduce;

  return (
    <div>
      <div className="relative">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={scenes[tab].id}
            initial={reduce ? false : { opacity: 0, scale: 1.025 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.8, ease }}
          >
            {tab === 0 ? <VisionLens /> : <KinemaPane />}
          </motion.div>
        </AnimatePresence>
      </div>

      <div role="tablist" aria-label="Proyectos destacados" className="mt-6 grid grid-cols-2 gap-x-6">
        {scenes.map((s, i) => {
          const active = tab === i;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setTab(i);
                setAuto(false);
              }}
              className={`group text-left text-[15px] transition-colors duration-300 ${active ? "text-ink" : "text-ink2 hover:text-ink"}`}
            >
              <span className="block pb-2.5">{s.label}</span>
              <span className="relative block h-0.5 overflow-hidden bg-line">
                {active && (
                  <motion.span
                    key={`${s.id}-${running}`}
                    className="absolute inset-0 origin-left bg-accent"
                    initial={{ scaleX: running ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={running ? { duration: SECONDS, ease: "linear" } : { duration: 0 }}
                    onAnimationComplete={() => {
                      if (running) setTab((t) => (t + 1) % scenes.length);
                    }}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
