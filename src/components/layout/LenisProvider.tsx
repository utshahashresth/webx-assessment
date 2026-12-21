"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    // Mobile browser bars resize the viewport constantly; don't rebuild the pins for that.
    ScrollTrigger.config({ autoRefreshEvents: "visibilitychange,DOMContentLoaded,load" });

    const instance = new Lenis({
      duration: 1.2,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      orientation: "vertical",
      gestureOrientation: "vertical",
      lerp: 0.07,
      wheelMultiplier: 1.4,
      touchMultiplier: 2,
    });
    instance.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const observer = new ResizeObserver(() => {
      instance.resize();
      if (window.innerWidth > 1024) ScrollTrigger.refresh();
    });
    observer.observe(document.body);
    setLenis(instance);

    return () => {
      gsap.ticker.remove(tick);
      observer.disconnect();
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // Start every page at the top, then re-measure once its layout has settled.
  useEffect(() => {
    if (!lenis) return;
    const toTop = () => {
      lenis.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    };
    toTop();
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
      lenis.resize();
      toTop();
    }, 200);
    return () => clearTimeout(timer);
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
