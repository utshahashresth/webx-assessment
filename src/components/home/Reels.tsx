"use client";

import { Icon } from "@iconify/react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { reels } from "@/data/home";

const SWIPE = 60;
const count = reels.length;
const roundButton = "rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60 size-[8vw] md:size-[4.5vw] lg:size-[2.5vw] transition-all duration-300";
const navButton =
  "size-12 rounded-full border border-white/30 bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:border-secondary hover:text-secondary hover:bg-black/60 transition-all duration-300 shadow-lg group";
const stop = (event: React.SyntheticEvent) => event.stopPropagation();

/** Shortest signed distance around the loop, e.g. -1 for the card on the left. */
function offsetFrom(active: number, index: number) {
  const half = Math.floor(count / 2);
  const offset = index - active;
  if (offset < -half) return offset + count;
  return offset > half ? offset - count : offset;
}

export default function Reels() {
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const startX = useRef(0);
  const moved = useRef(false);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const [dragging, setDragging] = useState(false);
  const [dragX, setDragX] = useState(0);

  const next = () => setActive((i) => (i + 1) % count);
  const previous = () => setActive((i) => (i - 1 + count) % count);

  useEffect(() => {
    setProgress(0);
    videos.current.forEach((video, i) => {
      if (!video) return;
      if (i !== active) return video.pause();
      video.currentTime = 0;
      video.play().catch(() => {});
    });
  }, [active]);

  const endDrag = (event: React.PointerEvent) => {
    if (!dragging) return;
    setDragging(false);
    event.currentTarget.releasePointerCapture(event.pointerId);
    if (dragX < -SWIPE) next();
    else if (dragX > SWIPE) previous();
    // A capturing drag sends the click to the container, so side cards are handled here.
    else if (!moved.current) {
      const card = document.elementsFromPoint(event.clientX, event.clientY).find((el) => el instanceof HTMLElement && el.dataset.offset);
      const offset = Number((card as HTMLElement | undefined)?.dataset.offset ?? 0);
      if (offset === 1) next();
      if (offset === -1) previous();
    }
    setDragX(0);
  };

  return (
    <div className="bg-black text-white">
      <div className="text-center pad-x py-8">
        <h1 className="text-[9vw] md:text-[6vw] xl:text-[3.5vw] leading-[1.1] xl:w-[60vw] mx-auto">Each moment is different and that makes them unique.</h1>
      </div>
      <section className="relative h-[90svh] md:h-[80svh] xl:h-svh w-full overflow-hidden flex items-center justify-center select-none py-8">
        <div
          onPointerDown={(event) => {
            if (event.button !== 0) return;
            startX.current = event.clientX;
            moved.current = false;
            setDragging(true);
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (!dragging) return;
            const distance = event.clientX - startX.current;
            setDragX(distance);
            if (Math.abs(distance) > 10) moved.current = true;
          }}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="relative w-full h-[70vh] md:h-[60vh] xl:h-[80vh] flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y"
        >
          {reels.map((src, i) => {
            const offset = offsetFrom(active, i);
            const distance = Math.abs(offset);
            const isActive = offset === 0;
            return (
              <motion.div
                key={src}
                data-offset={offset}
                initial={false}
                animate={{
                  x: `calc(${115 * offset}% + ${dragX}px)`,
                  scale: isActive ? 1 : 0.88,
                  opacity: distance <= 2 ? 1 : 0,
                  filter: isActive ? "brightness(1)" : "brightness(0.35)",
                }}
                whileHover={!isActive && distance <= 2 ? { filter: "brightness(0.8)" } : undefined}
                transition={{ duration: dragging ? 0.05 : 0.8, ease: dragging ? "linear" : [0.16, 1, 0.3, 1] }}
                style={{ zIndex: isActive ? 20 : distance === 1 ? 10 : 5 }}
                className={`absolute w-[65vw] md:w-[50vw] xl:w-[25vw] h-full overflow-hidden shrink-0 ${isActive ? "" : "cursor-pointer"}`}
              >
                <video
                  ref={(node) => {
                    videos.current[i] = node;
                  }}
                  src={src}
                  // Buffer the reel on screen and its neighbours so a swipe starts instantly; the rest wait.
                  preload={distance <= 1 ? "auto" : "metadata"}
                  playsInline
                  muted={muted}
                  onEnded={isActive ? next : undefined}
                  onTimeUpdate={isActive ? ({ currentTarget: v }) => v.duration && setProgress((v.currentTime / v.duration) * 100) : undefined}
                  className="w-full h-[111.11%] object-cover object-top absolute top-0 left-0 pointer-events-none"
                />
                {isActive && (
                  <>
                    <div onPointerDown={stop} className="absolute bottom-4 inset-x-4 flex items-center gap-1.5 z-30">
                      {reels.map((reel, n) => (
                        <button key={reel} aria-label={`Go to reel ${n + 1}`} onClick={() => setActive(n)} className="flex-1 h-[0.8vw] max-h-[3px] bg-white/30 rounded-full overflow-hidden relative">
                          {n === active && <div className="h-full bg-white transition-all duration-75" style={{ width: `${progress}%` }} />}
                          {n < active && <div className="h-full bg-white/80" />}
                        </button>
                      ))}
                    </div>
                    <div onPointerDown={stop} className="absolute bottom-8 right-4 space-y-4">
                      <button onClick={() => setLiked((all) => ({ ...all, [active]: !all[active] }))} aria-label={liked[active] ? "Unlike Reel" : "Like Reel"} className={`${roundButton} group`}>
                        <svg
                          className={`size-[4.5vw] md:size-[3vw] lg:size-[1.2vw] transition-all duration-300 group-active:scale-90 ${liked[active] ? "fill-red-500 text-red-500 scale-110" : "fill-none text-white"}`}
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          viewBox="0 0 24 24"
                        >
                          <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                      <button onClick={() => setMuted(!muted)} aria-label={muted ? "Unmute Video" : "Mute Video"} className={roundButton}>
                        <svg className="size-[4.5vw] md:size-[3vw] lg:size-[1vw]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                          <path d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                          <path d={muted ? "M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" : "M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728"} />
                        </svg>
                      </button>
                    </div>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-6 z-110">
          <button onClick={previous} aria-label="Previous Reel" className={navButton}>
            <Icon icon="mdi:chevron-left" className="size-6 group-hover:-translate-x-0.5 transition-transform duration-300" />
          </button>
          <button onClick={next} aria-label="Next Reel" className={navButton}>
            <Icon icon="mdi:chevron-right" className="size-6 group-hover:translate-x-0.5 transition-transform duration-300" />
          </button>
        </div>
      </section>
    </div>
  );
}
