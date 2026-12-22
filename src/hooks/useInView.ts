import { type RefObject, useEffect, useState } from "react";

/** True while the element overlaps the viewport (plus a margin, so playback resumes before it shows). */
export function useInView(ref: RefObject<Element | null>, margin = "200px") {
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: margin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, margin]);

  return inView;
}

/** Pauses a looping background video while it is off screen, saving battery and decoding on phones. */
export function usePlayWhenVisible(video: RefObject<HTMLVideoElement | null>, visible: boolean) {
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (visible) element.play().catch(() => {});
    else element.pause();
  }, [video, visible]);
}
