"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

const statement =
  "Me interesa lo que pasa cuando el software sale de la pantalla: una cámara que entiende lo que ve, un robot que repite un gesto, un flujo que trabaja solo. Y también las herramientas pequeñas que un negocio usa todos los días.";

const facts = [
  {
    title: "Ingeniería Informática, UPV",
    text: "Grado en curso en la Universitat Politècnica de València.",
  },
  {
    title: "1er premio, Feria Tecnológica UPV 2024",
    text: "Una mesa arcade con Arduino y C++: Snake, Tetris y matriz de LEDs RGB, con la carcasa modelada en 3D.",
  },
  {
    title: "Daidalonic, Kinema Nexus",
    text: "Parte del equipo de robótica y visión que teleopera un brazo industrial UR5.",
  },
];

function Word({ w, range, progress }: { w: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {w}
    </motion.span>
  );
}

export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = statement.split(" ");

  return (
    <section id="sobre-mi" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 md:py-36">
      <h2 className="sr-only">Sobre mí</h2>
      <p
        ref={ref}
        className="font-display max-w-[28ch] text-[clamp(1.9rem,4.4vw,3.6rem)] font-medium leading-[1.12] tracking-[-0.03em] sm:max-w-[30ch]"
      >
        {reduce
          ? statement
          : words.map((w, i) => (
              <Word key={i} w={w} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]} />
            ))}
      </p>

      <dl className="mt-20 grid gap-x-12 gap-y-10 md:grid-cols-3">
        {facts.map((f) => (
          <div key={f.title} className="border-t border-line pt-5">
            <dt className="font-display text-xl font-semibold tracking-[-0.01em]">{f.title}</dt>
            <dd className="mt-2 text-ink2">{f.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
