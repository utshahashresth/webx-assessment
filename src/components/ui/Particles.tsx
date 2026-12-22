"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; radius: number; opacity: number; fade: number };

const drift = () => (Math.random() - 0.5) * 0.3 || 0.05;

/** Twinkling white dots drifting across a transparent canvas. `paused` stops the frame loop while hidden. */
export default function Particles({ density = 1200, minSize = 0.4, maxSize = 1, paused = false }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const resume = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let frame = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const resize = () => {
      // Dots under a pixel wide gain nothing past 2x; 3x phones would fill 2.25x the pixels.
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      // Phone toolbars fire resize while scrolling; only rebuild when the canvas really changed.
      if (particles.length && rect.width === width && rect.height === height) return;
      ({ width, height } = rect);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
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
      if (pausedRef.current) {
        frame = 0;
        return;
      }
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

    resume.current = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      resume.current = () => {};
      window.removeEventListener("resize", resize);
    };
  }, [density, minSize, maxSize]);

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) resume.current();
  }, [paused]);

  return <canvas ref={ref} className="w-full h-full block pointer-events-none" />;
}
