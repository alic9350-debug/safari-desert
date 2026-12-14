import { asset } from "@/lib/asset";

// Central content + settings for the landing page. Edit prices/copy here.

export const SITE = {
  brand: "Maverick Safari UAE",
  mainSite: "https://mavericksafariuae.com",
  whatsapp: "971566145501", // digits only, used for wa.me links (number connected to GHL WhatsApp)
  whatsappDisplay: "+971 56 614 5501",
  phone: "971552525075", // digits only, used for tel: links (calls)
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "GTM-TWKWS8T5",
  currency: "AED",
  // Google Ads: conversion action "Safari LP – Lead Form" (fired on the thank-you page)
  adsId: "AW-787388788",
  adsLeadLabel: "zYBICJyuyLYdEPSyuvcC",
  // Secondary conversion "Safari LP – WhatsApp / Call Click". Paste its label here to switch it on.
  adsClickLabel: "CsOrCL7QkbcdEPSyuvcC",
  // Your real Google rating, shown in the hero and reviews section when filled in, e.g.
  // { score: 4.9, count: 612, url: "https://g.page/r/..." }. Leave null to show "Loved by guests on Google".
  // Never enter numbers that aren't on your Google Business Profile (Google Ads misrepresentation policy).
  googleRating: null as null | { score: number; count: number; url?: string },
};

export type Pkg = {
  id: string;
  name: string;
  price: number;
  unit: "person" | "vehicle";
  time: string;
  tag?: string;
  blurb: string;
  img: string;
  includes: string[];
};

export const PACKAGES: Pkg[] = [
  {
    id: "evening-standard",
    img: asset("/img/camel.webp"),
    name: "Evening Desert Safari",
    price: 75,
    unit: "person",
    time: "6–7 hrs · Evening",
    tag: "Most popular",
    blurb: "The classic: 30–40 min of red-dune bashing at sunset, camel ride, BBQ dinner and live shows.",
    includes: ["4x4 pickup & drop-off from your location", "Lahbab red dune bashing & sandboarding", "Camel ride, henna & Arabic coffee", "Halal BBQ buffet & live shows"],
  },
  {
    id: "vip",
    img: asset("/img/vip.webp"),
    name: "VIP Desert Safari",
    price: 110,
    unit: "person",
    time: "6–7 hrs · Shared 4x4",
    tag: "Best value",
    blurb: "Everything in the evening safari plus VIP seating and table service.",
    includes: ["Shared 4x4 pickup & drop-off", "Dune bashing & sandboarding", "VIP seating & table service", "BBQ dinner & live shows"],
  },
  {
    id: "private",
    img: asset("/img/cruiser.webp"),
    name: "Private Desert Safari",
    price: 500,
    unit: "vehicle",
    time: "6–7 hrs · Private 4x4",
    tag: "Families & couples",
    blurb: "Your own Land Cruiser for up to 6 guests, flexible pickup, soft-drive option on request.",
    includes: ["Private 4x4 pickup & drop-off", "Dune bashing or soft-drive", "Camel ride & sunset photos", "BBQ dinner & live shows"],
  },
  {
    id: "morning",
    img: asset("/img/g4.webp"),
    name: "Morning Desert Safari",
    price: 160,
    unit: "person",
    time: "4 hrs · Morning",
    blurb: "40–45 min of extreme dune bashing, back at your hotel by lunchtime. No evening camp.",
    includes: ["Morning 4x4 pickup & drop-off", "Extreme Lahbab dune bashing", "Sandboarding & camel ride", "Bottled water included"],
  },
  {
    id: "overnight",
    img: asset("/img/sunrise.webp"),
    name: "Overnight Desert Safari",
    price: 185,
    unit: "person",
    time: "Overnight",
    blurb: "The full evening safari, then sleep under the stars and wake to a desert sunrise.",
    includes: ["4x4 pickup & next-day drop-off", "Dune bashing, camel ride & BBQ dinner", "Tent, bedding & pillows provided", "Breakfast at sunrise"],
  },
  {
    id: "basic-bus",
    img: asset("/img/group.webp"),
    name: "Basic Bus Desert Safari",
    price: 55,
    unit: "person",
    time: "Evening · Shared bus",
    tag: "Budget pick",
    blurb: "The full evening program with bus pickup from central meeting points.",
    includes: ["Bus pickup from central points", "Dune bashing & sandboarding", "Camel ride & henna", "BBQ buffet & live shows"],
  },
  {
    id: "self-drive",
    img: asset("/img/gate.webp"),
    name: "Self-Drive Desert Safari",
    price: 45,
    unit: "person",
    time: "Evening · Self-arrival",
    tag: "Lowest price",
    blurb: "Drive to our camp yourself and enjoy the full evening program.",
    includes: ["Self-arrival at camp", "Short camel ride & photos", "Henna & Arabic coffee", "BBQ dinner & live shows"],
  },
];

