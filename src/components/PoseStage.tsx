"use client";

import { useEffect, useRef } from "react";

/*
  Demo de teleoperación (la idea de Kinema Nexus):
  a la izquierda, un operador cuyo brazo sigue el cursor con cinemática inversa;
  a la derecha, un brazo robótico que repite el mismo punto con retardo y que
  se detiene en el límite de la mesa. Todo se dibuja en un canvas y los datos se
  escriben directamente en el DOM, sin pasar por el estado de React.
*/

type Pt = { x: number; y: number };

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function solve(a: Pt, t: Pt, l1: number, l2: number, preferLow: boolean, leftmost = false) {
  const dx = t.x - a.x;
  const dy = t.y - a.y;
  const d = clamp(Math.hypot(dx, dy), Math.abs(l1 - l2) + 1, l1 + l2 - 1);
  const ang = Math.atan2(dy, dx);
  const k = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const c1 = { x: a.x + Math.cos(ang + k) * l1, y: a.y + Math.sin(ang + k) * l1 };
  const c2 = { x: a.x + Math.cos(ang - k) * l1, y: a.y + Math.sin(ang - k) * l1 };
  const elbow = leftmost ? (c1.x < c2.x ? c1 : c2) : preferLow ? (c1.y > c2.y ? c1 : c2) : c1.y < c2.y ? c1 : c2;
  const end = { x: a.x + Math.cos(ang) * d, y: a.y + Math.sin(ang) * d };
  const inner = Math.acos(clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1));
  return { elbow, end, inner };
}

