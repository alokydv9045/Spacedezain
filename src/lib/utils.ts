import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_CONFIG = {
  name: "Space Dezain",
  principalDesigner: "Vivek Gupta",
  principalRole: "Interior Designer",
  domain: "spacedezain.com",
  url: "https://spacedezain.com",
  tagline: "We shape what you imagine",
  experienceYears: 15,
  phone: "+91 6397525154",
  phoneSecondary: "+91 9897891918",
  phoneRaw: "916397525154",
  phoneSecondaryRaw: "919897891918",
  whatsappNumber: "916397525154",
  email: "spacedezain123@gmail.com",
  // Note: Exact client-provided address string (confirm "Shyam Shyam" spelling with client if needed)
  address: "Bhoorarani road, opp Shyam Shyam phase 1, Rudrapur",
  plantAddress: "Sanjay Nagar, Tulsaherpur Road, Bareilly",
  serviceRadius: "Rudrapur & 70 km Radius",
  serviceCities:
    "Rudrapur, Haldwani, Pantnagar, Kashipur, Kichha, Sitarganj, Bazpur, Gadarpur, Bilaspur, Rampur & Bareilly",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Bhoorarani+road+opp+Shyam+Shyam+phase+1",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Bhoorarani%20road%20opp%20Shyam%20Shyam%20phase%201&t=&z=14&ie=UTF8&iwloc=&output=embed",
  hours: "Mon – Sat: 10:00 AM – 7:30 PM",
  social: {
    instagram: "https://www.instagram.com/spacedezain/",
    indiamart: "https://www.indiamart.com/company/188303013/",
    grexa: "https://space-dezain-best.grexa.site/",
    googleProfile: "https://share.google/Cl3nEEJNc7ffvudyD",
  },
  trustNote:
    "15 Years Experience · In-House Civil Engineers & Designers · Own Manufacturing Plant · Direct China Furniture & Designer Lighting Imports · Complete On-Site Installation",
  whatsappIntroMessage:
    "We're Space Dezain, a turnkey interior design and construction firm with 15 years of experience and our own civil engineers and design team. With our in-house plant for modular kitchens, wardrobes and custom furniture, plus wall paneling, ceilings, flooring and exterior elevations, everything runs through a single window straight from our factory.\n\nWe also import designer lighting and furniture directly from China, handling everything from supply to complete on-site installation.\n\nPlanning a home or commercial project? I'd like to share my plot size / floor plan and schedule a free consultation or factory visit.",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}
