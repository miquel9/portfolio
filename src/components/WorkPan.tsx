"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { moreMedia, stacks } from "@/lib/site";
import { useT } from "./LangProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
  Las tres herramientas pasan en horizontal mientras la sección queda fija:
  el scroll vertical se convierte en recorrido, como hojear una carpeta.
  En móvil o con movimiento reducido es un carril normal con scroll táctil.
*/
export function WorkPan() {
  const t = useT();
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => Math.max(0, el.scrollWidth - window.innerWidth);
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        gsap.fromTo(
          bar.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: () => `+=${distance()}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-label={t.more.heading}
      className="relative overflow-hidden md:flex md:min-h-[100dvh] md:flex-col md:justify-center"
    >
      <div
        ref={track}
        className="flex snap-x snap-mandatory items-center gap-8 overflow-x-auto px-5 py-20 md:gap-16 md:overflow-visible md:px-[8vw] md:py-0 [scrollbar-width:none]"
      >
        <div className="w-[70vw] shrink-0 snap-start md:w-[26vw]">
          <h2 className="font-display text-[clamp(2.6rem,5.2vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
            {t.more.heading}
          </h2>
          <p className="mt-5 max-w-[26ch] text-lg text-ink2">
            {t.more.sub}
          </p>
        </div>

        {moreMedia.map((m) => {
          const p = t.more[m.id];
          return (
          <article key={m.id} className="w-[82vw] shrink-0 snap-center md:w-[52vw] md:max-w-[880px]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--r-surface)] border border-line bg-bg2">
              <Image
                src={m.image}
                quality={90}
                alt={p.alt}
                fill
                sizes="(min-width: 768px) 52vw, 82vw"
                className="object-contain p-6"
              />
            </div>
            <div className="mt-6 grid gap-x-10 gap-y-2 md:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="text-ink2">{p.status}</p>
                <h3 className="font-display mt-1 text-3xl font-semibold leading-[1.05] tracking-[-0.03em]">{p.title}</h3>
              </div>
              <div>
                <p className="text-ink2">{p.summary}</p>
                <p className="mt-3 font-mono text-sm text-accent">{stacks[m.id].join("  /  ")}</p>
              </div>
            </div>
          </article>
          );
        })}
        <div className="w-4 shrink-0 md:w-[8vw]" aria-hidden="true" />
      </div>

      <div className="absolute inset-x-5 bottom-8 hidden h-px bg-line md:block md:inset-x-[8vw]" aria-hidden="true">
        <div ref={bar} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
      </div>
    </section>
  );
}
