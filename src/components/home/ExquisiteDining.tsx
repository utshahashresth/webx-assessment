"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const wordClass = "text-[12vw] sm:text-[8vw] xl:text-[5.5vw] font-[Luxia-Display] uppercase tracking-[0.25em] leading-none will-change-transform";

export default function ExquisiteDining() {
  const section = useRef<HTMLElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set(image.current, { scale: 0 });
      gsap
        .timeline({ scrollTrigger: { trigger: section.current, start: "top top", end: "+=150%", pin: true, scrub: 1 } })
        .to(image.current, { scale: 1, ease: "power2.inOut" }, 0.1)
        .to(top.current, { yPercent: -120, duration: 0.4, ease: "power2.inOut" }, 0)
        .to(bottom.current, { yPercent: 120, duration: 0.4, ease: "power2.inOut" }, 0);
    },
    { scope: section },
  );

  return (
    <section ref={section} className="relative w-full h-svh overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 overflow-hidden z-10 pointer-events-none">
        <Image ref={image} src="/images/dining/dining-1.webp" alt="Exquisite Dining" fill priority className="object-cover will-change-transform" />
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 z-20 pointer-events-none select-none text-center">
        <div className="overflow-hidden">
          <div ref={top} className={wordClass}>
            Exquisite
          </div>
        </div>
        <div className="overflow-hidden">
          <div ref={bottom} className={wordClass}>
            Dining
          </div>
        </div>
      </div>
    </section>
  );
}
