"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; radius: number; opacity: number; fade: number };

const drift = () => (Math.random() - 0.5) * 0.3 || 0.05;

/** Twinkling white dots drifting across a transparent canvas. */
export default function Particles({ density = 1200, minSize = 0.4, maxSize = 1 }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      ({ width, height } = canvas.getBoundingClientRect());
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.scale(ratio, ratio);
      const count = Math.max(10, Math.min(150, Math.round((width * height * density) / 160000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: drift(),
        vy: drift(),
        radius: Math.random() * (maxSize - minSize) + minSize,
        opacity: 0.9 * Math.random() + 0.1,
        fade: (0.01 * Math.random() + 0.005) * (Math.random() > 0.5 ? 1 : -1),
      }));
    };

    const wrap = (value: number, max: number) => (value < 0 ? max : value > max ? 0 : value);

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#FFFFFF";
      for (const p of particles) {
        p.x = wrap(p.x + p.vx, width);
        p.y = wrap(p.y + p.vy, height);
        p.opacity += p.fade;
        if (p.opacity > 1 || p.opacity < 0.1) {
          p.opacity = Math.min(1, Math.max(0.1, p.opacity));
          p.fade = -p.fade;
        }
        context.globalAlpha = p.opacity;
        context.beginPath();
        context.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        context.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [density, minSize, maxSize]);

  return <canvas ref={ref} className="w-full h-full block pointer-events-none" />;
}
