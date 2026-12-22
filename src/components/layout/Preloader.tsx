"use client";

import { AnimatePresence, motion } from "motion/react";
import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import { backgroundAssets, criticalAssets, offHomeAssets } from "@/data/preload";
import { markIntroEntered, setAudioOn } from "@/lib/audio";
import { ScrollTrigger } from "@/lib/gsap";
import { useLenis } from "./LenisProvider";

const STORAGE_KEY = "kirant_preloader_last_shown";
const COOKIE = "kirant_preloader_shown";
const TWELVE_HOURS = 12 * 60 * 60;
const ZOOM = { duration: 2.8, ease: [0.7, 0, 0.3, 1] as const };
const KEYHOLE = "M 688,185 L 781,238 L 781,337 L 732,381 L 732,388 L 758,552 L 688,599 L 618,552 L 644,388 L 644,381 L 596,337 L 596,238 Z";
const KEYHOLE_UNIT =
  "M 0.5 0.24089 L 0.56759 0.30990 L 0.56759 0.43880 L 0.53198 0.49609 L 0.53198 0.50521 L 0.55087 0.71875 L 0.5 0.77995 L 0.44913 0.71875 L 0.46802 0.50521 L 0.46802 0.49609 L 0.43241 0.43880 L 0.43241 0.30990 Z";

function seenRecently() {
  try {
    const last = Number(localStorage.getItem(STORAGE_KEY));
    return Date.now() - last < TWELVE_HOURS * 1000 || document.cookie.includes(`${COOKIE}=`);
  } catch {
    return false;
  }
}

/**
 * Warms an image exactly as a full-bleed <Image fill> requests it: same optimized srcset, so the
 * browser picks the same size for this screen and the page later reads it straight from cache.
 */
function loadImage(url: string) {
  const { props } = getImageProps({ src: url, alt: "", fill: true });
  return new Promise<void>((resolve) => {
    const image = new window.Image();
    image.onload = image.onerror = () => resolve();
    if (props.sizes) image.sizes = props.sizes;
    if (props.srcSet) image.srcset = props.srcSet;
    image.src = props.src;
    setTimeout(resolve, 15000);
  });
}

/** Downloads a file, reporting 0-100. A failure counts as done so the intro can't get stuck. */
async function load(url: string, onProgress: (percent: number) => void) {
  if (/\.(webp|png|jpe?g)$/.test(url)) {
    await loadImage(url);
    onProgress(100);
    return;
  }
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
    const total = Number(response.headers.get("content-length"));
    const reader = response.body?.getReader();
    let received = 0;
    while (reader) {
      const { done, value } = await reader.read();
      if (done) break;
      received += value.length;
      if (total) onProgress(Math.min(100, (received / total) * 100));
    }
  } catch {
    // Handled below: carry on without this asset.
  }
  onProgress(100);
}

const isSmallDevice = () => window.matchMedia("(max-width: 1024px)").matches;

/** Data Saver or a 2G/3G link: don't spend the visitor's data on pages they may never open. */
function onConstrainedNetwork() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return Boolean(connection?.saveData || /(^|-)(2g|3g)$/.test(connection?.effectiveType ?? ""));
}

/** On phones the intro only waits for what the home page shows; the rest moves to the background queue. */
function introAssets() {
  return isSmallDevice() ? criticalAssets.filter((url) => !offHomeAssets.includes(url)) : criticalAssets;
}

let backgroundStarted = false;
function loadInBackground() {
  if (backgroundStarted || onConstrainedNetwork()) return;
  backgroundStarted = true;
  const queue = [...(isSmallDevice() ? offHomeAssets : []), ...backgroundAssets];
  const worker = async () => {
    for (let url = queue.shift(); url; url = queue.shift()) await load(url, () => {});
  };
  const start = () => void Promise.all([worker(), worker()]);
  if ("requestIdleCallback" in window) window.requestIdleCallback(start, { timeout: 2000 });
  else setTimeout(start, 1000);
}

