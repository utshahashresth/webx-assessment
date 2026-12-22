"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { reviews } from "@/data/home";

const count = reviews.length;
const pad = (n: number) => String(n).padStart(2, "0");
const arrowClass = "text-white hover:text-secondary transition-colors text-[3.5vw] md:text-[2vw] xl:text-[1vw] px-2 py-1";

export default function Reviews() {
  const [active, setActive] = useState(0);
  const review = reviews[active];

  return (
    <section className="bg-black overflow-hidden">
      <div className="text-[8vw] md:text-[6vw] xl:text-[3.5vw] leading-[1.1] xl:w-[70%] mx-auto text-center py-8 text-white">
        <h2>
          What Our Guests <br /> Are Saying
        </h2>
      </div>
      <div className="flex flex-col md:flex-row items-stretch justify-between gap-8 lg:gap-16">
        <div className="w-[30%] xl:w-[45%] mx-auto md:mr-auto relative aspect-square md:aspect-4/5 xl:aspect-6/5 bg-zinc-900 overflow-hidden shrink-0">
          <AnimatePresence initial={false}>
            <motion.div
              key={active}
              initial={{ clipPath: "inset(0% 0% 100% 0%)", y: -40 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
              exit={{ opacity: 0.4, scale: 0.96 }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
              className="absolute inset-0 w-full h-full z-10"
            >
              <Image src={review.image} alt={review.name} fill className={`object-cover ${active === 3 ? "object-center" : "object-[center_10%]"}`} priority />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="w-full lg:w-[55%] flex flex-col text-center md:text-left justify-between py-2 lg:py-6">
          <div key={active}>
            <p aria-label={review.quote} className="text-[4vw] md:text-[2.2vw] xl:text-[1.5vw] leading-relaxed text-white/95">
              {review.quote.split("").map((letter, i) => (
                // Plain CSS per letter: ~300 Motion components per review stalled phones.
                <span key={i} aria-hidden="true" className="letter-in" style={{ animationDelay: `${0.004 * i}s` }}>
                  {letter}
                </span>
              ))}
            </p>
            <div className="mt-8">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }} className="text-[4vw] md:text-[2.4vw] xl:text-[1.2vw] font-medium text-white tracking-wide">
                {review.name}
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }} className="text-[3.5vw] md:text-[2vw] xl:text-[0.8vw] text-zinc-400 mt-1">
                {review.date}
              </motion.div>
            </div>
          </div>

          <div className="mt-12 lg:mt-auto pt-6 flex flex-col gap-6">
            <div className="flex justify-center md:justify-start items-center gap-2 overflow-x-auto pb-2">
              {reviews.map((item, i) => {
                const selected = i === active;
                return (
                  <button key={item.name} onClick={() => setActive(i)} aria-label={`Review by ${item.name}`} className={`relative group shrink-0 flex items-center justify-center transition-all duration-500 ${selected ? "p-1.5" : "p-0"}`}>
                    {selected && <motion.div layoutId="activeThumbRing" className="absolute inset-0 border border-white pointer-events-none" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                    <div className={`relative overflow-hidden transition-all duration-500 ${selected ? "size-[8vw] md:size-[5vw] xl:size-[3.5vw]" : "size-[7.5vw] md:size-[4.5vw] xl:size-[3vw] opacity-50 group-hover:opacity-100"}`}>
                      <Image src={item.image} alt={item.name} fill className="object-cover object-top" />
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between text-zinc-400">
                <div className="text-[3.5vw] md:text-[2vw] xl:text-[0.8vw] font-mono tracking-widest">
                  {pad(active + 1)} / {pad(count)}
                </div>
                <div className="flex items-center gap-4">
                  <button onClick={() => setActive((active - 1 + count) % count)} aria-label="Previous Review" className={arrowClass}>
                    ←
                  </button>
                  <button onClick={() => setActive((active + 1) % count)} aria-label="Next Review" className={arrowClass}>
                    →
                  </button>
                </div>
              </div>
              <div className="w-full h-px bg-zinc-800 relative overflow-hidden">
                <motion.div className="absolute top-0 left-0 h-full bg-white" initial={false} animate={{ width: `${((active + 1) / count) * 100}%` }} transition={{ duration: 0.4, ease: "easeInOut" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
