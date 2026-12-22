"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import AudioToggle from "./AudioToggle";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setHidden(y > (scrollY.getPrevious() ?? 0) && y > 20);
    setScrolled(y > 100);
  });

  return (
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
        <div className="flex-1" />
      </div>
    </motion.nav>
  );
}