export const ADDONS = ["Quad bike", "Dune buggy", "Not sure yet"];

export const FORM_PACKAGE_OPTIONS = [
  ...PACKAGES.map((p) => ({ id: p.id, label: `${p.name.replace(" Desert Safari", "")} safari · AED ${p.price}` })),
  { id: "help-me-choose", label: "Not sure — help me choose" },
];

export function packageById(id: string) {
  return PACKAGES.find((p) => p.id === id);
}

// Real Google reviews (as shown by the Trustindex widget on mavericksafariuae.com). Only add genuine reviews.
// `translation` shows an English version under a non-English review.
export const REVIEWS: { name: string; text: string; translation?: string }[] = [
  { name: "Shane P.", text: "Highly recommended! We enjoyed, till our next travel." },
  { name: "Alexis Z.", text: "Gracias por este gran día! Nos ha encantado!", translation: "Thank you for this great day! We loved it!" },
  { name: "Bill H.", text: "Very interesting scenes. And fair pricing. Good customer care." },
  { name: "Neric A.", text: "Mi experiencia fue muy buena lo volveria a repetir", translation: "My experience was very good, I would do it again." },
];

export const WHY = [
  { title: "Direct operator, no middlemen", text: "When you book with Maverick, you travel with Maverick. No reseller markups, no miscommunication." },
  { title: "Zero hidden upsells", text: "Water, henna and seating are included. What you see in your quote is exactly what you pay." },
  { title: "Boutique camp, not a mega-camp", text: "Carefully selected camps, so you're not queuing behind 1,000 people for food and activities." },
  { title: "DTCM-certified drivers", text: "Roll-caged, insured 4x4s driven by veteran guides certified by Dubai Tourism." },
];

export const FAQ = [
  { q: "Can I change or cancel my booking?", a: "Yes, plans change. Message us on WhatsApp at least 24 hours before your pickup time and we'll change or cancel your booking." },
  { q: "How fast will I get my price and pickup time?", a: "Usually within minutes during working hours. Our team confirms your package, total price and exact pickup time on WhatsApp." },
  { q: "Where do you pick up from?", a: "Premium 4x4, VIP and private safaris include door-to-door pickup from hotels and residences in Dubai, Sharjah and Ajman. Budget packages use shared meeting points." },
  { q: "Is dune bashing safe for kids or elderly guests?", a: "Dune bashing isn't recommended for pregnant women, infants under 3, or guests with back or heart conditions. We offer private soft-drive and direct-to-camp options so everyone can enjoy the camp." },
  { q: "Do you have vegetarian options? Can you handle allergies?", a: "Yes. The BBQ buffet includes a wide selection of vegetarian dishes, and all food is 100% halal. Tell us about any allergies or dietary needs when you book." },
  { q: "Are quad bikes and dune buggies included?", a: "Camel rides, sandboarding and camp entertainment are included. Quad bikes (from AED 150) and dune buggies are optional add-ons." },
  { q: "What should I wear?", a: "Loose, comfortable clothes and sandals or sneakers. From November to March, bring a light jacket — the desert gets cool after sunset." },
];