export function PoseStage() {
  const wrap = useRef<HTMLDivElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const elbowOut = useRef<HTMLSpanElement>(null);
  const shoulderOut = useRef<HTMLSpanElement>(null);
  const robotOut = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = cvs.current;
    const box = wrap.current;
    if (!canvas || !box) return;
    const maybeCtx = canvas.getContext("2d");
    if (!maybeCtx) return;
    const ctx: CanvasRenderingContext2D = maybeCtx;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let lastMove = -1e9;
    let frame = 0;
    const pointer: Pt = { x: 0, y: 0 };
    const robotTarget: Pt = { x: 0, y: 0 };
    let ink = "#0d1424";
    let ink2 = "#4a5470";
    let accent = "#2845e0";
    let surface = "#f7f8fb";

    const readColors = () => {
      const s = getComputedStyle(document.documentElement);
      ink = s.getPropertyValue("--ink").trim() || ink;
      ink2 = s.getPropertyValue("--ink-2").trim() || ink2;
      accent = s.getPropertyValue("--accent").trim() || accent;
      surface = s.getPropertyValue("--surface").trim() || surface;
    };

    const resize = () => {
      const r = box.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(performance.now(), 0);
    };

    const ring = (p: Pt, r: number, filled = false) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = surface;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = accent;
      ctx.stroke();
      if (filled) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
      }
    };

    function draw(now: number, dt: number) {
      if (frame++ % 90 === 0) readColors();
      const u = h * 0.9;
      const hum = { cx: w * 0.3, sy: h * 0.5 };
      const tableY = h * 0.84;
      const base = { x: w * 0.8, y: tableY };

      // Objetivo: el cursor si se movió hace poco; si no, un movimiento lento propio.
      const live = now - lastMove < 2800;
      const idle: Pt = {
        x: w * 0.58 + Math.sin(now * 0.0008) * w * 0.12,
        y: h * 0.52 + Math.sin(now * 0.0013) * h * 0.2,
      };
      const goal = live ? pointer : idle;

      ctx.clearRect(0, 0, w, h);

      // Mesa y límite de seguridad
      ctx.save();
      ctx.strokeStyle = ink2;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(w * 0.52, tableY);
      ctx.lineTo(w, tableY);
      ctx.stroke();
      ctx.setLineDash([5, 6]);
      ctx.strokeStyle = accent;
      ctx.beginPath();
      ctx.moveTo(w * 0.52, tableY - 16);
      ctx.lineTo(w, tableY - 16);
      ctx.stroke();
      ctx.restore();

      // Operador: torso y cabeza como guía, brazos como esqueleto
      const sh = { x: hum.cx + 0.15 * u, y: hum.sy };
      const shL = { x: hum.cx - 0.15 * u, y: hum.sy };
      const breath = Math.sin(now * 0.002) * 2;

      ctx.save();
      ctx.strokeStyle = ink2;
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(hum.cx, hum.sy - 0.2 * u + breath, 0.07 * u, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(hum.cx, hum.sy - 0.13 * u + breath);
      ctx.lineTo(hum.cx, hum.sy);
      ctx.moveTo(shL.x, shL.y);
      ctx.lineTo(sh.x, sh.y);
      ctx.moveTo(hum.cx - 0.1 * u, hum.sy + 0.4 * u);
      ctx.lineTo(hum.cx - 0.07 * u, hum.sy + 0.05 * u);
      ctx.lineTo(hum.cx + 0.07 * u, hum.sy + 0.05 * u);
      ctx.lineTo(hum.cx + 0.1 * u, hum.sy + 0.4 * u);
      ctx.stroke();
      ctx.restore();

      const L1 = 0.27 * u;
      const L2 = 0.25 * u;
      const arm = solve(sh, goal, L1, L2, true);
      const rest = solve(
        shL,
        { x: shL.x - 0.02 * u + Math.sin(now * 0.0015) * 3, y: shL.y + 0.44 * u },
        L1,
        L2,
        true,
        true,
      );

      ctx.save();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.moveTo(shL.x, shL.y);
      ctx.lineTo(rest.elbow.x, rest.elbow.y);
      ctx.lineTo(rest.end.x, rest.end.y);
      ctx.moveTo(sh.x, sh.y);
      ctx.lineTo(arm.elbow.x, arm.elbow.y);
      ctx.lineTo(arm.end.x, arm.end.y);
      ctx.stroke();
      ctx.restore();
      [shL, sh, rest.elbow, rest.end, arm.elbow, arm.end].forEach((p, i) =>
        ring(p, i === 0 || i === 1 ? 7 : 6, i >= 4),
      );

      // Marco de detección alrededor del operador
      const bx = hum.cx - 0.3 * u;
      const by = hum.sy - 0.32 * u;
      const bw = 0.6 * u + 0.1 * u;
      const bh = 0.78 * u;
      ctx.save();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      const c = 14;
      ctx.beginPath();
      ctx.moveTo(bx, by + c);
      ctx.lineTo(bx, by);
      ctx.lineTo(bx + c, by);
      ctx.moveTo(bx + bw - c, by);
      ctx.lineTo(bx + bw, by);
      ctx.lineTo(bx + bw, by + c);
      ctx.moveTo(bx + bw, by + bh - c);
      ctx.lineTo(bx + bw, by + bh);
      ctx.lineTo(bx + bw - c, by + bh);
      ctx.moveTo(bx + c, by + bh);
      ctx.lineTo(bx, by + bh);
      ctx.lineTo(bx, by + bh - c);
      ctx.stroke();
      ctx.restore();

      // Robot: sigue al mismo punto con retardo y respeta el límite de la mesa
      const k = 1 - Math.pow(0.001, dt / 1000);
      robotTarget.x += (goal.x - robotTarget.x) * k;
      robotTarget.y += (goal.y - robotTarget.y) * k;
      const limitY = tableY - 16;
      const blocked = robotTarget.y > limitY;
      const rt = { x: robotTarget.x, y: Math.min(robotTarget.y, limitY) };
      const shoulderR = { x: base.x, y: base.y - 0.1 * u };
      const rl1 = 0.3 * u;
      const rl2 = 0.26 * u;
      const rb = solve(shoulderR, rt, rl1, rl2, false);

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = ink;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(base.x, base.y);
      ctx.lineTo(shoulderR.x, shoulderR.y);
      ctx.stroke();
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.moveTo(shoulderR.x, shoulderR.y);
      ctx.lineTo(rb.elbow.x, rb.elbow.y);
      ctx.stroke();
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(rb.elbow.x, rb.elbow.y);
      ctx.lineTo(rb.end.x, rb.end.y);
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.fillRect(base.x - 0.07 * u, base.y - 6, 0.14 * u, 6);
      ctx.restore();
      [shoulderR, rb.elbow].forEach((p) => ring(p, 7));
      ring(rb.end, 6, true);

      // Etiquetas
      ctx.font = `500 12px ${getComputedStyle(document.body).getPropertyValue("--font-data") || "monospace"}, ui-monospace, monospace`;
      ctx.fillStyle = accent;
      ctx.fillText("operador", bx + 2, by - 8);
      ctx.fillStyle = ink2;
      ctx.fillText("mesa", w - 44, tableY + 18);
      ctx.fillText("UR5 en simulación", base.x - 0.2 * u, base.y + 18);

      if (elbowOut.current) elbowOut.current.textContent = `${Math.round((arm.inner * 180) / Math.PI)}°`;
      if (shoulderOut.current) {
        const a = Math.atan2(arm.elbow.y - sh.y, arm.elbow.x - sh.x);
        shoulderOut.current.textContent = `${Math.round(Math.abs(((a - Math.PI / 2) * 180) / Math.PI))}°`;
      }
      if (robotOut.current) {
        robotOut.current.textContent = blocked ? "límite de mesa" : "libre";
        robotOut.current.style.color = blocked ? "var(--accent)" : "";
      }
    }

    const loop = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      if (visible) draw(now, dt);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      lastMove = performance.now();
    };

    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting), { threshold: 0.05 });
    io.observe(box);
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    resize();
    readColors();
    robotTarget.x = w * 0.58;
    robotTarget.y = h * 0.52;

    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      raf = requestAnimationFrame(loop);
    } else {
      draw(performance.now(), 0);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <div
      ref={wrap}
      className="relative h-[min(68dvh,560px)] min-h-[340px] w-full overflow-hidden rounded-[var(--r-surface)] border border-line bg-surface"
      style={{ boxShadow: "var(--shadow)" }}
    >
      <canvas ref={cvs} className="absolute inset-0 h-full w-full" role="img" aria-label="Demostración: un brazo humano sigue el cursor y un brazo robótico repite el movimiento sin cruzar el límite de la mesa" />
      <dl className="pointer-events-none absolute left-4 top-4 grid grid-cols-[auto_auto] gap-x-4 gap-y-0.5 font-mono text-[13px] text-ink2" aria-hidden="true">
        <dt>codo</dt>
        <dd ref={elbowOut} className="text-ink">0°</dd>
        <dt>hombro</dt>
        <dd ref={shoulderOut} className="text-ink">0°</dd>
        <dt>robot</dt>
        <dd ref={robotOut} className="text-ink">libre</dd>
      </dl>
    </div>
  );
}
