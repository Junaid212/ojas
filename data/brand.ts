/**
 * Brand + contact data. Source of truth: Ojas Brochure.pdf / Ojas Flyer.pdf and the client-approved copy.
 * Everything here is editable — more client content will be added later.
 */
export const brand = {
  name: "OJAS",
  descriptor: "Ayurveda & Holistic Healing",
  tagline: "Essence of Life.",
  positioning:
    "A centre for Ayurvedic healthcare and holistic healing, where traditional Ayurvedic wisdom meets thoughtful, personalised healthcare.",
  logo: {
    default: "/logo/logo.png", // full logo, for light backgrounds
    light: "/logo/logo-light.png", // single-colour ivory version, for dark green backgrounds
    plate: "/logo/logo-plate.png", // original brochure logo on its ivory plate
    mark: "/logo/mark.png",
    markLight: "/logo/mark-light.png",
    width: 900,
    height: 606,
  },
} as const;

export const contact = {
  phoneDisplay: "+91 9740656699",
  phoneHref: "tel:+919740656699",
  whatsappNumber: "919740656699",
  instagramHandle: "ojas_ayurveda.clinic",
  facebookUrl: "", // add the Facebook page URL here to show the Facebook icon in the footer
  instagramUrl: "https://www.instagram.com/ojas_ayurveda.clinic/",
  addressLines: [
    "#7/21, 3rd Floor, Kankanady Gate Building,",
    "Kankanady Bypass Road,",
    "Mangalore - 575 002.",
  ],
  addressOneLine:
    "#7/21, 3rd Floor, Kankanady Gate Building, Kankanady Bypass Road, Mangalore - 575 002",
  // The map is searched by the printed address (no coordinates were supplied).
  mapQuery: "Kankanady Gate Building, Kankanady Bypass Road, Mangalore 575002",
} as const;

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`;
export const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.mapQuery)}`;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${contact.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Clinical Care", href: "/clinical-care" },
  { label: "Contact", href: "/contact" },
] as const;
