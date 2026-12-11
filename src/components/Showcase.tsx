"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useT } from "./LangProvider";

const ease = [0.16, 1, 0.3, 1] as const;

export type Shot = {
  label: string;
  src: string;
  darkSrc?: string;
  alt: string;
};

type Props = {
  shots: Shot[];
  aspect: string; // clase de Tailwind, ej. "aspect-[16/9]"
  fit?: "cover" | "contain";
  themeSwitch?: boolean;
  sizes: string;
};

// Visor de capturas: pestañas de texto y, si hay versión oscura, un selector de tema.
export function Showcase({ shots, aspect, fit = "cover", themeSwitch, sizes }: Props) {
  const [tab, setTab] = useState(0);
  const [dark, setDark] = useState(false);
  const reduce = useReducedMotion();
  const t = useT();
  const uid = useId();
  const shot = shots[tab];
  const src = dark && shot.darkSrc ? shot.darkSrc : shot.src;

  return (
    <div>
      <div
        className={`relative overflow-hidden rounded-[var(--r-surface)] border border-line bg-bg2 ${aspect}`}
        style={{ boxShadow: "var(--shadow)" }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={src}
            role="tabpanel"
            id={`${uid}-panel`}
            initial={reduce ? false : { opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.6, ease }}
            className="absolute inset-0"
          >
            <Image
              src={src}
              alt={shot.alt}
              fill
              sizes={sizes}
              quality={90}
              className={fit === "contain" ? "object-contain" : "object-cover"}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div role="tablist" aria-label={t.work.screens} className={shots.length < 2 ? "hidden" : "flex flex-wrap gap-x-6 gap-y-2"}>
          {shots.map((s, i) => (
            <button
              key={s.label}
              role="tab"
              type="button"
              aria-selected={tab === i}
              aria-controls={`${uid}-panel`}
              onClick={() => setTab(i)}
              className={`relative py-1.5 text-[15px] transition-colors duration-300 ${
                tab === i ? "text-ink" : "text-ink2 hover:text-ink"
              }`}
            >
              {s.label}
              {tab === i && (
                <motion.span
                  layoutId={`${uid}-tab`}
                  className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
                  transition={{ duration: 0.4, ease }}
                />
              )}
            </button>
          ))}
        </div>

        {themeSwitch && (
          <div role="group" aria-label={t.work.appTheme} className="relative flex rounded-full border border-line p-1 text-sm">
            {[
              { v: false, t: t.work.light },
              { v: true, t: t.work.dark },
            ].map((o) => (
              <button
                key={o.t}
                type="button"
                aria-pressed={dark === o.v}
                onClick={() => setDark(o.v)}
                className={`relative rounded-full px-4 py-1.5 transition-colors duration-300 ${
                  dark === o.v ? "text-accent-ink" : "text-ink2 hover:text-ink"
                }`}
              >
                {dark === o.v && (
                  <motion.span
                    layoutId={`${uid}-theme`}
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ duration: 0.4, ease }}
                  />
                )}
                <span className="relative">{o.t}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
