"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import ProtectedEmail from "@/components/ui/ProtectedEmail";
import { useSmallerDevice } from "@/hooks/useSmallerDevice";

const empty = { name: "", phone: "", email: "", guests: "1", topic: "general info", comments: "" };
type Form = typeof empty;

const labelClass = "text-[13px] text-zinc-400 font-light tracking-wide font-[Luxia-Display]";
const inputClass = "w-full bg-[#111] text-white border border-[#222] focus:border-secondary rounded-xl px-4 py-3 outline-none text-[15px] placeholder:text-zinc-600 transition-all font-light";
const topics = ["General Info", "Suite Reservations", "Wellness Retreats", "Event Hosting", "Dining Packages"];

function Field({ id, label, required, children }: { id: string; label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={labelClass}>
        {label} {required && <span className="text-secondary">*</span>}
      </label>
      {children}
    </div>
  );
}

export default function ContactPage() {
  const small = useSmallerDevice();
  const [form, setForm] = useState<Form>(empty);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const bind = (name: keyof Form) => ({
    id: name,
    name,
    value: form[name],
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm({ ...form, [name]: event.target.value }),
  });

  // Simulated, like the original: nothing is sent anywhere.
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 2000);
  };

  const close = () => {
    setSent(false);
    setForm(empty);
  };

  const selectOf = (name: "guests" | "topic", options: string[], toValue = (option: string) => option) => (
    <div className="relative">
      <select {...bind(name)} required className={`${inputClass} appearance-none cursor-pointer`}>
        {options.map((option) => (
          <option key={option} value={toValue(option)}>
            {option}
          </option>
        ))}
      </select>
      <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500 text-xs">▼</span>
    </div>
  );

  return (
    <section className="min-h-dvh md:h-dvh w-full bg-black select-none relative overflow-hidden p-0!">
      <div className="h-full w-full flex flex-col md:flex-row">
        {!small && (
          <div className="hidden md:block w-1/2 relative h-full overflow-hidden">
            <Image src="/images/home/reception-4.webp" alt="Reception center" fill className="object-cover object-[10%_50%]" priority />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent z-10" />
            <div className="absolute bottom-12 left-12 right-12 z-20 text-white space-y-2">
              <h2 className="text-[3vw] xl:text-[2.2vw] leading-tight tracking-wide">The Art of Staying Well</h2>
              <p className="text-[1.5vw] xl:text-[1vw] text-zinc-300">Every detail begins with a conversation. Let us assist you in creating your perfect stay.</p>
            </div>
          </div>
        )}

        <div className="w-full xl:w-1/2 h-full flex flex-col justify-center bg-black text-white relative px-4 md:px-8 xl:px-0">
          <div data-lenis-prevent className="xl:w-[80%] mx-auto py-8 flex flex-col justify-center h-full overflow-y-auto pt-16">
            <div className="space-y-8">
              <div className="space-y-3">
                <h1 className="text-[32px] md:text-[40px] font-light leading-none tracking-wide">Get in touch</h1>
                <p className="text-[14px] text-zinc-400 font-light leading-relaxed">Have a question or want to book a stay? Drop us a line and we will get back to you shortly.</p>
              </div>
              <form onSubmit={submit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field id="name" label="Full name" required>
                    <input type="text" {...bind("name")} placeholder="Full Name" required className={inputClass} />
                  </Field>
                  <Field id="phone" label="Phone number">
                    <input type="tel" {...bind("phone")} placeholder="+977 xxx xxx xxx" className={inputClass} />
                  </Field>
                </div>
                <Field id="email" label="Email address" required>
                  <input type="email" {...bind("email")} placeholder="email" required className={inputClass} />
                </Field>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field id="guests" label="Number of guests" required>
                    {selectOf("guests", ["1", "2", "3", "4", "5", "5+"])}
                  </Field>
                  <Field id="topic" label="Select topic" required>
                    {selectOf("topic", topics, (topic) => topic.toLowerCase())}
                  </Field>
                </div>
                <Field id="comments" label="Your message" required>
                  <textarea {...bind("comments")} placeholder="How can we help you?" required rows={3} className={`${inputClass} resize-none`} />
                </Field>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-secondary hover:bg-white/60 disabled:opacity-50 disabled:hover:bg-secondary text-black font-semibold py-3.5 px-6 rounded-xl text-[15px] tracking-wider transition-all duration-300 mt-2 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  {sending ? (
                    <>
                      <span className="animate-spin size-5 rounded-full border-4 border-black/25 border-t-black/75" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
              <p className="text-center text-[3vw] md:text-[1.8vw] xl:text-[0.8vw] text-zinc-600 font-light">
                Prefer direct contact? Call us at <span className="text-zinc-400 font-normal">9876543210</span> or email{" "}
                <span className="text-zinc-400 font-normal">
                  <ProtectedEmail />
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {sent && (
          <div key="sent" role="dialog" aria-modal="true" aria-label="Message sent" className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-md bg-[#111] border border-zinc-800 rounded-3xl p-6 md:p-8 text-center space-y-6 shadow-2xl z-10"
            >
              <div className="size-16 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto border border-secondary/20">
                <svg className="size-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <motion.path initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.2, duration: 0.4 }} strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary text-[11px] tracking-[0.2em] uppercase font-medium">Reservation Success</span>
                <h3 className="text-[28px] font-light leading-tight text-white">
                  Thank you, <br />
                  <span className="text-secondary font-normal">{form.name || "Guest"}</span>!
                </h3>
              </div>
              <dl className="bg-black/40 border border-zinc-900 rounded-2xl p-4 text-left space-y-2 text-[13px]">
                <Row label="Topic:" value={form.topic} className="text-white font-medium capitalize" />
                <Row label="Guests:" value={form.guests} className="text-secondary font-medium" />
                <Row label="Email:" value={form.email} className="text-zinc-300 truncate max-w-[200px]" />
                {form.phone && <Row label="Phone:" value={form.phone} className="text-zinc-300" />}
              </dl>
              <p className="text-[14px] text-zinc-400 leading-relaxed">Your reservation request has been transmitted. Our hospitality concierges will review your details and contact you shortly.</p>
              <button onClick={close} className="w-full bg-secondary hover:bg-white/60 text-black font-semibold py-3 px-6 rounded-xl text-[14px] tracking-wider transition-all duration-300 shadow-md hover:shadow-lg">
                Close Window
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Row({ label, value, className }: { label: string; value: string; className: string }) {
  return (
    <div className="flex justify-between border-b border-zinc-900 pb-2 [&:nth-child(4)]:border-0 [&:nth-child(4)]:pb-0">
      <dt className="text-zinc-500 font-light">{label}</dt>
      <dd className={className}>{value}</dd>
    </div>
  );
}
