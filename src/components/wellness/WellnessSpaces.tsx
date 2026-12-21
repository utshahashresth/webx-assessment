"use client";

import { motion, useMotionValue, useMotionValueEvent } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { wellnessSpaces } from "@/data/wellness";

const looped = [...wellnessSpaces, ...wellnessSpaces, ...wellnessSpaces];

/** Three copies of the strip; dragging past the middle one jumps back by a copy, so it never ends. */
export default function WellnessSpaces() {
  const strip = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [copyWidth, setCopyWidth] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!strip.current) return;
      const width = strip.current.scrollWidth / 3;
      setCopyWidth(width);
      x.set(-width);
    };
    const timer = setTimeout(measure, 200);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", measure);
    };
  }, [x]);

  useMotionValueEvent(x, "change", (value) => {
    if (copyWidth === 0) return;
    if (value > -copyWidth) x.set(value - copyWidth);
    else if (value < -2 * copyWidth) x.set(value + copyWidth);
  });

  return (
    <section className="overflow-hidden px-0">
      <h2 className="mb-12 pad-x text-center text-[10vw] md:text-[7vw] xl:text-[4vw] text-zinc-900 leading-[0.9]">Wellness Spaces</h2>
      <div className="w-full overflow-x-hidden cursor-grab active:cursor-grabbing">
        <motion.div ref={strip} drag="x" style={{ x }} className="flex gap-8 xl:gap-16 w-max items-center">
          {looped.map((src, i) => (
            <div key={i} className={`relative w-[280px] sm:w-[350px] md:w-[400px] xl:w-[30vw] overflow-hidden bg-zinc-900 ${i % 2 === 0 ? "aspect-square" : "aspect-4/5"}`}>
              <Image src={src} alt={`wellness-image-${i + 1}`} fill className="object-cover object-center pointer-events-none" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
