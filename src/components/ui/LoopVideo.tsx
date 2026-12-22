"use client";

import { useRef } from "react";
import { useInView, usePlayWhenVisible } from "@/hooks/useInView";

type LoopVideoProps = { src: string; className: string; preload?: "auto" | "metadata" | "none" };

/** A muted, looping background video that stops decoding while it is off screen. */
export default function LoopVideo({ src, className, preload }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  usePlayWhenVisible(ref, useInView(ref));
  return <video ref={ref} src={src} preload={preload} autoPlay muted loop playsInline className={className} />;
}
