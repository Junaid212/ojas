"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronDown, MessageCircle, X } from "lucide-react";
import { whatsappLink } from "@/data/brand";
import { therapies } from "@/data/therapies";
import { clinicalServices } from "@/data/clinicalCare";
import { cn } from "@/lib/utils";

/** App-wide "Book a Consultation" popup. Any component can call `useBooking().openBooking()`. */
const BookingContext = createContext<{ openBooking: () => void }>({ openBooking: () => {} });
export const useBooking = () => useContext(BookingContext);

interface Values {
  name: string;
  phone: string;
  treatment: string;
  date: string;
}
type Errors = Partial<Record<keyof Values, string>>;

const validate = (v: Values): Errors => {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  const digits = v.phone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15 || !/^[+\d\s()-]+$/.test(v.phone)) e.phone = "Please enter a valid phone number.";
  return e;
};

const empty: Values = { name: "", phone: "", treatment: "", date: "" };

/** Suggestions for the treatment box — clinical care services first, then every therapy. The visitor can also type their own. */
const treatmentOptions = Array.from(new Set([...clinicalServices.map((s) => s.title), ...therapies.map((t) => t.name)]));

const todayISO = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
const prettyDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
};

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const firstField = useRef<HTMLInputElement>(null);

  const openBooking = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  // lock page scroll, close on Escape, focus the first field
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => firstField.current?.focus(), 80);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open, close]);

  // reset the form a moment after it closes
  useEffect(() => {
    if (open) return;
    const t = window.setTimeout(() => {
      setValues(empty);
      setErrors({});
      setSentUrl(null);
    }, 400);
    return () => window.clearTimeout(t);
  }, [open]);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate(values);
    setErrors(err);
    if (Object.keys(err).length) {
      document.getElementById(`bk-${Object.keys(err)[0]}`)?.focus();
      return;
    }
    const text = [
      "Hello Ojas, I would like to book a consultation.",
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      values.treatment.trim() && `Treatment: ${values.treatment.trim()}`,
      values.date && `Preferred date: ${prettyDate(values.date)}`,
    ]
      .filter(Boolean)
      .join("\n");
    const url = whatsappLink(text);
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const label = "mb-1.5 block text-[0.72rem] font-bold uppercase tracking-[0.16em] text-earth/70";
  const field = "w-full rounded-xl border bg-[#f4f6ef] px-4 py-3 text-[1rem] text-forest outline-none transition-shadow placeholder:text-earth/40 focus:border-botanical focus:shadow-[0_0_0_4px_rgba(82,107,63,0.18)]";

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            key="booking"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <button type="button" aria-label="Close" onClick={close} className="absolute inset-0 bg-forest-deep/65 backdrop-blur-sm" />
            <motion.div
              className="relative my-auto w-full max-w-md overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_90px_-30px_rgba(8,24,16,0.8)]"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative bg-[linear-gradient(110deg,#3f4a26,#545A39)] px-6 pb-5 pt-6 sm:px-8">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">Book on WhatsApp</p>
                <h2 id="booking-title" className="font-display mt-1 pr-12 text-[2rem] font-medium leading-tight text-ivory">Reserve your visit</h2>
                <button type="button" aria-label="Close" onClick={close} className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-ivory/40 bg-ivory/10 text-ivory transition-colors hover:bg-ivory hover:text-forest">
                  <X className="size-4" />
                </button>
              </div>

              {sentUrl ? (
                <div className="px-6 py-8 text-center sm:px-8" role="status">
                  <CheckCircle2 className="mx-auto size-12 text-botanical" aria-hidden />
                  <h3 className="font-display mt-4 text-3xl text-forest">Thank you, {values.name.trim().split(" ")[0]}.</h3>
                  <p className="mx-auto mt-3 max-w-xs text-earth/80">Your details are ready in WhatsApp for the Ojas team. If it didn&apos;t open, use the button below.</p>
                  <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1fb857]">
                    <MessageCircle className="size-4" aria-hidden /> Open WhatsApp
                  </a>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-4 px-6 pb-6 pt-5 sm:px-8" aria-label="Book a consultation">
                  <div>
                    <label htmlFor="bk-name" className={label}>Name</label>
                    <input ref={firstField} id="bk-name" name="name" autoComplete="name" value={values.name} onChange={set("name")} aria-invalid={!!errors.name} className={cn(field, errors.name ? "border-red-700/60" : "border-[#d7dfc6]")} placeholder="Your full name" />
                    {errors.name && <p className="mt-1 text-sm text-red-800">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="bk-phone" className={label}>Phone number</label>
                    <input id="bk-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} aria-invalid={!!errors.phone} className={cn(field, errors.phone ? "border-red-700/60" : "border-[#d7dfc6]")} placeholder="+91 …" />
                    {errors.phone && <p className="mt-1 text-sm text-red-800">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="bk-treatment" className={label}>Treatment</label>
                    <div className="relative">
                      <select id="bk-treatment" name="treatment" value={values.treatment} onChange={(e) => setValues((v) => ({ ...v, treatment: e.target.value }))} className={cn(field, "appearance-none truncate pr-11 border-[#d7dfc6]", !values.treatment && "text-earth/50")}>
                        <option value="">Choose a treatment</option>
                        {treatmentOptions.map((t) => (
                          <option key={t} value={t} className="text-forest">{t}</option>
                        ))}
                        <option value="Other / not sure" className="text-forest">Other / not sure</option>
                      </select>
                      <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-earth/60" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="bk-date" className={label}>Preferred date</label>
                    <input id="bk-date" name="date" type="date" min={todayISO()} value={values.date} onChange={set("date")} className={cn(field, "block h-[3.1rem] min-w-0 max-w-full appearance-none border-[#d7dfc6] pr-3 text-left [&::-webkit-date-and-time-value]:text-left [&::-webkit-datetime-edit]:p-0")} />
                  </div>

                  <button type="submit" className="inline-flex min-h-[3.4rem] w-full items-center justify-center gap-2.5 rounded-full bg-[#1fa855] px-6 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[0_14px_30px_-14px_rgba(31,168,85,0.9)] transition-colors hover:bg-[#188f47]">
                    <MessageCircle className="size-5" aria-hidden /> Send on WhatsApp
                  </button>
                  <p className="text-center text-[0.8rem] leading-snug text-earth/65">WhatsApp opens with your details filled in. This is a request, not a guaranteed time.</p>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </BookingContext.Provider>
  );
}
