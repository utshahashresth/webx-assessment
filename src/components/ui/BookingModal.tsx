"use client";

import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { rooms } from "@/data/rooms";
import Button from "./Button";
import Calendar, { type Stay } from "./Calendar";

const DEFAULT_ROOM = "Double Bed Room";
const labelClass = "text-[3vw] md:text-[1.7vw] xl:text-[0.8vw] text-white/50 uppercase tracking-widest";
const controlClass = "w-full bg-transparent border-b px-0 py-2 text-white focus:border-secondary focus:outline-none transition-colors text-[4vw] md:text-[2vw] xl:text-[1vw]";

type Details = { room: string; guests: string; name: string; phone: string; email: string };
type Errors = Partial<Record<keyof Details, string>>;

export const formatDate = (date: Date | null) => date?.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) ?? "--";

function validate({ name, email, phone }: Details): Errors {
  const errors: Errors = {};
  if (name.trim().length < 2) errors.name = "Name must be at least 2 characters.";
  if (!/^[a-z0-9._%+-]+@(gmail|yahoo|outlook|hotmail)\.com$/i.test(email)) errors.email = "Please use a valid email.";
  if (!/^\d{10}$/.test(phone.replace(/\D/g, ""))) errors.phone = "Phone number must be exactly 10 digits.";
  return errors;
}

type BookingModalProps = { isOpen: boolean; onClose: () => void; selectedRoom?: string };

