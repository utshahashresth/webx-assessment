"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import BookingModal from "@/components/ui/BookingModal";
import Button from "@/components/ui/Button";
import { homeSlides as slides } from "@/data/rooms";
import { gsap, useGSAP } from "@/lib/gsap";

const WIPE = { duration: 1.2, ease: "power3.inOut" };
const OPEN = "inset(0% 0% 0% 0%)";

export default function RoomSlider() {
  const section = useRef<HTMLElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const busy = useRef(false);
  const [current, setCurrent] = useState(0);
  const [booking, setBooking] = useState(false);

  const { contextSafe } = useGSAP(
    () => {
      layers.current.forEach((layer, i) => gsap.set(layer, i === 0 ? { visibility: "visible", zIndex: 5, clipPath: OPEN } : { visibility: "hidden", zIndex: 1, clipPath: "inset(100% 0% 0% 0%)" }));
    },
    { scope: section },
  );

  const slide = contextSafe((step: 1 | -1) => {
    if (busy.current) return;
    busy.current = true;
    const target = (current + step + slides.length) % slides.length;
    const outgoing = layers.current[current];
    const incoming = layers.current[target];
    if (!outgoing || !incoming) return;

    gsap.set(outgoing, { zIndex: 5 });
    gsap.set(incoming, { zIndex: 10, visibility: "visible", clipPath: step === 1 ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" });
    gsap.fromTo(incoming.querySelector("img"), { scale: 1.1 }, { scale: 1, ...WIPE });
    gsap.to(incoming, {
      clipPath: OPEN,
      ...WIPE,
      onComplete: () => {
        gsap.set(outgoing, { visibility: "hidden", zIndex: 1 });
        gsap.set(incoming, { zIndex: 5 });
        setCurrent(target);
        busy.current = false;
      },
    });
  });

  const arrow = (step: 1 | -1, label: string, path: string) => (
    <button
      onClick={() => slide(step)}
      aria-label={label}
      className="size-[8vw] md:size-[4vw] xl:size-[2vw] rotate-45 border border-zinc-400 flex items-center justify-center transition-colors duration-200 hover:border-primary hover:bg-primary/5 hover:text-primary text-gray-700"
    >
      <svg className="size-[4vw] md:size-[2vw] xl:size-[1vw] -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
      </svg>
    </button>
  );

  return (
    <section ref={section} className="h-[60svh] xl:h-svh w-full relative overflow-hidden">
      {slides.map((item, i) => (
        <div
          key={item.title}
          ref={(node) => {
            layers.current[i] = node;
          }}
          className="absolute inset-0 w-full h-full overflow-hidden"
        >
          <Image src={item.image} alt={item.title} fill priority={i === 0} className="object-cover w-full h-full" />
          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-black/10" />
        </div>
      ))}

      <div className="absolute bottom-4 md:bottom-8 lg:bottom-16 left-4 md:left-8 lg:left-16 xl:left-24 z-30 max-w-[90vw] md:max-w-[50vw] xl:max-w-[30vw] w-full">
        <div className="bg-accent p-4 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div key={current} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <h3 className="text-[4.5vw] md:text-[2.5vw] xl:text-[1.75vw] text-primary tracking-wide">{slides[current].title}</h3>
            </motion.div>
          </AnimatePresence>
          <div className="mt-6 pt-4 border-t border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-4">
              {arrow(-1, "Previous Slide", "M15 19l-7-7 7-7")}
              {arrow(1, "Next Slide", "M9 5l7 7-7 7")}
              <div className="flex items-center gap-1.5 ml-2">
                {slides.map((item, i) => (
                  <div key={item.title} className={`h-1.5 transition-all duration-300 ${i === current ? "w-4 bg-primary" : "w-1.5 bg-gray-300"}`} />
                ))}
              </div>
            </div>
            <Button label="Reserve Now" variant="outline" className="px-6! text-[3.5vw]! md:text-[2vw]! xl:text-[0.8vw]!" onClick={() => setBooking(true)} />
          </div>
        </div>
      </div>
      <BookingModal isOpen={booking} onClose={() => setBooking(false)} />
    </section>
  );
}
