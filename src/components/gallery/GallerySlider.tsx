"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const slides = [
  "room/event-hall-2",
  "room/wedding-hall-2",
  "room/dining-1",
  "room/dining-2",
  "room/luxury-1",
  "room/luxury-2",
  "room/double-bedroom-suite-2",
  "room/double-bedroom-3",
  "home/rooftop-1",
  "home/rooftop-2",
  "wellness/spa-room-2",
  "wellness/meditation-1",
].map((name) => `/images/${name}.webp`);

const WIPE = { duration: 1.2, ease: "power2.inOut" };
const pad = (n: number) => String(n).padStart(2, "0");
const buttonClass = "group flex items-center justify-center w-12 h-12 border border-white/20 hover:border-white bg-white/20 hover:bg-white/60 text-white transition-all duration-300";

export default function GallerySlider() {
  const section = useRef<HTMLElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const index = useRef(0);
  const busy = useRef(false);
  const [shown, setShown] = useState(0);

  const { contextSafe } = useGSAP({ scope: section });

  const go = contextSafe((direction: 1 | -1) => {
    if (busy.current) return;
    const outgoing = layers.current[index.current];
    const target = (index.current + direction + slides.length) % slides.length;
    const incoming = layers.current[target];
    if (!outgoing || !incoming) return;

    busy.current = true;
    index.current = target;
    setShown(target);
    const outgoingImage = outgoing.querySelector("img");

    gsap.set(outgoing, { zIndex: 20 });
    gsap.set(incoming, { zIndex: 30, clipPath: direction > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" });
    gsap
      .timeline({
        defaults: WIPE,
        onComplete: () => {
          gsap.set(outgoing, { zIndex: 0, clipPath: "inset(0% 0% 0% 100%)" });
          gsap.set(outgoingImage, { scale: 1, xPercent: 0 });
          gsap.set(incoming, { zIndex: 25 });
          busy.current = false;
        },
      })
      .to(incoming, { clipPath: "inset(0% 0% 0% 0%)" }, 0)
      .to(outgoingImage, { scale: 0.95, xPercent: -10 * direction }, 0)
      .fromTo(incoming.querySelector("img"), { scale: 1.1, xPercent: 15 * direction }, { scale: 1, xPercent: 0 }, 0);
  });

  useGSAP(
    () => {
      ScrollTrigger.create({ trigger: section.current, start: "top top", end: "+=300%", pin: true });
      const observer = ScrollTrigger.observe({
        target: section.current,
        type: "wheel,touch",
        preventDefault: true,
        tolerance: 10,
        wheelSpeed: -1, // wheel down and swipe up both mean "next"
        onUp: () => go(1),
        onDown: () => go(-1),
      });
      return () => observer.kill();
    },
    { scope: section },
  );

  return (
    <section ref={section} className="relative w-full h-dvh overflow-hidden bg-black text-white">
      {slides.map((src, i) => (
        <div
          key={src}
          ref={(node) => {
            layers.current[i] = node;
          }}
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{ clipPath: i === 0 ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 0% 100%)", zIndex: i === 0 ? 25 : 0 }}
        >
          <Image src={src} alt={`Slide ${i + 1}`} fill className="object-cover" priority={i === 0} />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-black/20 pointer-events-none z-10" />
        </div>
      ))}
      <div className="absolute w-full bottom-10 left-1/2 -translate-x-1/2 z-50 flex items-center justify-center gap-6 xl:gap-[3vw]">
        <button onClick={() => go(-1)} aria-label="Previous slide" className={buttonClass}>
          <Arrow className="group-hover:-translate-x-1" d="M19 12H5M12 19l-7-7 7-7" />
        </button>
        <span className="font-mono text-sm xl:text-[1vw] tracking-widest text-white/80 select-none">
          {pad(shown + 1)} / {pad(slides.length)}
        </span>
        <button onClick={() => go(1)} aria-label="Next slide" className={buttonClass}>
          <Arrow className="group-hover:translate-x-1" d="M5 12h14M12 5l7 7-7 7" />
        </button>
      </div>
    </section>
  );
}

function Arrow({ d, className }: { d: string; className: string }) {
  return (
    <svg className={`size-5 xl:size-[1vw] stroke-current fill-none transition-transform ${className}`} viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}