// "Which safari is right for me?" — each card preselects a package in the form.
export const CHOOSER = [
  { who: "First time in Dubai", pick: "evening-standard", why: "The full classic: dunes, sunset, camel ride, BBQ and shows." },
  { who: "Couples & special occasions", pick: "vip", why: "VIP seating and table service, no queues at camp." },
  { who: "Families, kids & elderly", pick: "private", why: "Your own 4x4 with a gentle soft-drive option." },
  { who: "Adrenaline lovers", pick: "morning", why: "Extreme dune bashing on the high dunes. Add a quad bike or buggy." },
  { who: "Sleep under the stars", pick: "overnight", why: "Evening safari plus a desert tent and sunrise breakfast." },
  { who: "Budget with pickup", pick: "basic-bus", why: "Shared bus from central meeting points, full evening program." },
];

export const JOURNEY = [
  { t: "Pickup from your hotel or meeting point", d: "We confirm the exact time on WhatsApp. Dubai, Sharjah & Ajman.", img: asset("/img/cruiser.webp") },
  { t: "4x4 dune bashing on the red dunes", d: "Veteran DTCM-certified drivers. Soft-drive available on private tours.", img: asset("/img/dune.webp") },
  { t: "Sandboarding & golden-hour photos", d: "The best sunset spot in the Lahbab desert.", img: asset("/img/g1.webp") },
  { t: "Camel ride, henna & Arabic coffee", d: "Welcome to camp with traditional hospitality.", img: asset("/img/camel.webp") },
  { t: "BBQ buffet & live shows", d: "Grill with vegetarian options (100% halal), Tanoura, belly dance & fire show.", img: asset("/img/show.webp") },
  { t: "Safe drop-off, memories for life", d: "Relax on the drive back to your hotel with photos you'll treasure.", img: asset("/img/family.webp") },
];

export const COMPARE = [
  ["Who runs your trip", "Maverick, the direct operator", "Unknown resellers & agents"],
  ["Camp size", "Boutique camp, short lines", "1,000-person mega-camps"],
  ["Water, henna, seating", "Included", "Often charged extra"],
  ["Drivers", "DTCM-certified, insured 4x4s", "Varies"],
  ["Confirmation", "Real person on WhatsApp in minutes", "Automated emails"],
];

export const GUEST_PHOTOS: { img: string; alt: string }[] = [
  { img: "family", alt: "Family jumping together on a desert dune" },
  { img: "sunset-jump", alt: "Guests cheering at sunset on the red dunes" },
  { img: "group", alt: "Group of friends posing in the Dubai desert at golden hour" },
  { img: "leap", alt: "Guest leaping above a dune with 4x4s parked below" },
  { img: "sit", alt: "Guest in a desert scarf sitting on the dunes at sunset" },
  { img: "g1", alt: "Guest sandboarding down a red dune" },
  { img: "g2", alt: "Two guests on a red quad bike in the desert" },
  { img: "g3", alt: "Guest driving a dune buggy across the sand" },
  { img: "sand", alt: "Guest throwing sand for a photo on the dunes" },
  { img: "g6", alt: "Guest in a flowing red dress posing on the dunes" },
];

// Ad-group message match: /?pkg=<id> swaps the headline and preselects the package.
export const HEADLINES: Record<string, { pre: string; hl: string; post?: string }> = {
  default: { pre: "Dubai Desert Safari: sunset over the ", hl: "red dunes" },
  "evening-standard": { pre: "Evening Desert Safari Dubai with ", hl: "BBQ & live shows" },
  vip: { pre: "VIP Desert Safari Dubai with ", hl: "table service" },
  private: { pre: "Private Desert Safari Dubai in ", hl: "your own Land Cruiser" },
  morning: { pre: "Morning Desert Safari Dubai: ", hl: "extreme dune bashing" },
  overnight: { pre: "Overnight Desert Safari Dubai ", hl: "under the stars" },
  "basic-bus": { pre: "Budget Desert Safari Dubai from ", hl: "AED 55" },
  "self-drive": { pre: "Self-Drive Desert Safari Dubai from ", hl: "AED 45" },
};
