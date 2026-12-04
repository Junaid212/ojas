"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/data/brand";
import { getTherapy } from "@/data/therapies";
import { healthConcerns } from "@/data/healthConcerns";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface Values {
  name: string;
  phone: string;
  email: string;
  message: string;
}
type Errors = Partial<Record<keyof Values, string>>;

const validate = (v: Values): Errors => {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  const digits = v.phone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15 || !/^[+\d\s()-]+$/.test(v.phone)) e.phone = "Please enter a valid phone number.";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 5) e.message = "Please tell us a little about your enquiry.";
  return e;
};

export function ContactForm() {
  const params = useSearchParams();
  const therapy = params.get("therapy");
  const concern = params.get("concern");

  const prefill = useMemo(() => {
    const t = therapy ? getTherapy(therapy) : undefined;
    const c = concern ? healthConcerns.find((x) => x.slug === concern) : undefined;
    if (t) return `I would like to enquire about ${t.name}.`;
    if (c) return `I would like to book a consultation regarding: ${c.label}.`;
    return "";
  }, [therapy, concern]);

  const [values, setValues] = useState<Values>({ name: "", phone: "", email: "", message: prefill });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate(values);
    setErrors(err);
    if (Object.keys(err).length) {
      const first = Object.keys(err)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const text = [
      "Consultation enquiry — Ojas",
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      values.email.trim() && `Email: ${values.email.trim()}`,
      `Message: ${values.message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    const url = whatsappLink(text);
    setSent(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const field = "w-full rounded-xl border bg-ivory px-4 py-3.5 text-[1rem] text-forest outline-none transition-shadow placeholder:text-earth/40 focus:border-botanical focus:shadow-[0_0_0_4px_rgba(82,107,63,0.18)]";

  return (
    <div className="glass-light rounded-3xl p-6 sm:p-9">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="py-6 text-center" role="status">
            <CheckCircle2 className="mx-auto size-12 text-botanical" aria-hidden />
            <h3 className="mt-4 text-2xl font-semibold text-forest">Thank you, {values.name.trim().split(" ")[0]}.</h3>
            <p className="mx-auto mt-3 max-w-md text-earth/80">
              Your enquiry has been prepared in WhatsApp for the Ojas team. If it did not open, use the button below to send it.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href={sent} external variant="forest" arrow={false}>
                <span className="inline-flex items-center gap-2"><MessageCircle className="size-4" aria-hidden /> Open WhatsApp</span>
              </Button>
              <Button onClick={() => setSent(null)} variant="ghost-dark" arrow={false}>Edit enquiry</Button>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5" aria-label="Consultation enquiry form">
            <h2 className="text-2xl font-semibold text-forest sm:text-3xl">Consultation enquiry</h2>
            <p className="-mt-2 text-earth/75">Tell us a little about what brings you to Ojas. We will get back to you to arrange a consultation.</p>

            <div>
              <label htmlFor="f-name" className="mb-2 block text-sm font-semibold text-forest">Name <span aria-hidden className="text-gold">*</span></label>
              <input id="f-name" name="name" autoComplete="name" required value={values.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} className={cn(field, errors.name ? "border-red-700/60" : "border-forest/15")} placeholder="Your full name" />
              {errors.name && <p id="e-name" className="mt-1.5 text-sm text-red-800">{errors.name}</p>}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="f-phone" className="mb-2 block text-sm font-semibold text-forest">Phone <span aria-hidden className="text-gold">*</span></label>
                <input id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required value={values.phone} onChange={set("phone")} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "e-phone" : undefined} className={cn(field, errors.phone ? "border-red-700/60" : "border-forest/15")} placeholder="+91 …" />
                {errors.phone && <p id="e-phone" className="mt-1.5 text-sm text-red-800">{errors.phone}</p>}
              </div>
              <div>
                <label htmlFor="f-email" className="mb-2 block text-sm font-semibold text-forest">Email <span className="font-normal text-earth/55">(optional)</span></label>
                <input id="f-email" name="email" type="email" autoComplete="email" value={values.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} className={cn(field, errors.email ? "border-red-700/60" : "border-forest/15")} placeholder="you@example.com" />
                {errors.email && <p id="e-email" className="mt-1.5 text-sm text-red-800">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="f-message" className="mb-2 block text-sm font-semibold text-forest">Message <span aria-hidden className="text-gold">*</span></label>
              <textarea id="f-message" name="message" rows={5} required value={values.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-message" : undefined} className={cn(field, "resize-y", errors.message ? "border-red-700/60" : "border-forest/15")} placeholder="Your health concern, or the therapy you would like to know more about" />
              {errors.message && <p id="e-message" className="mt-1.5 text-sm text-red-800">{errors.message}</p>}
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Button type="submit" variant="brand-green" className="w-full sm:w-auto">Send enquiry on WhatsApp</Button>
              {/* <p className="text-xs text-earth/60">Your enquiry opens in WhatsApp, ready to send to Ojas.</p> */}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
