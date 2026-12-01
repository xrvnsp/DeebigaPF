import { useEffect, useRef } from "react";

interface Dot {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface DotGridProps {
  dotSize?: number;
  gap?: number;
  baseColor?: string;
  activeColor?: string;
  proximity?: number;
  className?: string;
}

export function DotGrid({
  dotSize = 2.2,
  gap = 28,
  baseColor = "rgba(15, 118, 110, 0.16)",
  activeColor = "#14b8a6",
  proximity = 115,
  className = "",
}: DotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let rafId = 0;

    const pointer = { x: -9999, y: -9999, active: false };

    const buildGrid = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      const offsetX = (width - (cols - 1) * gap) / 2;
      const offsetY = (height - (rows - 1) * gap) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * gap;
          const y = offsetY + r * gap;
          dots.push({ baseX: x, baseY: y, x, y, vx: 0, vy: 0 });
        }
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = baseColor;
      for (const dot of dots) {
        ctx.beginPath();
        ctx.arc(dot.baseX, dot.baseY, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const dot of dots) {
        let influence = 0;
        if (pointer.active) {
          const dx = dot.baseX - pointer.x;
          const dy = dot.baseY - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < proximity && dist > 0.001) {
            influence = 1 - dist / proximity;
            const push = influence * 9;
            const targetX = dot.baseX + (dx / dist) * push;
            const targetY = dot.baseY + (dy / dist) * push;
            dot.vx += (targetX - dot.x) * 0.14;
            dot.vy += (targetY - dot.y) * 0.14;
          } else {
            dot.vx += (dot.baseX - dot.x) * 0.12;
            dot.vy += (dot.baseY - dot.y) * 0.12;
          }
        } else {
          dot.vx += (dot.baseX - dot.x) * 0.12;
          dot.vy += (dot.baseY - dot.y) * 0.12;
        }

        dot.vx *= 0.78;
        dot.vy *= 0.78;
        dot.x += dot.vx;
        dot.y += dot.vy;

        ctx.beginPath();
        const radius = dotSize + influence * 1.4;
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        if (influence > 0.12) {
          ctx.fillStyle = activeColor;
          ctx.globalAlpha = 0.28 + influence * 0.55;
        } else {
          ctx.fillStyle = baseColor;
          ctx.globalAlpha = 1;
        }
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(render);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handleResize = () => {
      buildGrid();
      if (reducedMotion) drawStatic();
    };

    buildGrid();

    if (reducedMotion) {
      drawStatic();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [dotSize, gap, baseColor, activeColor, proximity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`dot-grid-canvas no-print ${className}`.trim()}
    />
  );
}
