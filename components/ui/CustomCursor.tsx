"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

type Sparkle = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  rotSpeed: number;
  born: number;
  lifetime: number;
  type: "star" | "dot";
};

let _sparkleId = 0;

export default function CustomCursor() {
  const { isLight } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posRef = useRef({ x: -9999, y: -9999 });
  const prevPos = useRef({ x: -9999, y: -9999 });
  const sparkles = useRef<Sparkle[]>([]);
  const rafId = useRef<number>(0);
  const cursorRef = useRef<HTMLDivElement>(null);
  const currPos = useRef({ x: -9999, y: -9999 });
  const hovering = useRef(false);
  const rotRef = useRef(0);

  const LIGHT_COLORS = ["#B8DF8B", "#FF68F4", "#EFF0A2", "#0059FF", "#1B91F1"];
  const DARK_COLORS = ["#EFF0A2", "#E89EF5", "#5FC8FF", "#CEF0A6", "#8FA8FF"];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    const cfg = isLight
      ? { maxCount: 6, sizeBase: 3, sizeMul: 3, speedMul: 0.9, alphaMax: 0.45, lifetime: [550, 700] as [number,number], gravity: 0.022, spread: 9 }
      : { maxCount: 4, sizeBase: 3, sizeMul: 3, speedMul: 0.9, alphaMax: 0.9, lifetime: [650, 800] as [number,number], gravity: 0.028, spread: 7 };

    function onMove(e: MouseEvent) {
      prevPos.current = { ...posRef.current };
      posRef.current = { x: e.clientX, y: e.clientY };

      const dx = posRef.current.x - prevPos.current.x;
      const dy = posRef.current.y - prevPos.current.y;
      const speed = Math.sqrt(dx * dx + dy * dy);
      const count = Math.min(Math.floor(speed * 0.14) + 1, cfg.maxCount);
      const colors = isLight ? LIGHT_COLORS : DARK_COLORS;

      for (let i = 0; i < count; i++) {
        const isStar = Math.random() > 0.42;
        const size = cfg.sizeBase + Math.random() * cfg.sizeMul;
        const angle = Math.random() * Math.PI * 2;
        const spd = (0.3 + Math.random() * 0.9) * cfg.speedMul;
        sparkles.current.push({
          id: _sparkleId++,
          x: posRef.current.x + (Math.random() - 0.5) * cfg.spread,
          y: posRef.current.y + (Math.random() - 0.5) * cfg.spread,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd - 0.3,
          size,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.12,
          born: performance.now(),
          lifetime: cfg.lifetime[0] + Math.random() * (cfg.lifetime[1] - cfg.lifetime[0]),
          type: isStar ? "star" : "dot",
        });
      }
    }

    function onEnter() { hovering.current = true; }
    function onLeave() { hovering.current = false; }

    // Attach to interactive elements — MutationObserver picks up dynamically added ones
    function attachHoverListeners() {
      document.querySelectorAll("a,button,[data-cursor]").forEach(el => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    }
    attachHoverListeners();

    const observer = new MutationObserver(attachHoverListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("mousemove", onMove);

    function draw4Star(ctx: CanvasRenderingContext2D, cx: number, cy: number, outerR: number, rotation: number) {
      const inner = outerR * 0.22;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const angle = rotation + (i * Math.PI) / 4;
        const r = i % 2 === 0 ? outerR : inner;
        const px = cx + Math.cos(angle) * r;
        const py = cy + Math.sin(angle) * r;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function loop(now: number) {
      const ctx = canvas!.getContext("2d")!;
      ctx.clearRect(0, 0, canvas!.width, canvas!.height);

      sparkles.current = sparkles.current.filter(s => now - s.born < s.lifetime);

      for (const s of sparkles.current) {
        const age = now - s.born;
        const t = age / s.lifetime;
        const fade = (1 - t) * (1 - t) * (1 - t);
        const alpha = fade * cfg.alphaMax;
        const scale = 1 - t * 0.55;
        const drawSize = s.size * scale;

        s.vy += cfg.gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.rotation += s.rotSpeed;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.shadowColor = isLight ? "#E7E8CA" : s.color;
        ctx.shadowBlur = drawSize * (isLight ? 5.8 : 2.8);

        if (s.type === "star") {
          draw4Star(ctx, s.x, s.y, drawSize, s.rotation);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, drawSize, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      currPos.current.x += (posRef.current.x - currPos.current.x) * 0.6;
      currPos.current.y += (posRef.current.y - currPos.current.y) * 0.6;
      rotRef.current += hovering.current ? 3 : 0.4;

      const el = cursorRef.current;
      if (el) {
        const s = hovering.current ? 1.2 : 1;
        el.style.transform = `translate(${currPos.current.x - 18}px, ${currPos.current.y - 18}px) rotate(${rotRef.current}deg) scale(${s})`;
        el.style.opacity = currPos.current.x < -100 ? "0" : "1";
      }

      rafId.current = requestAnimationFrame(loop);
    }

    rafId.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLight]);

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed", inset: 0, zIndex: 99998,
          pointerEvents: "none", willChange: "transform",
        }}
      />
      <div
        ref={cursorRef}
        style={{
          position: "fixed", top: 0, left: 0, zIndex: 99999,
          width: 36, height: 36,
          pointerEvents: "none", willChange: "transform",
          mixBlendMode: "exclusion",
        }}
      >
        <svg width="36" height="36" viewBox="-18 -18 36 36" style={{ display: "block", overflow: "visible" }}>
          <path
            d="M 0,-13 C 0,-4 -4,0 -13,0 C -4,0 0,4 0,13 C 0,4 4,0 13,0 C 4,0 0,-4 0,-13 Z"
            fill="#FFFFF0"
          />
        </svg>
      </div>
    </>
  );
}
