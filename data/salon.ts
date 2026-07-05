// Data sourced from https://www.thecure.ae/ (fetched 2026-07-06).
// Every block below is labeled REAL (pulled directly from their live site) or
// PLACEHOLDER (not published anywhere — confirm with the salon before pitching as fact).

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  initials: string;
}

export interface Review {
  name: string;
  text: string;
}

export const salon = {
  // REAL
  name: "The Cure",
  shortName: "the CURE",
  tagline: "Where Sophistication Meets Innovation",
  subTagline: "23 years of unwavering commitment to excellence in Dubai's beauty industry",
  logo: "/images/logo.png",

  // Default palette — The Cure's real branding is a monochrome charcoal serif
  // wordmark with no distinct color identity, so the template's palette structure is
  // kept as-is (charcoal bg, gold glow, plum/emerald gradient blobs), with the primary
  // accent swapped from emerald green to sapphire blue.
  colors: {
    bg: "#1C1815",
    bgAlt: "#241F1A",
    surface: "#2B2520",
    border: "#3A322A",
    primary: "#2E6FB8",
    primaryDark: "#1D4A7D",
    primaryLight: "#8FC1EF",
    onPrimary: "#0B1E2E",
    goldGlow: "#A69373",
    cream: "#F5EFE4",
    text: "#F5EFE4",
    textMuted: "#B7AB9A",
    charcoal: "#0E0D0C",
    cardBlack: "#1B1917",
    emerald: "#1B4332",
    plum: "#3D2354",
  },

  // REAL
  contact: {
    area: "Dubai Media City",
    city: "Dubai",
    address: "BBC Studio, Building 10, Dubai Media City, Dubai, UAE",
    phone: "+971 50 882 4600",
    whatsappLink: "https://wa.me/971508824600",
    email: "info@thecure.ae",
    hours: "Daily · 9:00 AM – 9:00 PM",
    instagram: "https://instagram.com/thecuredubai",
    facebook: "https://www.tiktok.com/@thecure.dubai",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=The+Cure+Dubai+Media+City+BBC+Studio+Building+10",
  },

  // REAL — photos downloaded from the salon's own site
  hero: {
    titleMain: "Sophistication Meets",
    titleEm: "Innovation",
    images: ["/images/gallery-1.jpg", "/images/gallery-3.jpg", "/images/gallery-4.jpg"],
  },
  gallery: [
    "/images/gallery-1.jpg",
    "/images/gallery-2.jpg",
    "/images/gallery-3.jpg",
    "/images/gallery-4.jpg",
    "/images/gallery-5.jpg",
    "/images/gallery-6.jpg",
  ],

  // REAL — categories match the sections on their live Prices page
  categories: [
    { id: "hair", name: "Hair", image: "/images/cat-hair.jpg" },
    { id: "nails", name: "Nails", image: "/images/cat-nails.jpg" },
    { id: "facials", name: "Facials", image: "/images/cat-facial.jpg" },
    { id: "body", name: "Body", image: "/images/cat-body.jpg" },
    { id: "waxing", name: "Waxing", image: "/images/cat-waxing.jpg" },
    { id: "lashesbrows", name: "Lashes & Brows", image: "/images/cat-lashesbrows.jpg" },
    { id: "makeup", name: "Makeup", image: "/images/cat-makeup.jpg" },
  ] satisfies Category[],

  // REAL prices — pulled from thecure.ae/prices. Where the site lists multiple
  // tiers (e.g. short/medium/long hair) the middle tier is shown here.
  // PLACEHOLDER durations — the site publishes exact minutes only for facials;
  // other durations below are realistic estimates, not confirmed by the salon.
  services: {
    hair: [
      { id: "hair-1", name: "Haircut + Blow-dry", price: 400, duration: "60 min" },
      { id: "hair-2", name: "Balayage", price: 1000, duration: "180 min" },
      { id: "hair-3", name: "Botox / Protein / Keratin (medium hair)", price: 1000, duration: "150 min" },
    ],
    nails: [
      { id: "nails-1", name: "Manicure Gel Polish", price: 230, duration: "45 min" },
      { id: "nails-2", name: "Pedicure Gel Polish", price: 220, duration: "60 min" },
      { id: "nails-3", name: "Nail Extensions + Gel Polish", price: 440, duration: "90 min" },
    ],
    facials: [
      { id: "facials-1", name: "Deep Cleansing", price: 450, duration: "55 min" },
      { id: "facials-2", name: "Red Carpet Facial", price: 750, duration: "75 min" },
      { id: "facials-3", name: "Express Facial", price: 350, duration: "30 min" },
    ],
    body: [
      { id: "body-1", name: "Full Body Massage", price: 300, duration: "55 min" },
      { id: "body-2", name: "Back Facial", price: 525, duration: "60 min" },
      { id: "body-3", name: "Body Scrub & Wrap", price: 300, duration: "75 min" },
    ],
    waxing: [
      { id: "waxing-1", name: "Brazilian", price: 160, duration: "30 min" },
      { id: "waxing-2", name: "Full Legs", price: 165, duration: "45 min" },
      { id: "waxing-3", name: "Underarms", price: 70, duration: "15 min" },
    ],
    lashesbrows: [
      { id: "lb-1", name: "Lash Extensions Full Set", price: 420, duration: "120 min" },
      { id: "lb-2", name: "Lamination + Tinting", price: 300, duration: "45 min" },
      { id: "lb-3", name: "Brow Henna", price: 80, duration: "30 min" },
    ],
    makeup: [
      { id: "makeup-1", name: "Makeup Day", price: 350, duration: "60 min" },
      { id: "makeup-2", name: "Makeup Special Occasion", price: 550, duration: "90 min" },
      { id: "makeup-3", name: "Makeup Wedding", price: 1200, duration: "120 min" },
    ],
  } as Record<string, Service[]>,

  // PLACEHOLDER — no staff names are published on the site; confirm real names before pitching
  stylists: [
    { id: "stylist-1", name: "[Stylist 1]", role: "Senior Hair Stylist", initials: "S1" },
    { id: "stylist-2", name: "[Stylist 2]", role: "Nail & Beauty Specialist", initials: "S2" },
    { id: "stylist-3", name: "[Stylist 3]", role: "Makeup Artist", initials: "S3" },
  ] satisfies Stylist[],

  // PLACEHOLDER — no reviews are published on the site; swap in real ones (Google/Instagram) before pitching
  reviews: [
    {
      name: "[Client Name]",
      text: "[Real client review text goes here once sourced from the salon's public reviews.]",
    },
    {
      name: "[Client Name]",
      text: "[Real client review text goes here once sourced from the salon's public reviews.]",
    },
    {
      name: "[Client Name]",
      text: "[Real client review text goes here once sourced from the salon's public reviews.]",
    },
  ] satisfies Review[],

  // Fixed structural data — not salon-specific
  times: ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM", "7:00 PM", "8:30 PM"],
  steps: ["Category", "Service", "Stylist", "Date & Time", "Details", "Confirm"],
};
