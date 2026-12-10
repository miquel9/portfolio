"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost";
  icon?: "out" | "down";
};

// Botón magnético: se acerca al cursor y la flecha interior se desplaza en diagonal.
// Los valores van por motion values, fuera del render de React.
export function Cta({ href, children, variant = "solid", icon = "out" }: Props) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.32);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = icon === "down" ? ArrowDown : ArrowUpRight;
  const tone =
    variant === "solid"
      ? "bg-accent text-accent-ink"
      : "border border-line text-ink hover:border-ink";
  const island =
    variant === "solid" ? "bg-accent-ink/15" : "bg-accent-soft text-accent";

  return (
    <motion.a
      href={href}
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ x: sx, y: sy }}
      className={`group inline-flex items-center gap-4 rounded-full py-2 pl-7 pr-2 font-medium transition-[background-color,border-color,transform] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.97] ${tone}`}
    >
      {children}
      <span
        className={`grid size-10 place-items-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          icon === "down"
            ? "group-hover:translate-y-0.5"
            : "group-hover:-translate-y-px group-hover:translate-x-0.5"
        } ${island}`}
      >
        <Icon size={18} />
      </span>
    </motion.a>
  );
}
