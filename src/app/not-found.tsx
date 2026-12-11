"use client";

import Link from "next/link";
import { useT } from "@/components/LangProvider";

export default function NotFound() {
  const t = useT();
  return (
    <main className="mx-auto grid min-h-dvh max-w-6xl content-center px-5">
      <h1 className="font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
        {t.notFound.title}
      </h1>
      <Link href="/" className="mt-8 w-fit rounded-full bg-accent px-7 py-3.5 font-medium text-accent-ink">
        {t.notFound.back}
      </Link>
    </main>
  );
}
