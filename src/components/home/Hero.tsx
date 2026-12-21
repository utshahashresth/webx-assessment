"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useLenis } from "@/components/layout/LenisProvider";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const images = ["/images/home/hotel-front-view-6.webp", "/images/home/reception-1.webp"];
const cubicInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/** Pinned. The first nudge of scroll plays the whole transition and carries the page past it. */
export default function Hero() {
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  const section = useRef<HTMLElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  // Must not wait for Lenis: pins are measured in creation order, so this one has to be
  // registered before the pins further down the page or they all start too early.
  useGSAP(
    () => {
      let travelling = false;
      const [front, back] = layers.current;

      const timeline = gsap
        .timeline({ paused: true })
        .to(front, { scale: 1.6, transformOrigin: "50% 70%", ease: "power2.inOut", duration: 1.6 }, 0)
        .fromTo(back, { yPercent: 100 }, { yPercent: 0, ease: "power2.inOut", duration: 1 }, 0.4);

      const travelTo = (position: number) => {
        const lenis = lenisRef.current;
        if (!lenis) return;
        travelling = true;
        lenis.scrollTo(position, {
          duration: 1.3,
          lock: true,
          force: true,
          easing: cubicInOut,
          onComplete: () => {
            travelling = false;
          },
        });
      };

      ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: "+=180%",
        pin: true,
        onEnter: () => timeline.progress(0),
        onEnterBack: () => timeline.progress(1),
        onLeave: () => timeline.progress(1),
        onLeaveBack: () => timeline.progress(0),
        onUpdate: ({ direction, progress, start, end }) => {
          if (travelling) return;
          if (direction === 1 && progress > 0.005 && progress < 0.95) {
            timeline.play();
            travelTo(end);
          } else if (direction === -1 && progress < 0.995 && progress > 0.05) {
            timeline.reverse();
            travelTo(start);
          }
        },
      });
    },
    { scope: section },
  );

  return (
    <section ref={section} className="h-dvh w-full relative overflow-hidden bg-black z-10">
      {images.map((src, i) => (
        <div
          key={src}
          ref={(node) => {
            layers.current[i] = node;
          }}
          className={`absolute inset-0 w-full h-full will-change-transform ${i === 1 ? "z-1" : "z-0"}`}
        >
          <Image src={src} alt={`hotel view ${i + 1}`} fill className="object-cover" priority={i === 0} />
        </div>
      ))}
    </section>
  );
}
