"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "@phosphor-icons/react";
import { capabilities } from "@/lib/site";

export function Capabilities() {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section id="hago" className="scroll-mt-20 bg-bg2 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="font-display max-w-[18ch] text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl">
          En qué puedo ayudarte
        </h2>

        <ul className="mt-14 border-t border-line">
          {capabilities.map((c, i) => {
            const isOpen = open === i;
            return (
              <li key={c.title} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`cap-${i}`}
                    onClick={() => setOpen(i)}
                    className="group flex w-full items-center justify-between gap-6 py-7 text-left sm:py-9"
                  >
                    <span
                      className={`font-display text-3xl font-semibold tracking-[-0.03em] transition-colors sm:text-5xl ${
                        isOpen ? "text-ink" : "text-ink2 group-hover:text-ink"
                      }`}
                    >
                      {c.title}
                    </span>
                    <span
                      className={`grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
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
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-10 md:grid-cols-[1.4fr_1fr]">
                        <p className="max-w-[52ch] text-lg text-ink2">{c.text}</p>
                        <div>
                          <p className="text-sm text-ink2">Lo he usado en</p>
                          <p className="mt-1 font-medium">{c.proof}</p>
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {c.tools.map((t) => (
                              <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-sm">
                                {t}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
