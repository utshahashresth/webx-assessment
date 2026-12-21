"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

type ParallaxImageProps = { src: string; alt: string; className: string; /** Travel in percent; the image is oversized to match. */ amount: number; priority?: boolean };

export default function ParallaxImage({ src, alt, className, amount, priority = false }: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);

  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`}>
      <motion.div style={{ y, top: `-${amount}%`, height: `${100 + amount * 2}%` }} className="absolute left-0 w-full will-change-transform">
        <Image src={src} alt={alt} fill className="object-cover object-center" priority={priority} />
      </motion.div>
    </div>
  );
}
