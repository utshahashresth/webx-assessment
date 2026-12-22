"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import AudioToggle from "./AudioToggle";
import FloorPlanMenu from "./FloorPlanMenu";
import { useLenis } from "./LenisProvider";

const barClass = "block w-6 h-0.5 xl:w-[1.5vw] xl:h-[0.2vh] transition-colors bg-white";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (y) => {
    setHidden(y > (scrollY.getPrevious() ?? 0) && y > 20 && !open);
    setScrolled(y > 100);
  });

  // Lock scrolling while the menu is open; Escape closes it.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  const solid = scrolled && !open;

  return (
    <>
      <motion.nav
        variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 left-0 w-full z-210 py-3 pad-x transition-colors duration-500 ${solid ? "bg-black" : "bg-transparent"}`}
      >
        <div className="flex items-center justify-between">
          <div className="flex-1 flex justify-start items-center">
            <AudioToggle iconClassName="invert" />
          </div>
          <div className="flex shrink-0 justify-center items-center">
            <Link href="/" onClick={() => setOpen(false)} className="relative size-[8vw] md:size-[5vw] xl:size-[2.5vw]">
              <Image src="/yellowIcon.png" alt="Kirant Logo" fill className="object-contain" priority />
            </Link>
          </div>
          <div className="flex-1 flex justify-end items-center">
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex flex-col gap-1.5 z-50 p-2 relative text-white"
            >
              <motion.span animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className={barClass} />
              <motion.span animate={{ opacity: open ? 0 : 1 }} className={barClass} />
              <motion.span animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className={barClass} />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-200 bg-black flex flex-col items-center justify-center p-4 pt-16 md:p-8 shadow-2xl touch-none overscroll-none"
          >
            <FloorPlanMenu onClose={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
