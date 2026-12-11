"use client";

import { useT } from "./LangProvider";

export function SkipLink() {
  const t = useT();
  return (
    <a
      href="#contenido"
      className="fixed left-4 top-4 z-[70] -translate-y-20 rounded-full bg-accent px-5 py-2.5 font-medium text-accent-ink transition-transform focus:translate-y-0"
    >
      {t.skip}
    </a>
  );
}
