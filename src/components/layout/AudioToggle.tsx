"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { hasEnteredIntro, isAudioOn, onAudioChange, setAudioOn } from "@/lib/audio";

export default function AudioToggle({ iconClassName }: { iconClassName: string }) {
  const pathname = usePathname();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);

  // Resume a saved "on", but on the home page only after the intro was clicked through.
  useEffect(() => {
    if (isAudioOn() && (pathname !== "/" || hasEnteredIntro())) setOn(true);
  }, [pathname]);

  useEffect(
    () =>
      onAudioChange(() => {
        const next = isAudioOn();
        setOn(next);
        // Play inside the click event itself, or the browser may block it.
        if (next && audioRef.current) {
          audioRef.current.volume = 0.4;
          audioRef.current.play().catch(() => {});
        }
      }),
    [],
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!on) {
      audio.pause();
    } else if (audio.paused) {
      audio.volume = 0.4;
      audio.play().catch(() => {});
    }
  }, [on]);

  return (
    <div className="flex items-center justify-center">
      <button onClick={() => setAudioOn(!on)} aria-label={on ? "Mute Audio" : "Unmute Audio"}>
        <Image src={on ? "/icons/volume.png" : "/icons/mute.png"} alt="sound-bar" width={32} height={32} className={`size-[6vw] md:size-[3vw] xl:size-[1.2vw] ${iconClassName}`} />
      </button>
      <audio ref={audioRef} src="/audios/bgm.mp3" loop preload="auto">
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}
