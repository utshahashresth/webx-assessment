"use client";

import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import Footer from "./Footer";
import LenisProvider from "./LenisProvider";
import Navbar from "./Navbar";
import Preloader from "./Preloader";
import ScrollCue from "./ScrollCue";

/** `skipIntro` comes from the cookie, so returning visitors never see the intro flash. */
export default function AppShell({ skipIntro, children }: { skipIntro: boolean; children: React.ReactNode }) {
  const pathname = usePathname();
  const [introDone, setIntroDone] = useState(skipIntro);
  const finishIntro = useCallback(() => setIntroDone(true), []);
  const showIntro = pathname === "/" && !introDone;

  return (
    <LenisProvider>
      {showIntro && <Preloader onDone={finishIntro} />}
      <Navbar />
      <div className="relative z-10 bg-background min-h-dvh">
        <ScrollCue hidden={showIntro} />
        {children}
      </div>
      <Footer />
    </LenisProvider>
  );
}
