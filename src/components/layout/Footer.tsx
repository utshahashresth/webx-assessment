"use client";

import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Particles from "@/components/ui/Particles";
import ProtectedEmail from "@/components/ui/ProtectedEmail";
import { navLinks } from "@/data/navigation";
import { useInView, usePlayWhenVisible } from "@/hooks/useInView";

const videoFor = (pathname: string) => {
  if (["/", "/room", "/about"].includes(pathname)) return "/videos/golden.mp4";
  return pathname === "/wellness" ? "/videos/water-3.mp4" : "/videos/fire.mp4";
};

export default function Footer() {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const spacer = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [height, setHeight] = useState(0);
  const inFlow = pathname === "/history";
  // A fixed footer always "intersects" the viewport, so watch the spacer that uncovers it instead.
  const visible = useInView(inFlow ? ref : spacer);
  usePlayWhenVisible(video, visible);
  const absent = pathname === "/gallery" || pathname === "/contact";

  useEffect(() => {
    const footer = ref.current;
    if (!footer) return;
    const observer = new ResizeObserver(() => setHeight(footer.getBoundingClientRect().height));
    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  if (absent) return null;

  return (
    <>
      {/* The footer is fixed behind the page; this space lets the page scroll off it. */}
      {!inFlow && <div ref={spacer} style={{ height }} className="w-full pointer-events-none bg-transparent" />}
      <footer
        id="footer"
        ref={ref}
        className={`${inFlow ? "relative z-20" : "fixed bottom-0 left-0 z-0"} w-full text-white select-none overflow-hidden bg-black flex flex-col pt-16`}
      >
        <div className="pad-x flex-1 flex flex-col justify-between">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-12 md:gap-4 xl:gap-8 items-start w-full">
            <div className="hidden xl:flex flex-col space-y-6 max-w-[90%]">
              <h2 className="text-2xl xl:text-[2vw] text-white tracking-tight">
                See how we can help your hotel grow.
                <br className="hidden xl:block" />
                Get in touch today.
              </h2>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 border border-white/40 hover:border-white px-5 py-2.5 text-xs xl:text-[0.8vw] font-semibold tracking-widest uppercase bg-transparent hover:bg-white hover:text-black transition-all duration-300"
                >
                  <span>Contact Us</span>
                  <Icon icon="mdi:arrow-top-right" className="size-4 xl:size-[1vw]" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 place-items-center md:place-items-start text-center md:text-left gap-4 gap-x-12">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-zinc-400 hover:text-white transition-colors duration-200 text-sm md:text-base xl:text-[1vw] font-medium">
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-4 text-center md:text-right md:justify-self-end">
              <span className="text-white font-semibold xl:text-[1vw] tracking-widest uppercase">Connect</span>
              <div className="text-zinc-400 space-y-1.5 text-sm md:text-base xl:text-[1vw] font-light leading-relaxed">
                <p>Nuwakot, Nepal</p>
                <p>
                  <ProtectedEmail />
                </p>
                <p>+977 9876543210</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-4 md:mt-16 pt-6 pb-6 flex flex-col md:flex-row items-center justify-between gap-4 w-full">
            <p className="text-xs xl:text-[0.8vw] text-zinc-500">
              © 2026 <span className="text-white font-medium">Kirant.</span> All rights reserved.
            </p>
            <div className="flex flex-col md:flex-row items-center gap-2">
              <p className="text-xs xl:text-[0.8vw] text-zinc-500">Designed &amp; Developed by</p>
              <a target="_blank" rel="noopener noreferrer" href="https://www.webxnepal.com" className="hover:text-white transition-colors">
                <div className="relative w-[12vw] md:w-[6vw] lg:w-[3vw]">
                  <Image src="/webx-logo.png" alt="WebX Logo" width={200} height={100} className="w-full h-auto md:mb-1" />
                  <div className="absolute -bottom-[100%] left-1/2 -translate-x-1/2 w-full h-full z-40">
                    {/* Four stacked hairlines make the glow bright enough. */}
                    {[0, 1, 2, 3].map((n) => (
                      <div key={n} className="absolute top-0 left-1/2 -translate-x-1/2 bg-linear-to-r from-transparent via-white to-transparent h-px w-[120%]" />
                    ))}
                    <Particles paused={!visible} />
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div
          className="relative w-full h-[15vh] sm:h-[22vh] md:h-[20vh] lg:h-[38vh] xl:h-[45vh] bg-black overflow-hidden flex items-end justify-center pointer-events-none mt-auto"
          style={{ transform: "translate3d(0, 0, 0)", WebkitMaskImage: "-webkit-radial-gradient(white, black)" }}
        >
          <video ref={video} src={videoFor(pathname)} autoPlay loop muted playsInline preload="auto" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-[-2px] bg-black text-white mix-blend-multiply flex items-end justify-center">
            <span className="text-[21vw] font-[Luxia-Display] font-black tracking-wide leading-[0.75] text-center block w-full uppercase">KIRANT</span>
          </div>
        </div>
      </footer>
    </>
  );
}
