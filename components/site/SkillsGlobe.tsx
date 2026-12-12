"use client";
import { useEffect, useRef } from "react";
import type { Skill } from "@/types/portfolio";

/**
 * Interactive 3D tag-sphere of skills.
 * - Slow auto-rotation; drag (mouse/touch) to spin it, with inertia.
 * - Pure DOM + transforms in one rAF loop (no React re-renders, no canvas libs).
 * - Pauses when off-screen; static when the user prefers reduced motion.
 */
export default function SkillsGlobe({ skills }: { skills: Skill[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const n = skills.length;
    // Even distribution on a sphere (Fibonacci lattice)
    const pts = skills.map((_, i) => {
      const y = 1 - (i / (n - 1 || 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = Math.PI * (3 - Math.sqrt(5)) * i;
      return { x: Math.cos(t) * r, y, z: Math.sin(t) * r };
    });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const calcR = () => el.clientWidth * (el.clientWidth < 480 ? 0.31 : 0.4);
    let radius = calcR();
    let rotX = 0.3, rotY = 0;
    let velX = 0, velY = reduce ? 0 : 0.0035; // radians / frame
    const AUTO = reduce ? 0 : 0.0035;
    let dragging = false, lastX = 0, lastY = 0;
    let visible = false, raf = 0;

    const render = () => {
      const cx = Math.cos(rotX), sx = Math.sin(rotX), cy = Math.cos(rotY), sy = Math.sin(rotY);
      for (let i = 0; i < n; i++) {
        const node = items.current[i];
        if (!node) continue;
        const p = pts[i];
        // rotate around Y then X
        const x1 = p.x * cy + p.z * sy;
        const z1 = -p.x * sy + p.z * cy;
        const y2 = p.y * cx - z1 * sx;
        const z2 = p.y * sx + z1 * cx;
        const depth = (z2 + 1) / 2; // 0 back … 1 front
        const scale = 0.55 + depth * 0.6;
        node.style.transform = `translate3d(${x1 * radius}px, ${y2 * radius}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        node.style.opacity = (0.18 + depth * 0.82).toFixed(3);
        node.style.zIndex = String(Math.round(depth * 100));
        node.style.filter = depth < 0.35 ? "blur(1px)" : "";
      }
    };

    const tick = () => {
      if (!dragging) {
        // ease back toward gentle auto-rotation
        velY += (AUTO - velY) * 0.02;
        velX *= 0.95;
      }
      rotY += velY;
      rotX = Math.max(-1.2, Math.min(1.2, rotX + velX));
      render();
      if (visible) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!visible) {
        visible = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      visible = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { rootMargin: "100px" });
    io.observe(el);
    const ro = new ResizeObserver(() => {
      radius = calcR();
      render();
    });
    ro.observe(el);

    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.006;
      velX = -dy * 0.006;
      rotY += velY;
      rotX = Math.max(-1.2, Math.min(1.2, rotX + velX));
      if (!visible) render();
    };
    const up = (e: PointerEvent) => {
      dragging = false;
      el.style.cursor = "grab";
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);

    render();
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [skills]);

  return (
    <div
      ref={wrap}
      className="relative mx-auto aspect-square w-full max-w-[520px] cursor-grab select-none [touch-action:pan-y]"
      role="img"
      aria-label={`Interactive globe of skills: ${skills.map((s) => s.name).join(", ")}`}
    >
      {/* globe shell */}
      <div aria-hidden className="absolute inset-[8%] rounded-full border border-line bg-[radial-gradient(circle_at_35%_30%,rgb(var(--accent)/0.10),transparent_60%)]" />
      <div aria-hidden className="absolute inset-[8%] rounded-full [background:repeating-radial-gradient(circle_at_center,transparent_0,transparent_38px,var(--grid)_39px,transparent_40px)] opacity-70" />
      <div aria-hidden className="absolute left-1/2 top-[8%] h-[84%] w-[40%] -translate-x-1/2 rounded-[50%] border border-line opacity-60" />
      <div aria-hidden className="absolute left-[8%] top-1/2 h-[30%] w-[84%] -translate-y-1/2 rounded-[50%] border border-line opacity-60" />

      <ul className="absolute left-1/2 top-1/2 h-0 w-0">
        {skills.map((s, i) => (
          <li
            key={s.id}
            ref={(node) => {
              items.current[i] = node;
            }}
            className="group absolute left-0 top-0 whitespace-nowrap will-change-transform"
          >
            <span className="flex items-center gap-1.5 rounded-md border border-line bg-surface/90 py-1 pl-1 pr-2.5 text-[11px] font-medium sm:text-[13px] text-fg shadow-sm transition-[transform,box-shadow,border-color] duration-200 group-hover:scale-125 group-hover:border-accent/50 group-hover:shadow-lg">
              {s.icon ? (
                <span className="grid place-items-center h-4 w-4 sm:h-5 sm:w-5 rounded-[4px] bg-white p-[2px] ring-1 ring-black/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.icon} alt="" width={16} height={16} loading="lazy" draggable={false} className="h-full w-full object-contain" />
                </span>
              ) : (
                <span className="grid h-4 w-4 sm:h-5 sm:w-5 place-items-center rounded-[4px] bg-accent/15 font-mono text-[10px] font-semibold text-accent">
                  {s.name[0]}
                </span>
              )}
              {s.name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
