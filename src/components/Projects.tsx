"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { featured, more, type Project } from "@/lib/site";

function StackCard({ p, flip, index }: { p: Project; flip: boolean; index: number }) {
  // Cada tarjeta se queda anclada un poco más abajo que la anterior: se apilan como carpetas.
  return (
    <article
      style={{ top: `calc(5.5rem + ${index * 1.1}rem)`, boxShadow: "var(--shadow)" }}
      className="mb-[12vh] overflow-hidden rounded-[var(--r-surface)] border border-line bg-surface last:mb-0 md:sticky"
    >
      <div className={`grid md:grid-cols-2 ${flip ? "md:[&>div:first-child]:order-2" : ""}`}>
        <div className="flex flex-col justify-between gap-8 p-7 sm:p-10">
          <div>
            <p className="text-ink2">{p.status}</p>
            <h3 className="font-display mt-3 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              {p.title}
            </h3>
            <p className="mt-2 text-lg font-medium text-accent">{p.kind}</p>
            <p className="mt-5 max-w-[52ch] text-ink2">{p.summary}</p>
            <p className="mt-3 max-w-[52ch] text-ink2">{p.detail}</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} className="rounded-full border border-line px-3.5 py-1.5 text-sm">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-[300px] md:min-h-[460px]">
          <Image
            src={p.image}
            alt={p.imageAlt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
            style={{ objectPosition: p.position }}
          />
        </div>
      </div>
    </article>
  );
}

function BentoCell({ p, className, tint, wide }: { p: Project; className: string; tint?: boolean; wide?: boolean }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      className={`group flex flex-col overflow-hidden rounded-[var(--r-surface)] border border-line ${
        tint ? "bg-accent-soft" : p.fit === "contain" ? "bg-bg2" : "bg-surface"
      } ${wide ? "md:flex-row" : ""} ${className}`}
    >
      <div className="relative min-h-[240px] flex-1 overflow-hidden">
        <Image
          src={p.image}
          alt={p.imageAlt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className={`transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
            p.fit === "contain" ? "object-contain p-5" : "object-cover"
          }`}
          style={{ objectPosition: p.position }}
        />
      </div>
      <div className={`p-6 sm:p-7 ${wide ? "md:flex md:w-[42%] md:shrink-0 md:flex-col md:justify-center" : ""}`}>
        <p className="text-sm text-ink2">{p.status}</p>
        <h3 className="font-display mt-1.5 text-2xl font-semibold tracking-[-0.02em]">{p.title}</h3>
        <p className="mt-2 text-ink2">{p.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-accent">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="proyectos" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 md:py-32">
      <h2 className="font-display max-w-[16ch] text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl">
        Lo que he construido
      </h2>
      <p className="mt-5 max-w-[48ch] text-lg text-ink2">
        Dos proyectos de visión por computador y tres herramientas que resuelven un trabajo concreto.
      </p>

      <div className="mt-14">
        {featured.map((p, i) => (
          <StackCard key={p.id} p={p} flip={i % 2 === 1} index={i} />
        ))}
      </div>

      <div className="mt-20 grid gap-5 md:grid-cols-6">
        <BentoCell p={more[2]} className="md:col-span-3" />
        <BentoCell p={more[0]} className="md:col-span-3" />
        <BentoCell p={more[1]} className="md:col-span-6" tint wide />
      </div>
    </section>
  );
}
