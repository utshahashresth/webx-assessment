"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const VIDEO = "/videos/dining-3.mp4";

/** The room fades to white while the same video keeps playing inside the word DINING. */
export default function DiningReveal() {
  const section = useRef<HTMLElement>(null);
  const white = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const wordVideo = useRef<HTMLVideoElement>(null);

  useGSAP(
    () => {
      gsap.set(white.current, { opacity: 0 });
      gsap.set(word.current, { scale: 0.7, opacity: 0 });
      gsap.set(wordVideo.current, { scale: 1.2 });
      gsap
        .timeline({ scrollTrigger: { trigger: section.current, start: "top top", end: "+=120%", pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true } })
        .to(white.current, { opacity: 0.7, ease: "none" }, 0)
        .to(word.current, { scale: 1.1, opacity: 1, ease: "power2.out" }, 0)
        .to(wordVideo.current, { scale: 1.7, ease: "power2.out" }, 0);
    },
    { scope: section },
  );

  return (
    <section ref={section} className="p-0 h-screen w-full relative overflow-hidden bg-black select-none">
      <div className="absolute inset-0 z-0">
        <video src={VIDEO} autoPlay muted playsInline className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-black/20" />
      </div>
      <div ref={white} className="absolute inset-0 bg-white pointer-events-none z-10 opacity-0 will-change-[opacity]" />
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-[-1] opacity-0" aria-hidden="true">
        <defs>
          <clipPath id="dining-text-clip">
            <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" className="text-[20vw] md:text-[18vw] xl:text-[15vw] font-[Luxia-Display] uppercase tracking-widest font-light">
              DINING
            </text>
          </clipPath>
        </defs>
      </svg>
      <div ref={word} className="absolute inset-0 z-20 pointer-events-none opacity-0" style={{ clipPath: "url(#dining-text-clip)", willChange: "transform, opacity" }}>
        <video ref={wordVideo} src={VIDEO} autoPlay muted playsInline className="w-full h-full object-cover will-change-transform" />
      </div>
    </section>
  );
}
