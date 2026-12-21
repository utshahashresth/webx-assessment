"use client";

import { useRef } from "react";
import { chapters } from "@/data/history";
import { gsap, useGSAP } from "@/lib/gsap";

const FADE_UP = { opacity: 0, y: -30, ease: "power1.out" };

export function HistoryHero() {
  const section = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    gsap.to(title.current, { ...FADE_UP, scrollTrigger: { trigger: section.current, start: "top top", end: "15% top", scrub: true } });
  });

  return (
    <section ref={section} id="hero-section" className="h-dvh w-full relative z-10 text-white">
      <div className="w-full h-full flex justify-center xl:justify-start items-end">
        <h1 ref={title} className="text-[12vw] uppercase leading-none">
          The Kirant
        </h1>
      </div>
    </section>
  );
}

export function Chapters() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".chapter-section").forEach((section) => {
        const card = section.querySelector(".chapter-card");
        gsap
          .timeline({ scrollTrigger: { trigger: section, start: "top 5%", end: "top -35%", scrub: 0.5 } })
          .fromTo(card, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.5, ease: "power1.out" })
          .to(card, { opacity: 1, y: 0, duration: 3 })
          .to(card, { opacity: 0, y: -50, duration: 0.5, ease: "power1.in" });
      });
    },
    { scope: container },
  );

  return (
    <div ref={container} className="w-full flex flex-col relative z-10 pointer-events-none">
      {chapters.map((chapter, i) => (
        <section key={chapter.title} id={`chapter-${i + 1}`} className="chapter-section h-svh w-full flex items-center relative px-6 md:px-12 lg:px-24">
          <div className={`chapter-card xl:max-w-[40vw] w-full flex flex-col space-y-4 md:space-y-6 pointer-events-auto p-6 opacity-0 text-left ${i % 2 === 0 ? "mr-auto" : "ml-auto"}`}>
            <div className="flex items-center gap-4 text-secondary">
              <svg className="size-5 xl:size-[1vw]" viewBox="0 0 100 100" fill="none" aria-hidden="true">
                <polygon points="50,5 89,27.5 89,72.5 50,95 11,72.5 11,27.5" stroke="currentColor" strokeWidth="6" className="opacity-50" />
                <polygon points="50,35 63,42.5 63,57.5 50,65 37,57.5 37,42.5" fill="currentColor" />
              </svg>
              <span className="text-[3.8vw] md:text-[1.8vw] xl:text-[0.8vw] uppercase tracking-[0.3em] font-semibold">{`CHAPTER 0${i + 1}`}</span>
            </div>
            <h2 className="text-[7vw] md:text-[5vw] lg:text-[2.5vw] uppercase tracking-tight text-white leading-tight">{chapter.title}</h2>
            <div className="w-16 h-[2px] bg-secondary" />
            <p className="text-[4vw] md:text-[2vw] lg:text-[1vw] text-zinc-300 leading-relaxed tracking-wide">{chapter.text}</p>
          </div>
        </section>
      ))}
    </div>
  );
}

export function Legacy() {
  const section = useRef<HTMLElement>(null);
  const text = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.to(text.current, { ...FADE_UP, scrollTrigger: { trigger: section.current, start: "bottom bottom", end: "bottom 50%", scrub: true } });
  });

  return (
    <section ref={section} id="last-section" className="h-dvh w-full relative z-10 text-white">
      <div ref={text} className="w-full h-full flex flex-col justify-end items-center gap-4 pb-20 text-center xl:text-left">
        <h1 className="text-[9vw] md:text-[6vw] xl:text-[3vw] uppercase leading-none">The Kirant Legacy</h1>
        <p className="text-[4vw] md:text-[2vw] xl:text-[1vw]">Echoes carried through generations</p>
      </div>
    </section>
  );
}
