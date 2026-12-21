"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

export default function ScrollCue({ hidden }: { hidden: boolean }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const [scrolling, setScrolling] = useState(false);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    let idle: ReturnType<typeof setTimeout>;

    const measure = () => {
      const bottom = window.scrollY + window.innerHeight;
      const footer = document.getElementById("footer");
      setAtEnd(bottom >= document.documentElement.scrollHeight - (footer?.offsetHeight ?? 0) - 50);
    };
    const onScroll = () => {
      setScrolling(window.scrollY > 0);
      clearTimeout(idle);
      idle = setTimeout(() => setScrolling(false), 1000);
      measure();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    const first = setTimeout(measure, 100);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      clearTimeout(idle);
      clearTimeout(first);
    };
  }, [pathname]);

  const invisible = hidden || scrolling || atEnd || pathname === "/contact" || pathname === "/gallery";

  useEffect(() => {
    gsap.to(ref.current, {
      opacity: invisible ? 0 : 1,
      duration: invisible ? 0.3 : 0.5,
      ease: invisible ? "power2.inOut" : "power2.out",
      overwrite: true,
    });
  }, [invisible]);

  return (
    <div ref={ref} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-100 flex flex-col items-center gap-2 pointer-events-none opacity-0 mix-blend-difference">
      <svg viewBox="0 0 40 65" fill="none" strokeWidth="1.5" className="w-10 h-[65px]" aria-hidden="true">
        <path d="M 20,2 L 8,9 L 8,23 L 20,30 L 32,23 L 32,9 Z M 20,30 L 20,60" className="stroke-white/50" strokeWidth="1" />
        <path d="M 20,2 L 8,9 L 8,23 L 20,30 L 20,60" className="stroke-secondary scroll-beam" strokeLinecap="round" />
        <path d="M 20,2 L 32,9 L 32,23 L 20,30 L 20,60" className="stroke-secondary scroll-beam" strokeLinecap="round" />
      </svg>
      <span className="text-white text-[3vw] md:text-[1.4vw] xl:text-[0.6vw] tracking-[0.25em] uppercase -mt-2">Scroll Down</span>
    </div>
  );
}
