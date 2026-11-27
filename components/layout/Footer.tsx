import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import "@flaticon/flaticon-uicons/css/brands/all.css";
import { brand, contact, navLinks, whatsappLink } from "@/data/brand";
import { ContactCTA } from "@/components/home/ContactCTA";

const panel = "backdrop-blur-md bg-[linear-gradient(90deg,rgba(63,74,38,0.88)_0%,rgba(93,106,61,0.8)_30%,rgba(151,165,116,0.72)_62%,rgba(214,226,178,0.78)_100%)] border border-ivory/25 shadow-[0_20px_50px_-28px_rgba(8,24,16,0.6)]";
const heading = "#4a5a2b";
const blurb = "Traditional Ayurvedic wisdom meets personalised holistic healthcare.";
const wa = whatsappLink("Hello Ojas, I would like to book a consultation.");
const socials = [
  { name: "Instagram", icon: "fi-brands-instagram", href: contact.instagramUrl },
  ...(contact.facebookUrl ? [{ name: "Facebook", icon: "fi-brands-facebook", href: contact.facebookUrl }] : []),
  { name: "WhatsApp", icon: "fi-brands-whatsapp", href: wa },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative isolate overflow-hidden bg-[#545A39] px-3 pb-3 pt-20 text-ivory sm:px-6">
      {/* photo + soft green wash */}
      <Image aria-hidden src="/images/cover/thrp-bg.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-[15%_100%] md:object-center" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(120,130,70,0.25),rgba(84,90,57,0.35))]" />

      <div className="mx-auto flex max-w-[1280px] flex-col gap-3">
        <ContactCTA />

        {/* ───────── phones & tablets ───────── */}
        <div className={`relative overflow-hidden rounded-[1.5rem] px-6 pb-5 pt-8 sm:px-10 lg:hidden ${panel}`}>
          <div className="grid gap-9 sm:grid-cols-2">
            <div>
              <Link href="/" aria-label="OJAS — home" className="inline-block">
                <Image src={brand.logo.light} alt="OJAS — Ayurveda & Holistic Healing" width={brand.logo.width} height={brand.logo.height} className="h-16 w-auto" />
              </Link>
              <p className="font-display mt-3 text-2xl italic text-[#b79c66]">{brand.tagline}</p>
              <p className="mt-3 max-w-sm text-[14px] lg:text-xs font-light leading-relaxed text-ivory">{blurb}</p>
              <div className="mt-5 flex items-center gap-5">
                {socials.map((x) => (
                  <a key={x.name} href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.name} className="hover:text-gold"><i className={x.icon} style={{ fontSize: "1rem", display: "block" }} /></a>
                ))}
              </div>
            </div>
            <nav aria-label="Footer">
              <h2 className="font-display text-xl text-ivory">Explore</h2>
              <span aria-hidden className="mt-1.5 block h-0.5 w-8 rounded-full bg-gold" />
              <ul className="mt-3">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="group flex min-h-10 items-center gap-3 text-[0.9rem] text-ivory/90 hover:text-gold">
                      <span aria-hidden className="size-1.5 rotate-45 bg-gold" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <address className="not-italic sm:col-span-2">
              <h2 className="font-display text-xl text-ivory">Visit &amp; Contact</h2>
              <span aria-hidden className="mt-1.5 block h-0.5 w-8 rounded-full bg-gold" />
              <div className="mt-4 flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center  text-ivory"><MapPin className="size-5" aria-hidden /></span>
                <p className="pt-1 text-[0.88rem] leading-relaxed text-ivory/95">{contact.addressOneLine}.</p>
              </div>
              <a href={contact.phoneHref} className="mt-3 flex items-center gap-3 text-[0.9rem] hover:text-gold">
                <span className="grid size-9 shrink-0 place-items-center  text-ivory"><Phone className="size-5" aria-hidden /></span>
                {contact.phoneDisplay}
              </a>
            </address>
          </div>
          <Image aria-hidden src="/logo/ojas-logo.png" alt="" width={932} height={840} className="pointer-events-none mx-auto mt-8 mb-2 w-44" />
          <div className="mt-6 border-t border-[#3f4a26]/70 pt-4 text-[10px]">
            <p>© {year} OJAS — Ayurveda &amp; Holistic Healing. All rights reserved.</p>
            {/* <p className="mt-1 opacity-75">Information on this site is general and does not replace a medical consultation.</p> */}
          </div>
        </div>

        {/* ───────── desktop: exact 864 × 285 canvas, in container-width units (1cqw = 1% of the panel) ───────── */}
        <div className="relative hidden aspect-[864/285] [container-type:inline-size] lg:block">
          <div aria-hidden className={`absolute inset-0 rounded-[3.5cqw] ${panel}`} />

          {/* brand column */}
          <Link href="/" aria-label="OJAS — home" className="absolute flex flex-col items-center" style={{ left: "5.3cqw", top: "4.7cqw", width: "5.8cqw" }}>
            <Image src={brand.logo.markLight} alt="" width={215} height={318} className="w-auto" style={{ height: "3.5cqw" }} />
            <span className="font-display tracking-[0.12em] text-ivory" style={{ fontSize: "1.5cqw", lineHeight: "2.2cqw", marginTop: "0.4cqw" }}>OJAS</span>
          </Link>
          <p className="font-display absolute whitespace-nowrap italic text-[#b79c66]" style={{ left: "5cqw", top: "11.4cqw", fontSize: "2.3cqw", lineHeight: "2.6cqw" }}>{brand.tagline}</p>
          <p className="absolute font-light text-ivory/90" style={{ left: "4.9cqw", top: "15.2cqw", width: "18cqw", fontSize: "1.27cqw", lineHeight: "1.62cqw" }}>{blurb}</p>
          <div className="absolute flex items-center" style={{ left: "4.6cqw", top: "23.8cqw", gap: "2cqw" }}>
            {socials.map((x) => (
              <a key={x.name} href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.name} className="hover:text-gold">
                <i className={x.icon} style={{ fontSize: "2cqw", display: "block" }} />
              </a>
            ))}
          </div>

          {/* explore */}
          <nav aria-label="Footer" className="absolute" style={{ left: "29.4cqw", top: "4.3cqw" }}>
            <h2 className="font-display text-ivory" style={{ fontSize: "1.75cqw", lineHeight: "2.2cqw" }}>Explore</h2>
            <span aria-hidden className="mt-[0.6cqw] block rounded-full bg-gold" style={{ width: "2.8cqw", height: "2px" }} />
            <ul style={{ marginTop: "1.3cqw" }}>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group flex items-center text-ivory/90 transition-colors hover:text-gold" style={{ gap: "0.9cqw", fontSize: "1.2cqw", lineHeight: "1.6cqw", padding: "0.4cqw 0" }}>
                    <span aria-hidden className="rotate-45 bg-gold transition-transform duration-300 group-hover:scale-150" style={{ width: "0.45cqw", height: "0.45cqw" }} />
                    <span className="transition-transform duration-300 group-hover:translate-x-1">{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* visit & contact */}
          <address className="absolute not-italic" style={{ left: "44.2cqw", top: "4.3cqw", width: "22cqw" }}>
            <h2 className="font-display whitespace-nowrap text-ivory" style={{ fontSize: "1.75cqw", lineHeight: "2.2cqw" }}>Visit &amp; Contact</h2>
            <span aria-hidden className="mt-[0.6cqw] block rounded-full bg-gold" style={{ width: "2.8cqw", height: "2px" }} />
            <div className="flex items-start" style={{ marginTop: "1.5cqw", gap: "1.1cqw" }}>
              <span className="grid shrink-0 place-items-center  text-ivory" style={{ width: "2.8cqw", height: "2.8cqw" }}>
                <MapPin aria-hidden style={{ width: "1.4cqw", height: "1.4cqw" }} />
              </span>
              <p className="text-ivory/95" style={{ fontSize: "1.2cqw", lineHeight: "1.65cqw", paddingTop: "0.2cqw" }}>{contact.addressOneLine}.</p>
            </div>
            <a href={contact.phoneHref} className="group flex items-center hover:text-gold" style={{ marginTop: "1.8cqw", gap: "1.1cqw", fontSize: "1.2cqw" }}>
              <span className="grid shrink-0 place-items-center text-ivory transition-colors  group-hover:text-forest-deep" style={{ width: "2.8cqw", height: "2.8cqw" }}>
                <Phone aria-hidden style={{ width: "1.4cqw", height: "1.4cqw" }} />
              </span>
              <span className="text-ivory/95 group-hover:text-gold">{contact.phoneDisplay}</span>
            </a>
          </address>

          {/* large logo, right */}
          <Image aria-hidden src="/logo/ojas-logo.png" alt="" width={932} height={840} className="pointer-events-none absolute" style={{ left: "67.6cqw", top: "3.6cqw", width: "26cqw" }} />

          {/* footer line */}
          <span aria-hidden className="absolute bg-[#3f4a26]/70" style={{ left: "4.9cqw", right: "3cqw", top: "28cqw", height: "1px" }} />
          <p className="absolute whitespace-nowrap" style={{ left: "4.9cqw", top: "29.2cqw", fontSize: "1.0cqw", lineHeight: "1.8cqw" }}>
            © {year} OJAS — Ayurveda &amp; Holistic Healing. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
