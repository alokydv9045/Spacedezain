import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export const SITE_CONFIG = {
  name: "Gray Ladder Interior",
  domain: "grayladderinterirors.com",
  url: "https://grayladderinterirors.com",
  tagline: "Interiors designed around the way you live.",
  city: "Lucknow, Uttar Pradesh",
  since: 2020,
  phone: "+91 98390 00000",
  phoneRaw: "919839000000",
  whatsappNumber: "919839000000",
  email: "hello@grayladderinterirors.com",
  address: "Gomti Nagar, Lucknow, Uttar Pradesh 226010",
  hours: "Mon – Sat: 10:00 AM – 7:30 PM",
  gstNote: "GST Registered (2023) · Serving Lucknow Since 2020 · IndiaMART Trust Seal Verified",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}
