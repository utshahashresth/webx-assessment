"use client";

import { Icon } from "@iconify/react";
import { useState } from "react";

export type Stay = { checkIn: Date | null; checkOut: Date | null };

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function today() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

export default function Calendar({ stay, onChange, price }: { stay: Stay; onChange: (stay: Stay) => void; price: string }) {
  const { checkIn, checkOut } = stay;
  const now = today();
  const [month, setMonth] = useState(() => new Date(now.getFullYear(), now.getMonth(), 1));
  const [hovered, setHovered] = useState<Date | null>(null);

  const blanks = (month.getDay() + 6) % 7; // the week starts on Monday
  const dayCount = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const isCurrentMonth = month <= now;
  const shiftMonth = (by: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + by, 1));

  const pick = (date: Date) => {
    if (!checkIn || checkOut || date < checkIn) onChange({ checkIn: date, checkOut: null });
    else if (date > checkIn) onChange({ checkIn, checkOut: date });
  };

  return (
    <div className="p-4 xl:p-8 pb-4">
      <div className="flex justify-between items-center mb-4 md:mb-8 px-8 xl:px-16">
        <button
          onClick={() => shiftMonth(-1)}
          disabled={isCurrentMonth}
          aria-label="Previous month"
          className={`p-2 transition-colors ${isCurrentMonth ? "text-white/10 cursor-not-allowed" : "text-white hover:text-secondary"}`}
        >
          <Icon icon="mdi:chevron-left" className="text-3xl xl:text-[1.5vw]" />
        </button>
        <h3 className="text-xl md:text-2xl xl:text-[1.2vw] text-white font-sans tracking-wide">{month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h3>
        <button onClick={() => shiftMonth(1)} aria-label="Next month" className="p-2 text-white hover:text-secondary transition-colors">
          <Icon icon="mdi:chevron-right" className="text-3xl xl:text-[1.5vw]" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-4 text-center">
        {WEEKDAYS.map((day) => (
          <div key={day} className="text-sm xl:text-[1vw] font-medium text-white/50 py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-2 gap-x-1 md:gap-y-4 text-center">
        {Array.from({ length: blanks }, (_, i) => (
          <div key={`blank-${i}`} className="p-2 md:p-4" />
        ))}
        {Array.from({ length: dayCount }, (_, i) => {
          const date = new Date(month.getFullYear(), month.getMonth(), i + 1);
          const past = date < now;
          const isIn = date.getTime() === checkIn?.getTime();
          const isOut = date.getTime() === checkOut?.getTime();
          const selected = isIn || isOut;
          const inRange = Boolean(checkIn && date > checkIn && (checkOut ? date < checkOut : hovered && date <= hovered));
          const rangeOpen = isIn && Boolean(checkOut || (hovered && checkIn && hovered > checkIn));
          const band = inRange
            ? "bg-secondary/10"
            : rangeOpen
              ? "bg-linear-to-r from-transparent to-secondary/10"
              : isOut
                ? "bg-linear-to-r from-secondary/10 to-transparent"
                : "";

          return (
            <div key={i} className="relative flex justify-center items-center" onMouseEnter={() => checkIn && !checkOut && !past && setHovered(date)}>
              {band && <div className={`absolute inset-y-0 w-full z-0 ${band}`} />}
              <button
                onClick={() => pick(date)}
                disabled={past}
                className={`relative z-10 flex flex-col justify-center items-center w-12 h-12 md:w-16 md:h-16 xl:size-[3vw] transition-all duration-200 ${past ? "cursor-not-allowed opacity-30" : ""} ${selected ? "bg-secondary shadow-[0_0_15px_rgba(235,208,171,0.3)]" : past ? "" : "hover:bg-white/5"}`}
              >
                <span className={`text-sm md:text-xl xl:text-[1vw] font-medium ${selected ? "text-black" : past ? "text-white line-through" : "text-white"}`}>{i + 1}</span>
                {selected ? (
                  <span className="text-[2vw] md:text-[1.5vw] xl:text-[0.6vw] text-black mt-0.5 uppercase tracking-wider">{isIn ? "Check In" : "Check Out"}</span>
                ) : (
                  !past && <span className="text-[2vw] md:text-[1.5vw] xl:text-[0.8vw] mt-0.5 text-white/40">{price}</span>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
