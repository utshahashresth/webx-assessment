"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import AudioToggle from "./AudioToggle";
import FloorPlanMenu from "./FloorPlanMenu";

const ALWAYS_TRANSPARENT = ["/gallery", "/history"];
const barClass = "block w-6 h-0.5 xl:w-[1.5vw] xl:h-[0.2vh] transition-colors";

export default function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setHidden(y > (scrollY.getPrevious() ?? 0) && y > 20 && !open);
    setScrolled(y > 100);
  });

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // About opens on a white screen, so its icons start out black.
  const dark = pathname === "/about" && !scrolled && !open;
  const bar = dark ? "bg-black" : "bg-white";
  const solid = scrolled && !open && !ALWAYS_TRANSPARENT.includes(pathname);
  const background = !solid ? "bg-transparent" : pathname === "/wellness" ? "bg-primary" : "bg-black";

  return (
    <>
      <motion.nav
        variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 left-0 w-full z-210 py-3 pad-x transition-colors duration-500 ${background}`}
      >
        <div className="flex items-center justify-between">
          <div className="flex-1 flex justify-start items-center">
            <AudioToggle iconClassName={dark ? "" : "invert"} />
          </div>
          <div className="flex shrink-0 justify-center items-center">
            <Link href="/" onClick={() => setOpen(false)} className="relative size-[8vw] md:size-[5vw] xl:size-[2.5vw]">
              <Image src="/yellowIcon.png" alt="Kirant Logo" fill className="object-contain" priority />
            </Link>
          </div>
          <div className="flex-1 flex justify-end items-center">
            <button onClick={() => setOpen(!open)} aria-label="Toggle Menu" aria-expanded={open} className="flex flex-col gap-1.5 z-50 p-2 relative text-white">
              <motion.span animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className={`${barClass} ${bar}`} />
              <motion.span animate={{ opacity: open ? 0 : 1 }} className={`${barClass} ${bar}`} />
              <motion.span animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className={`${barClass} ${bar}`} />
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
            className="fixed inset-0 z-200 bg-black flex flex-col items-center justify-center p-8 shadow-2xl"
          >
            <FloorPlanMenu onClose={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
