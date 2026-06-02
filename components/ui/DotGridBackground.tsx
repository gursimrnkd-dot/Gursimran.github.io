"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

export default function DotGridBackground() {
  const { isLight } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const rafRef = useRef<number>(0);

  // Own the mouse listener internally — no prop drilling needed
  useEffect(() => {
    function onMove(e: MouseEvent) {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    }
    function onLeave() {
      mouseRef.current = { x: -9999, y: -9999 };
    }
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    const SP = 30, R = 1.7, BASE = 0.07, GR = 150, GM = 0.75;
    let dots: { x: number; y: number }[] = [];

    function build() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
      dots = [];
      for (let r = 0; r <= Math.ceil(canvas!.height / SP) + 1; r++)
        for (let c = 0; c <= Math.ceil(canvas!.width / SP) + 1; c++)
          dots.push({ x: c * SP, y: r * SP });
    }

    build();
    window.addEventListener("resize", build);

    function draw() {
      ctx.clearRect(0, 0, canvas!.width, canvas!.height);
      const baseRgb = isLight ? "0,0,0" : "255,255,255";
      const accentHex = isLight ? "0059FF" : "EFF0A2";
      const ar = parseInt(accentHex.slice(0, 2), 16);
      const ag = parseInt(accentHex.slice(2, 4), 16);
      const ab = parseInt(accentHex.slice(4, 6), 16);
      const { x: mx, y: my } = mouseRef.current;

      for (const d of dots) {
        const dist = Math.hypot(d.x - mx, d.y - my);
        if (dist < GR) {
          const tt = 1 - dist / GR;
          const blend = tt * tt;
          const op = BASE + (GM - BASE) * blend;
          ctx.beginPath();
          ctx.arc(d.x, d.y, R, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${ar},${ag},${ab},${op})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(d.x, d.y, R, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${baseRgb},${BASE})`;
          ctx.fill();
        }
      }
      rafRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", build);
    };
  }, [isLight]);

  return (
    <>
      {/* Dot grid canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 0,
          pointerEvents: "none",
        }}
      />
      {/* Center radial highlight - disabled for now, can be re-enabled if desired
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(255,255,240,0.04) 0%, transparent 70%)",
        }}
      />
      */}

      {/* Vignette */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 2,
          pointerEvents: "none",
          background: isLight
            ? "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(231,232,202,0.65) 100%)"
            : "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 50%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </>
  );
}
