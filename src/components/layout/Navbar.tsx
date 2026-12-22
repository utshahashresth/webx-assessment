"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/data/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import AudioToggle from "./AudioToggle";
import { useLenis } from "./LenisProvider";

const barClass = "absolute left-0 w-full h-0.5 xl:h-[0.2vh] bg-white -translate-y-1/2";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const overlay = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    setHidden(y > (scrollY.getPrevious() ?? 0) && y > 20);
    setScrolled(y > 100);
  });

  // Fade and slide the overlay; the first run only sets the closed state, without animating.
  const firstRun = useRef(true);
  useGSAP(() => {
    const links = overlay.current?.querySelectorAll("li");
    if (firstRun.current) {
      firstRun.current = false;
      gsap.set(overlay.current, { autoAlpha: 0 });
      return;
    }
    gsap.to(overlay.current, { autoAlpha: open ? 1 : 0, duration: 0.5, ease: "power2.inOut", overwrite: true });
    if (open && links) gsap.fromTo(links, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.05, delay: 0.1 });
  }, [open]);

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

  return (
    <>
    <motion.nav
      variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 left-0 w-full z-210 py-3 pad-x transition-colors duration-500 ${scrolled ? "bg-black" : "bg-transparent"}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1 flex justify-start items-center">
          <AudioToggle iconClassName="invert" />
        </div>
        <div className="flex shrink-0 justify-center items-center">
          <Link href="/" className="relative size-[8vw] md:size-[5vw] xl:size-[2.5vw]">
            <Image src="/yellowIcon.png" alt="Kirant Logo" fill className="object-contain" priority />
          </Link>
        </div>
        <div className="flex-1 flex justify-end items-center">
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            className="relative size-[6vw] md:size-[3vw] xl:size-[1.2vw]"
          >
            {open ? (
              <>
                <span className={`${barClass} top-1/2 rotate-45`} />
                <span className={`${barClass} top-1/2 -rotate-45`} />
              </>
            ) : (
              <>
                <span className={`${barClass} top-[20%]`} />
                <span className={`${barClass} top-1/2`} />
                <span className={`${barClass} top-[80%]`} />
              </>
            )}
          </button>
        </div>
      </div>
    </motion.nav>

    <div
      id="site-menu"
      ref={overlay}
      aria-hidden={!open}
      style={{ opacity: 0, visibility: "hidden" }}
      className="fixed inset-0 z-200 bg-black/95 flex items-center justify-center pad-x"
    >
      <nav aria-label="Main">
        <ul className="flex flex-col items-center gap-2 md:gap-3 xl:gap-[1vh]">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="font-[Luxia-Display] text-white hover:text-secondary transition-colors duration-300 text-[9vw] md:text-[6vw] xl:text-[3vw] leading-[1.1]"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    </>
  );
}
