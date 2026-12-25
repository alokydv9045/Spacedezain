import { z } from "zod";

export const quoteFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  city: z.string().trim().min(2, "Enter your city or project location").max(80),
  propertyType: z.enum([
    "Turnkey Home (Design + Construction)",
    "2 BHK / 3 BHK Interior",
    "4+ BHK / Independent Villa",
    "Modular Kitchen & Wardrobes",
    "Custom Furniture",
    "2D & 3D Design",
    "Wall Paneling, Ceilings & Flooring",
    "Imported Designer Lighting & Furniture",
    "Commercial / Office / Salon",
    "Exterior Elevation",
  ]),
  visitType: z.enum([
    "Free Consultation",
    "Site Visit",
    "Luxurious China Imported",
    "Furniture",
    "2D & 3D Design",
  ]),
  plotSize: z.string().trim().max(60).optional(),
  floorPlanName: z.string().trim().max(180).optional(),
  wishlistItems: z.array(z.string().max(120)).max(25).optional(),
  budget: z.enum([
    "Under ₹5 Lakhs",
    "₹5L – ₹12 Lakhs",
    "₹12L – ₹25 Lakhs",
    "₹25L – ₹50 Lakhs",
    "₹50 Lakhs+",
  ]),
  message: z.string().trim().max(800).optional(),
  preferredDate: z.string().optional(),
  preferredSlot: z.string().optional(),
  utmSource: z.string().optional(),
  enquiryType: z.enum(["general", "product"]).optional(),
  productSku: z.string().trim().max(40).optional(),
  productName: z.string().trim().max(140).optional(),
  productCategory: z.string().trim().max(80).optional(),
  productVariant: z.string().trim().max(100).optional(),
  productQuantityOrSize: z.string().trim().max(80).optional(),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export const productEnquiryFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  city: z.string().trim().min(2, "Enter your city or location").max(80),
  productVariant: z.string().trim().max(100).optional(),
  productQuantityOrSize: z.string().trim().max(80).optional(),
  message: z.string().trim().max(500).optional(),
});

export type ProductEnquiryFormValues = z.infer<typeof productEnquiryFormSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address").max(160),
});
