"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { navLinks, brand, contact, whatsappLink } from "@/data/brand";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useBooking } from "./BookingModal";

const bookingHref = whatsappLink("Hello Ojas, I would like to book a consultation.");

export function Header() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [openAt, setOpenAt] = useState<string | null>(null);
  // the drawer is "open" only for the page it was opened on, so navigating closes it
  const open = openAt === pathname;
  const setOpen = (v: boolean | ((p: boolean) => boolean)) => {
    const next = typeof v === "function" ? v(open) : v;
    setOpenAt(next ? pathname : null);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // a real WhatsApp link that opens the booking popup instead; ctrl/cmd-click still follows the link
  const book = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    openBooking();
  };

  // lock body scroll + Escape to close while drawer is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Only the home hero is dark green; inner pages now start on ivory, so they use dark header text.
  const darkTop = pathname === "/";
  const light = darkTop && !scrolled;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-forest/10 bg-ivory/92 shadow-[0_8px_30px_-18px_rgba(24,61,43,0.45)] backdrop-blur-xl"
            : "border-b border-transparent bg-forest-deep/10 backdrop-blur-[3px]",
        )}
      >
        <div className="mx-auto flex h-[var(--header-h)] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="/" aria-label="OJAS — home" className="relative block">
            <Image
              src={light ? brand.logo.light : brand.logo.default}
              alt="OJAS — Ayurveda & Holistic Healing"
              width={brand.logo.width}
              height={brand.logo.height}
              preload
              className={cn("w-auto transition-all duration-500", scrolled ? "h-[3.4rem]" : "h-16 sm:h-[4.6rem]")}
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative px-4 py-2 text-[0.92rem] font-medium tracking-wide transition-colors",
                    light ? "text-ivory/85 hover:text-ivory" : "text-forest/80 hover:text-forest",
                  )}
                >
                  {l.label}
                  {active && (
                    <motion.span
                      layoutId="nav-indicator"
                      className={cn("absolute inset-x-4 -bottom-0.5 h-px", light ? "bg-gold" : "bg-botanical")}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <Button href={bookingHref} external onClick={book} variant={light ? "gold" : "brand-green"} className="min-h-11 px-6 py-2.5 text-sm">
                Book a Consultation
              </Button>
            </div>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-drawer"
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "grid size-12 place-items-center rounded-full border transition-colors lg:hidden",
                light ? "border-ivory/30 text-ivory" : "border-forest/20 text-forest",
              )}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-drawer"
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1 }}
          >
            <motion.button
              aria-label="Close menu"
              className="absolute inset-0 bg-forest-deep/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="bg-brand-green absolute right-0 top-0 flex h-full w-[min(88vw,380px)] flex-col px-7 pb-8 pt-5 text-ivory shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <Image src={brand.logo.light} alt="OJAS" width={brand.logo.width} height={brand.logo.height} className="h-12 w-auto" />
                <button
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="grid size-12 place-items-center rounded-full border border-ivory/30"
                >
                  <X className="size-5" />
                </button>
              </div>
              <nav aria-label="Mobile" className="mt-10 flex flex-col">
                {navLinks.map((l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.06, duration: 0.45, ease: "easeOut" }}
                  >
                    <Link
                      href={l.href}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className={cn(
                        "flex items-baseline justify-between border-b border-ivory/10 py-4 font-display text-3xl",
                        isActive(l.href) ? "text-gold" : "text-ivory",
                      )}
                    >
                      {l.label}
                      <span className="text-xs font-sans tracking-[0.2em] text-ivory/40">0{i + 1}</span>
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto space-y-5">
                <Button href={bookingHref} external onClick={(e) => { setOpen(false); book(e); }} variant="gold" className="w-full">
                  Book a Consultation
                </Button>
                <a href={contact.phoneHref} className="flex min-h-12 items-center justify-center gap-2 text-ivory/80">
                  <Phone className="size-4" aria-hidden /> {contact.phoneDisplay}
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
