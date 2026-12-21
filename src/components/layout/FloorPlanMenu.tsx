"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { floorPlan, floorPlanWalls } from "@/data/navigation";
import { useSmallerDevice } from "@/hooks/useSmallerDevice";

export default function FloorPlanMenu({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const small = useSmallerDevice();
  const [hovered, setHovered] = useState<string | null>(null);
  const hoveredRoom = floorPlan.find((room) => room.id === hovered);

  const visit = (href: string) => {
    router.push(href);
    onClose();
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-black overflow-hidden">
      <div className="relative w-[95vw] h-[80vh] md:w-[90vw] md:h-[80vh] xl:w-[80vw] xl:h-[80vh]">
        <svg viewBox={small ? "-5 -5 600 1170" : "-5 -5 1152 600"} className="w-full h-full">
          <g transform={small ? "translate(-272.5, 285) rotate(90, 567.5, 295)" : undefined}>
            <path d={floorPlanWalls} stroke="#ffffff" strokeWidth="1" fill="none" className="opacity-40" />
            {floorPlan.map((room) => {
              const active = room.id === hovered;
              const [labelX, labelY] = room.label;
              return (
                <g
                  key={room.id}
                  role="link"
                  tabIndex={0}
                  aria-label={room.name}
                  className="cursor-pointer outline-none"
                  onMouseEnter={() => setHovered(room.id)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(room.id)}
                  onBlur={() => setHovered(null)}
                  onClick={() => visit(room.href)}
                  onKeyDown={(event) => event.key === "Enter" && visit(room.href)}
                >
                  <motion.rect
                    x={room.x}
                    y={room.y}
                    width={room.w}
                    height={room.h}
                    strokeWidth="1"
                    initial={{ fill: "rgba(255, 255, 255, 0.5)" }}
                    animate={{
                      fill: active ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0)",
                      stroke: active ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0.6)",
                    }}
                    transition={{ duration: 0.3 }}
                  />
                  <text
                    x={labelX}
                    y={labelY}
                    transform={small ? `rotate(-90, ${labelX}, ${labelY})` : undefined}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="pointer-events-none select-none uppercase font-medium transition-all duration-300"
                    style={{ opacity: active ? 1 : 0.4, fill: active ? "var(--secondary)" : "#ffffff", fontSize: small ? 22 : "0.8vw", letterSpacing: "0.1em" }}
                  >
                    {small && room.lines
                      ? room.lines.map((line, i) => (
                          <tspan key={line} x={labelX} dy={i === 0 ? "-0.5em" : "1.2em"}>
                            {line}
                          </tspan>
                        ))
                      : room.name}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      <AnimatePresence>
        {hoveredRoom && (
          <motion.div
            key="exploring"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none whitespace-nowrap"
          >
            <span className="text-secondary text-[4vw] md:text-[2vw] xl:text-[1vw] tracking-[0.2em] uppercase">Exploring: {hoveredRoom.name}</span>
          </motion.div>
        )}
      </AnimatePresence>
      <p className="absolute bottom-0 md:bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-white/60 text-[3vw] md:text-[1.6vw] xl:text-[0.6vw] uppercase tracking-widest">
        {small ? "Tap" : "Click"} on room to navigate to that page
      </p>
    </div>
  );
}
