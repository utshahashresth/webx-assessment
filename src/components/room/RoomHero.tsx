"use client";

import { Icon } from "@iconify/react";
import Image from "next/image";
import { useState } from "react";
import BookingModal from "@/components/ui/BookingModal";
import Button from "@/components/ui/Button";
import { useSmallerDevice } from "@/hooks/useSmallerDevice";

const info = [
  { icon: "lucide:clock", title: "CHECK-IN / OUT", value: "3:00 PM / 11:00 AM" },
  { icon: "mdi:phone-outline", title: "CUSTOMER SUPPORT", value: "+977 9876543210" },
  { icon: "mdi:map-marker-outline", title: "HOTEL LOCATION", value: "Nuwakot, Nepal" },
];

function InfoBar({ className = "" }: { className?: string }) {
  return (
    <section className={`w-full py-0 select-none bg-black/60 absolute bottom-0 inset-x-0 overflow-hidden ${className}`}>
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 place-items-center">
        {info.map((item, i) => (
          <div key={item.title} className={`group relative flex items-center gap-4 py-8 overflow-hidden cursor-pointer ${i === 2 ? "md:col-span-2 xl:col-span-1 md:justify-self-center" : ""}`}>
            <div className="flex items-center justify-center size-[10vw] md:size-[7vw] xl:size-[3vw] rounded-full border border-secondary/30 bg-black/40 group-hover:border-secondary group-hover:bg-secondary/10 transition-all duration-500 shadow-md">
              <Icon icon={item.icon} className="size-[6vw] md:size-[4vw] xl:size-[1.5vw] text-secondary group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="flex flex-col gap-2 z-10">
              <span className="text-[3.5vw] md:text-[2.4vw] xl:text-[0.8vw] font-semibold tracking-wide text-white group-hover:text-secondary transition-colors duration-500 uppercase">{item.title}</span>
              <span className="text-[3vw] md:text-[2.8vw] xl:text-[0.8vw] leading-relaxed text-zinc-300 group-hover:text-white transition-colors duration-500 tracking-wide">{item.value}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function RoomHero() {
  const small = useSmallerDevice();
  const [booking, setBooking] = useState(false);

  return (
    <>
      <section className="py-0 px-0 h-dvh relative">
        <div className="absolute inset-0">
          <Image src="/images/room/double-bedroom-3.webp" alt="hero image" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-black/40" />
        </div>
        <div className="relative h-full flex items-center justify-center text-center text-secondary pad-x">
          <div className="md:w-[70%] xl:w-[50%] mx-auto space-y-4">
            <h1 className="text-[9vw] md:text-[6vw] xl:text-[3.5vw] leading-[1.1]">
              A Sanctuary of
              <br />
              Quiet Luxury.
            </h1>
            <p className="xl:w-[70%] text-[4vw] md:text-[2.5vw] xl:text-[1.2vw] mx-auto">
              Retreat to beautifully crafted rooms designed for quiet comfort, where warm natural textures and simple elegance create a peaceful sanctuary.
            </p>
            <div className="pt-2">
              <Button label="Reserve Now" variant="outline-secondary" onClick={() => setBooking(true)} />
            </div>
          </div>
        </div>
        <BookingModal isOpen={booking} onClose={() => setBooking(false)} />
        {!small && <InfoBar />}
      </section>
      {small && <InfoBar className="relative! bg-black!" />}
    </>
  );
}