function RollingDigit({ value }: { value: number }) {
  return (
    <span className="relative inline-block overflow-hidden h-[1em] w-[0.6em]">
      <motion.span
        animate={{ y: `-${value * 10}%` }}
        transition={{ type: "tween", duration: 0.12, ease: "easeOut" }}
        className="absolute top-0 left-0 right-0 flex flex-col items-center h-[1000%]"
      >
        {Array.from({ length: 10 }, (_, n) => (
          <span key={n} className="h-[10%] flex items-center justify-center">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/** Mounted on the home page only. Calls onDone when the page is free to use. */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const lenis = useLenis();
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);
  const [unlocked, setUnlocked] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [plate, setPlate] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const progress = useRef<number[]>([]);
  const ready = count >= 100;

  useEffect(() => {
    if (!seenRecently()) return;
    setVisible(false);
    onDone();
    loadInBackground();
  }, [onDone]);

  // Keep the hole in the cream sheet lined up with the brass plate.
  useEffect(() => {
    const measure = () => {
      const width = window.innerWidth * (window.innerWidth >= 1280 ? 0.3 : 0.7);
      const height = (width * 768) / 1376;
      setPlate({ x: (window.innerWidth - width) / 2, y: (window.innerHeight - height) / 2, width, height });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    if (!lenis || !visible) return;
    lenis.stop();
    lenis.scrollTo(0, { immediate: true, force: true });
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      lenis.start();
      setTimeout(() => ScrollTrigger.refresh(), 100);
    };
  }, [visible, lenis]);

  useEffect(() => {
    if (seenRecently()) return;
    const assets = introAssets();
    progress.current = assets.map(() => 0);
    assets.forEach((url, i) => {
      void load(url, (percent) => {
        progress.current[i] = percent;
      });
    });
    const timer = setInterval(() => {
      const loaded = Math.round(progress.current.reduce((sum, n) => sum + n, 0) / assets.length);
      setCount((current) => Math.min(100, current + 1, Math.max(current, loaded)));
    }, 20);
    return () => clearInterval(timer);
  }, []);

  const enter = (withSound: boolean) => {
    if (unlocked) return;
    markIntroEntered();
    setAudioOn(withSound);
    setUnlocked(true);
    setTimeout(() => setLeaving(true), 900);
  };

  const finish = () => {
    if (!leaving) return;
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      // Storage is blocked; the cookie still remembers the visit.
    }
    document.cookie = `${COOKIE}=true; max-age=${TWELVE_HOURS}; path=/`;
    setVisible(false);
    onDone();
    loadInBackground();
  };

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: 1, delay: 1.2, ease: "easeInOut" }}
      onAnimationComplete={finish}
      className="fixed inset-0 z-250 bg-transparent flex flex-col items-center justify-center overflow-hidden select-none"
    >
      <svg className="pointer-events-none absolute inset-0 w-full h-full z-0" aria-hidden="true">
        <defs>
          <mask id="keyhole-punch" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
            <rect width="100%" height="100%" fill="white" />
            <svg viewBox="0 0 1376 768" {...plate} preserveAspectRatio="none" className="overflow-visible">
              <path d={KEYHOLE} fill="black" />
            </svg>
          </mask>
          <clipPath id="keyhole-clip" clipPathUnits="objectBoundingBox">
            <path d={KEYHOLE_UNIT} />
          </clipPath>
        </defs>
      </svg>

      <motion.svg animate={{ scale: leaving ? 25 : 1 }} transition={ZOOM} className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <rect width="100%" height="100%" fill="#f3dfc1" mask={ready ? "url(#keyhole-punch)" : undefined} />
      </motion.svg>

      <motion.div animate={{ scale: leaving ? 25 : 1 }} transition={ZOOM} className="relative flex items-center justify-center w-full h-full z-10 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] xl:w-[30vw] aspect-[1376/768]">
          <div className="absolute inset-0 z-10" style={{ clipPath: "url(#keyhole-clip)" }}>
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: unlocked ? 90 : 0 }}
              transition={{ type: "spring", duration: 3.6, bounce: 0.15 }}
              className="absolute bg-black z-10 origin-top-right"
              style={{ top: "24.089%", left: "43.314%", width: "13.445%", height: "53.906%" }}
            />
          </div>
          <div className="absolute inset-0 z-20">
            <Image src="/images/key-hole-1.webp" alt="Sculpted brass keyhole cover plate" fill priority className="object-cover" />
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {!ready && (
          <motion.div key="counter" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: "easeInOut" }} className="absolute inset-0 flex items-end z-30 pointer-events-none bg-[#F3DFC1]">
            <div className="flex items-center justify-center text-[20vw] md:text-[15vw] xl:text-[10vw] font-[Luxia-Display] font-light text-primary leading-none tracking-tight">
              {[...String(count).padStart(3, "0")].map((digit, i) => (
                <RollingDigit key={i} value={Number(digit)} />
              ))}
              <span>%</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-[10vh] z-40 flex flex-col items-center justify-center min-h-[120px] w-full">
        {ready && !leaving && (
          <div className="flex flex-col items-center gap-4">
            <Button label="Discover the Stay" onClick={() => enter(true)} className="xl:px-12!" />
            <Button label="Silent Entrance" onClick={() => enter(false)} variant="outline" className="px-14! xl:px-14! xl:py-1.5!" />
          </div>
        )}
      </div>
    </motion.div>
  );
}
