import "@flaticon/flaticon-uicons/css/brands/all.css";
import { whatsappLink } from "@/data/brand";

/** Floating WhatsApp button, fixed to the bottom-right corner on every page. */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hello Ojas, I would like to book a consultation.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ojas on WhatsApp"
      className="group fixed bottom-4 right-4 z-50 grid size-14 place-items-center rounded-full bg-[#A9B584] text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:scale-110 sm:bottom-6 sm:right-6 sm:size-16"
    >
      <span aria-hidden className="absolute inset-0 -z-10 animate-ping max-md:animate-none rounded-full bg-[#A9B584]/50 [animation-duration:2.4s]" />
      <i className="fi-brands-whatsapp" style={{ fontSize: "1.9rem", width: "1em", height: "1em", lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center" }} aria-hidden />
    </a>
  );
}
