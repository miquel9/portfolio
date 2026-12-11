"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Moon, Sun, Translate } from "@phosphor-icons/react";
import { langLabel, langs } from "@/lib/i18n";
import { site } from "@/lib/site";
import { useLang } from "./LangProvider";

function LangMenu() {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`${t.nav.language}: ${langLabel[lang].name}`}
        onClick={() => setOpen((o) => !o)}
        className="flex h-10 items-center gap-1.5 rounded-full px-3 text-[15px] text-ink2 transition-colors hover:bg-accent-soft hover:text-ink"
      >
        <Translate size={19} />
        <span className="font-medium">{langLabel[lang].code}</span>
      </button>
      {open && (
        <ul className="absolute right-0 top-12 min-w-40 rounded-2xl border border-line bg-surface p-1.5 shadow-[var(--shadow)]">
          {langs.map((l) => (
            <li key={l}>
              <button
                type="button"
                lang={l === "va" ? "ca-valencia" : l}
                onClick={() => {
                  setLang(l);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between gap-4 rounded-xl px-3 py-2 text-left text-[15px] transition-colors hover:bg-accent-soft"
              >
                {langLabel[l].name}
                {l === lang && <Check size={16} className="text-accent" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Nav() {
  const { t } = useLang();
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

  const links = [
    { href: "#proyectos", label: t.nav.projects },
    { href: "#hago", label: t.nav.what },
    { href: "#sobre-mi", label: t.nav.about },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label={t.nav.main}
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
        <div className="flex items-center gap-0.5 sm:gap-1.5">
          <LangMenu />
          <button
            type="button"
            onClick={toggle}
            aria-label={dark ? t.nav.toLight : t.nav.toDark}
            className="grid size-10 place-items-center rounded-full text-ink2 transition-colors hover:bg-accent-soft hover:text-ink"
          >
            {dark ? <Sun size={20} weight="regular" /> : <Moon size={20} weight="regular" />}
          </button>
          <a
            href="#contacto"
            className="rounded-full bg-accent px-5 py-2.5 text-[15px] font-medium text-accent-ink transition-transform active:scale-[0.97]"
          >
            {t.nav.contact}
          </a>
        </div>
      </nav>
    </header>
  );
}
