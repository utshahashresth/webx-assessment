"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const headline = "text-[6vw] md:text-[3vw] lg:text-[2.2vw] text-white leading-tight uppercase";

/** Scrolling zooms through a keyhole-shaped mask until the statue fills the screen. */
export default function KeyholeReveal() {
  const section = useRef<HTMLElement>(null);
  const hole = useRef<SVGGElement>(null);
  const [width, setWidth] = useState<number | null>(null); // SVG units, for a height of 1000

  useEffect(() => {
    const measure = () => setWidth((window.innerWidth / window.innerHeight) * 1000);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const center = (width ?? 0) / 2;

  useGSAP(
    () => {
      if (!width) return;
      const zoom = { scale: 0.1 };
      const apply = () => hole.current?.setAttribute("transform", `translate(${center}, 500) scale(${zoom.scale}) translate(${-center}, -500)`);
      apply();
      gsap.set(".reveal-text", { opacity: 0, y: 40 });
      gsap
        .timeline({
          scrollTrigger: { trigger: section.current, start: "top top", end: "+=150%", pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true },
          onUpdate: apply,
        })
        .to(zoom, { scale: 25, ease: "power2.inOut" }, 0)
        .to(".reveal-text", { opacity: 1, y: 0, ease: "power2.out" }, 0.3);
    },
    { scope: section, dependencies: [width], revertOnUpdate: true },
  );

  return (
    <section ref={section} className="relative w-full h-screen bg-black overflow-hidden p-0">
      <div className="relative w-full h-full overflow-hidden flex items-center justify-center bg-white">
        <div className="absolute inset-0 -translate-x-[1.5vw] xl:-translate-y-[2.5vh] flex flex-col items-center justify-center gap-8 z-10 pointer-events-none select-none text-center text-black leading-[1.1]">
          <h2 className="text-[8vw] md:text-[6vw] lg:text-[4.5vw] uppercase leading-[1.1]">The Story of Kirant</h2>
          <h2 className="text-[6vw] md:text-[4vw] lg:text-[2vw] leading-[1.1]">Where Legacy Becomes Luxury</h2>
        </div>

        {width && (
          <svg viewBox={`0 0 ${width} 1000`} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full z-20 pointer-events-none" aria-hidden="true">
            <defs>
              <mask id="keyhole-mask" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
                <rect x="-2000" y="0" width={width + 4000} height="1000" fill="black" />
                <g ref={hole}>
                  <path d={`M ${center - 60},490 A 100,100 0 1,1 ${center + 60},490 L ${center + 120},690 L ${center - 120},690 Z`} fill="white" />
                </g>
              </mask>
              <linearGradient id="statue-shade" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="black" stopOpacity="0.1" />
                <stop offset="50%" stopColor="black" stopOpacity="0.3" />
                <stop offset="100%" stopColor="black" stopOpacity="1" />
              </linearGradient>
            </defs>
            <image href="/images/home/statue-3.webp" width={width} height="1000" preserveAspectRatio="xMidYMin slice" mask="url(#keyhole-mask)" />
            <rect width={width} height="1000" fill="url(#statue-shade)" mask="url(#keyhole-mask)" />
          </svg>
        )}

        <div className="reveal-text absolute inset-0 z-30 flex items-center pad-x pointer-events-none select-none opacity-0">
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="max-w-md xl:max-w-[32vw] text-left">
              <h3 className={headline}>
                Born from the <br className="hidden md:block" /> Spirit of the Kirant
              </h3>
            </div>
            <div className="max-w-lg lg:max-w-md xl:max-w-[32vw] ml-auto text-left">
              <h3 className={headline}>
                Inspired by legacy <br className="hidden md:block" /> of Kiranti king &amp; values.
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
