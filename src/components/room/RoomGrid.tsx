"use client";

import Image from "next/image";
import { useState } from "react";
import BookingModal from "@/components/ui/BookingModal";
import Button from "@/components/ui/Button";
import { rooms } from "@/data/rooms";

export default function RoomGrid() {
  const [selected, setSelected] = useState("");
  const [booking, setBooking] = useState(false);

  return (
    <section className="relative overflow-hidden bg-black select-none">
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-16 items-stretch">
        {rooms.map((room) => (
          <div key={room.title} className="flex flex-col gap-6 h-full">
            <div className="space-y-4">
              <h2 className="text-[7vw] md:text-[5vw] xl:text-[2.5vw] text-secondary tracking-wide leading-tight">{room.title}</h2>
              <p className="text-[4vw] md:text-[2vw] xl:text-[1vw] text-white/60 leading-relaxed tracking-wide">{room.description}</p>
            </div>
            <div className="group flex flex-col gap-2 mt-auto">
              <div className="relative aspect-4/3 w-full overflow-hidden">
                <Image src={room.image} alt={room.title} fill className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-700 ease-out" />
                <div className="absolute inset-0 bg-linear-to-t from-[#160d08]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <span className="text-[5vw] md:text-[3vw] xl:text-[1.5vw] text-secondary font-sans font-light">
                {room.price}
                <span className="text-[3vw] md:text-[1.8vw] xl:text-[0.9vw] text-white/60 font-normal"> / night</span>
              </span>
              <div className="w-full h-px bg-secondary" />
              <Button
                label="Reserve Now"
                variant="outline-secondary"
                className="w-full!"
                onClick={() => {
                  setSelected(room.title);
                  setBooking(true);
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <BookingModal isOpen={booking} onClose={() => setBooking(false)} selectedRoom={selected} />
    </section>
  );
}
