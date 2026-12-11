import { z } from "zod";

export const quoteFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  city: z.string().trim().min(2, "Enter your locality or city").max(60),
  propertyType: z.enum([
    "2 BHK Apartment",
    "3 BHK Apartment",
    "4+ BHK / Villa",
    "Modular Kitchen",
    "Salon / Spa / Café",
    "Retail / Office",
    "Materials & Décor (Retail/B2B)",
  ]),
  budget: z.enum([
    "Under ₹3 Lakhs",
    "₹3L – ₹7 Lakhs",
    "₹7L – ₹15 Lakhs",
    "₹15L – ₹30 Lakhs",
    "₹30 Lakhs+",
  ]),
  message: z.string().trim().max(800).optional(),
  preferredDate: z.string().optional(),
  preferredSlot: z.string().optional(),
  utmSource: z.string().optional(),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export const calculatorLeadSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  locality: z.string().trim().min(2, "Locality is required"),
  propertyType: z.string(),
  bhk: z.string(),
  carpetArea: z.number().min(200).max(15000),
  scope: z.array(z.string()).min(1),
  tier: z.enum(["Basic", "Premium", "Luxe"]),
  estimatedMin: z.number(),
  estimatedMax: z.number(),
});

export type CalculatorLeadValues = z.infer<typeof calculatorLeadSchema>;