export default function BookingModal({ isOpen, onClose, selectedRoom }: BookingModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div key="booking" role="dialog" aria-modal="true" aria-label="Reservation" data-lenis-prevent className="fixed inset-0 z-300 flex items-center justify-center text-left">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={onClose} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="relative w-full max-w-2xl xl:max-w-[40vw] max-h-[95vh] md:max-h-[90vh] overflow-y-auto z-10 px-2 md:px-0"
          >
            <BookingSteps onClose={onClose} selectedRoom={selectedRoom} />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/** Mounted fresh each time the modal opens, so every booking starts blank. */
function BookingSteps({ onClose, selectedRoom }: { onClose: () => void; selectedRoom?: string }) {
  const [step, setStep] = useState<"dates" | "details" | "success">("dates");
  const [stay, setStay] = useState<Stay>({ checkIn: null, checkOut: null });
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [details, setDetails] = useState<Details>({ room: selectedRoom || DEFAULT_ROOM, guests: "2", name: "", phone: "", email: "" });
  const price = rooms.find((room) => room.title === details.room)?.price ?? "$189";
  const datesChosen = Boolean(stay.checkIn && stay.checkOut);

  const update = (field: keyof Details, value: string) => {
    setDetails((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  // There is no backend: the original also just waits, then confirms.
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const found = validate(details);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2500));
    setSubmitting(false);
    setStep("success");
  };

  const field = (name: "name" | "phone" | "email", label: string, type: string) => (
    <div className="space-y-2 relative">
      <label htmlFor={`booking-${name}`} className={labelClass}>
        {label}
      </label>
      <input
        id={`booking-${name}`}
        type={type}
        name={name}
        required
        value={details[name]}
        placeholder={label}
        onChange={(event) => update(name, event.target.value)}
        className={`${controlClass} placeholder:text-white/20 ${errors[name] ? "border-red-500" : "border-white/20"}`}
      />
      {errors[name] && <p className="text-red-500 text-[10px] md:text-[1.7vw] xl:text-[0.8vw] mt-2 absolute -bottom-6">{errors[name]}</p>}
    </div>
  );

  const select = (name: "room" | "guests", label: string, options: { value: string; text: string }[]) => (
    <div className="space-y-2">
      <label htmlFor={`booking-${name}`} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <select id={`booking-${name}`} name={name} value={details[name]} onChange={(event) => update(name, event.target.value)} className={`${controlClass} border-white/20 appearance-none cursor-pointer`}>
          {options.map((option) => (
            <option key={option.value} value={option.value} className="bg-[#0a0a0a]">
              {option.text}
            </option>
          ))}
        </select>
        <Icon icon="mdi:chevron-down" className="absolute right-0 top-1/2 -translate-y-1/2 text-white/50 text-xl pointer-events-none" />
      </div>
    </div>
  );

  return (
    <div className="bg-[#0a0a0a] border border-secondary/20 shadow-2xl relative flex flex-col">
      <button onClick={onClose} aria-label="Close" className="absolute top-2 right-2 text-white/50 hover:text-secondary transition-colors z-20">
        <Icon icon="mdi:close" className="size-[6vw] md:size-[3vw] xl:size-[2vw]" />
      </button>

      <AnimatePresence mode="wait">
        {step === "dates" && (
          <motion.div key="dates" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex flex-col">
            <Calendar stay={stay} onChange={setStay} price={price} />
            <div className="bg-[#111] p-4 border-t border-secondary/10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-6 xl:gap-10 w-full md:w-auto overflow-x-auto">
                <StayDate label="Check In" date={stay.checkIn} />
                <Icon icon="mdi:arrow-right" className="text-white/30 text-xl xl:text-[1.5vw] shrink-0" />
                <StayDate label="Check Out" date={stay.checkOut} />
              </div>
              <Button
                label="Next"
                onClick={() => setStep("details")}
                disabled={!datesChosen}
                className={`w-full md:w-auto px-14! py-3! text-[3vw] md:text-[1.7vw] xl:text-[0.8vw] ${datesChosen ? "" : "opacity-50 cursor-not-allowed"}`}
              />
            </div>
          </motion.div>
        )}

        {step === "details" && (
          <motion.div key="details" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 xl:p-8">
            <div className="mb-4 md:mb-8">
              <button onClick={() => setStep("dates")} className="text-white/50 hover:text-secondary transition-colors flex items-center gap-2 mb-4 text-[3vw] md:text-[1.8vw] xl:text-[0.8vw] uppercase tracking-widest">
                <Icon icon="mdi:arrow-left" /> Back to Dates
              </button>
              <h3 className="text-[4.4vw] md:text-[2.4vw] xl:text-[1.4vw] text-secondary tracking-widest uppercase mb-2">Guest Details</h3>
              <p className="text-white/50 text-[3.5vw] md:text-[2vw] xl:text-[1vw]">
                You have selected {formatDate(stay.checkIn)} to {formatDate(stay.checkOut)}.
              </p>
            </div>
            <form onSubmit={submit} className="space-y-6">
              <div className="space-y-3 md:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
                  {select("room", "Room Type", rooms.map(({ title }) => ({ value: title, text: title })))}
                  {select("guests", "Number of Guests", ["1", "2", "3", "4", "5+"].map((n) => ({ value: n, text: `${n} ${n === "1" ? "Guest" : "Guests"}` })))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {field("name", "Full Name", "text")}
                  {field("phone", "Phone Number", "tel")}
                </div>
              </div>
              {field("email", "Email Address", "email")}
              <div className="pt-4 flex justify-end">
                <Button type="submit" label={submitting ? "Submitting..." : "Confirm Reservation"} disabled={submitting} className={`w-full md:w-auto px-12! py-3! md:py-4! ${submitting ? "opacity-70 cursor-not-allowed" : ""}`} />
              </div>
            </form>
          </motion.div>
        )}

        {step === "success" && (
          <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-8 md:p-16 flex flex-col items-center justify-center text-center min-h-[400px]">
            <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mb-6">
              <Icon icon="mdi:check" className="text-secondary text-5xl" />
            </div>
            <h3 className="text-3xl md:text-4xl text-secondary font-serif tracking-widest uppercase mb-4">Reservation Confirmed</h3>
            <p className="text-white/60 mb-8 max-w-md">
              Thank you, <span className="text-white">{details.name}</span>. Your reservation request for <span className="text-white">{details.room}</span> has been received. We have sent the details to{" "}
              <span className="text-white">{details.email}</span>.
            </p>
            <Button label="Done" onClick={onClose} className="px-12!" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StayDate({ label, date }: { label: string; date: Date | null }) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] xl:text-[0.8vw] text-white/50 uppercase tracking-widest font-semibold">{label}</span>
      <span className="text-sm md:text-base xl:text-[0.6vw] text-white whitespace-nowrap">{formatDate(date)}</span>
    </div>
  );
}
