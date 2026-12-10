"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "@phosphor-icons/react";
import { site } from "@/lib/site";

const links = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#hago", label: "Qué hago" },
  { href: "#sobre-mi", label: "Sobre mí" },
];

export function Nav() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const el = document.documentElement;
    const sync = () =>
      setDark(
        el.dataset.theme === "dark" ||
          (!el.dataset.theme && window.matchMedia("(prefers-color-scheme: dark)").matches),
      );
    sync();
  }, []);

  const toggle = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setDark(!dark);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Principal"
        className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-line bg-bg/80 pl-5 pr-2 backdrop-blur-xl"
      >
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          {site.name}
        </a>
        <ul className="hidden items-center gap-8 text-[15px] text-ink2 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggle}
            aria-label={dark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
            className="grid size-10 place-items-center rounded-full text-ink2 transition-colors hover:bg-accent-soft hover:text-ink"
          >
            {dark ? <Sun size={20} weight="regular" /> : <Moon size={20} weight="regular" />}
          </button>
          <a
            href="#contacto"
            className="rounded-full bg-accent px-5 py-2.5 text-[15px] font-medium text-accent-ink transition-transform active:scale-[0.97]"
          >
            Escríbeme
          </a>
        </div>
      </nav>
    </header>
  );
}
