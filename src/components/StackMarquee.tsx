"use client";

import { logos } from "@/lib/site";
import { useT } from "./LangProvider";

// Una sola banda en toda la página: son muchas herramientas que no necesitan atención individual.
export function StackMarquee() {
  const t = useT();
  const row = [...logos, ...logos];
  return (
    <section
      aria-label={t.marquee}
      className="marquee overflow-hidden border-y border-line py-9"
    >
      <ul className="marquee-track flex items-center gap-14 pr-14">
        {row.map((l, i) => (
          <li
            key={`${l.file}-${i}`}
            aria-hidden={i >= logos.length}
            className="flex shrink-0 items-center gap-3 text-ink2"
          >
            <span
              className="logo-mask size-7"
              style={{ ["--src" as string]: `url(/logos/${l.file}.svg)` }}
              role="img"
              aria-label={i < logos.length ? l.name : undefined}
            />
            <span className="sr-only">{i < logos.length ? l.name : ""}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
