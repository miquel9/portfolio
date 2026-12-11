"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "@phosphor-icons/react";
import { capabilityMedia } from "@/lib/site";
import { useT } from "./LangProvider";

const ease = [0.16, 1, 0.3, 1] as const;

export function Capabilities() {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();
  const t = useT();
  const caps = t.caps.items.map((c, i) => ({ ...c, ...capabilityMedia[i] }));
  const current = caps[open];

  return (
    <section id="hago" className="scroll-mt-20 bg-bg2/85 py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display max-w-[16ch] text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
          {t.caps.heading}
        </h2>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <ul className="border-t border-line">
            {caps.map((c, i) => {
              const isOpen = open === i;
              return (
                <li key={c.title} className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`cap-${i}`}
                      onClick={() => setOpen(i)}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
                      className="group flex w-full items-center justify-between gap-6 py-7 text-left"
                    >
                      <span
                        className={`font-display text-3xl font-semibold tracking-[-0.03em] transition-colors duration-300 sm:text-[2.6rem] ${
                          isOpen ? "text-ink" : "text-ink2 group-hover:text-ink"
                        }`}
                      >
                        {c.title}
                      </span>
                      <span
                        className={`grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                          isOpen
                            ? "rotate-45 border-accent bg-accent text-accent-ink"
                            : "border-line group-hover:border-ink"
                        }`}
                      >
                        <Plus size={20} />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`cap-${i}`}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8">
                          <p className="max-w-[48ch] text-lg text-ink2">{c.text}</p>
                          <p className="mt-5 text-sm text-ink2">
                            {t.caps.used} <span className="font-medium text-ink">{c.proof}</span>
                          </p>
                          <p className="mt-2 font-mono text-sm text-accent">{c.tools.join("  /  ")}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          <div className="relative hidden aspect-[4/3] self-start overflow-hidden rounded-[var(--r-surface)] border border-line bg-surface lg:sticky lg:top-28 lg:block">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={current.title}
                initial={reduce ? false : { clipPath: "inset(100% 0 0 0)", scale: 1.08 }}
                animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.8, ease }}
                className="absolute inset-0"
              >
                <Image
                  src={current.image}
                  quality={90}
                  alt={current.alt}
                  fill
                  sizes="480px"
                  className={current.fit === "contain" ? "object-contain bg-[#1c1c1c] p-4" : "object-cover"}
                  style={{ objectPosition: current.pos }}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
