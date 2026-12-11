"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { dict, htmlLang, langs, type Dict, type Lang } from "@/lib/i18n";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };
const LangContext = createContext<Ctx>({ lang: "es", setLang: () => {}, t: dict.es });

const isLang = (v: unknown): v is Lang => typeof v === "string" && (langs as readonly string[]).includes(v);

// Idioma inicial: el guardado, o el del navegador (castellano si no coincide).
function detect(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (isLang(saved)) return saved;
  } catch {}
  const nav = (navigator.language || "es").toLowerCase();
  if (nav.startsWith("ca")) return "va";
  if (nav.startsWith("en")) return "en";
  return "es";
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const apply = () => setLangState(detect());
    apply();
  }, []);

  useEffect(() => {
    document.documentElement.lang = htmlLang[lang];
    document.title = dict[lang].meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", dict[lang].meta.description);
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  }, []);

  return <LangContext.Provider value={{ lang, setLang, t: dict[lang] }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
export const useT = () => useContext(LangContext).t;
