"use client";

import Image from "next/image";
import { useState } from "react";
import BookingModal from "@/components/ui/BookingModal";
import Button from "@/components/ui/Button";

export default function ReserveTable() {
  const [booking, setBooking] = useState(false);
  return (
    <section className="p-0 h-dvh relative">
      <Image src="/images/dining/dining-19.webp" alt="bar" fill className="object-cover" />
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-black" />
      <div className="relative h-full flex items-center justify-center text-center text-white">
        <div className="md:w-[70%] xl:w-[50%] mx-auto space-y-4">
          <h1 className="text-[9vw] md:text-[6vw] xl:text-[3.5vw] leading-[1.1]">
            Savor the Art of
            <br />
            Fine Dining.
          </h1>
          <p className="xl:w-[70%] text-[4vw] md:text-[2.5vw] xl:text-[1.2vw] mx-auto">
            Embark on a culinary journey where seasonal alpine ingredients meet modern gastronomic artistry, crafting unforgettable moments of taste and refinement.
          </p>
          <Button label="Reserve a Table" variant="outline" onClick={() => setBooking(true)} className="border-white! text-white! hover:bg-white/50!" />
        </div>
      </div>
      {/* The original opens the room booking form here too. */}
      <BookingModal isOpen={booking} onClose={() => setBooking(false)} />
    </section>
  );
}
